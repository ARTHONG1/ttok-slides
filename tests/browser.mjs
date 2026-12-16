import { audit, openBrowser } from "../skills/ttok-slides/scripts/screen.mjs";
import { deliver } from "../skills/ttok-slides/scripts/deliver.mjs";
import { build, prepare } from "../skills/ttok-slides/scripts/build.mjs";
import { mkdtempSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import jsQR from "jsqr";
import { PNG } from "pngjs";

const dir = mkdtempSync(join(tmpdir(), "ttok-ui-"));
const href = (path, n = 1) => pathToFileURL(resolve(path)).href + "#" + n;
const skill = "skills/ttok-slides";
const example = skill + "/assets/examples/moon.json";
let totalChecks = 0;
for (const name of ["meeting", "city", "moon", "fractions", "cafe", "rush", "writing"]) {
  const target = "docs/" + name + ".html";
  assert.equal(build(skill + "/assets/examples/" + name + ".json"), readFileSync(target, "utf8"));
  const auditResult = await audit(target, {
    source: prepare(skill + "/assets/examples/" + name + ".json"),
    screens: name === "cafe" ? join(dir, "proof") : undefined,
  });
  console.log(name, auditResult);
  totalChecks += auditResult.checks;
}
assert.ok(totalChecks >= 54);
const browser = await openBrowser();
try {
  const p = await browser.newPage({
    viewport: { width: 1280, height: 720 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(6000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  async function download(selector, filename) {
    const download = p.waitForEvent("download");
    await p.locator(selector).click();
    await (await download).saveAs(filename);
  }
  await p.goto(href(join(dir, "proof", "overview.html")));
  assert.equal(await p.locator("img").count(), 6);
  assert.ok(await p.locator("img").evaluateAll((els) => els.every((el) => el.naturalWidth > 0)));
  await p.goto(href("docs/cafe.html"));
  assert.equal(await p.locator("#begin").count(), 0);
  assert.equal(await p.locator(".plate img").count(), 1);
  await p.click("#menu");
  assert.equal(await p.inputValue("#palette"), "original");
  const paper = () => p.locator("body").evaluate((el) => getComputedStyle(el).backgroundColor);
  const originalColor = await paper();
  await p.selectOption("#palette", "midnight");
  assert.notEqual(await paper(), originalColor);
  await p.selectOption("#palette", "original");
  assert.equal(await paper(), originalColor);
  await p.goto(href("docs/index.html"));
  assert.ok(await p.isChecked("#online"));
  assert.match(await p.inputValue("#prompt"), /QR 이미지/);
  for (const width of [390, 1280]) {
    await p.setViewportSize({ width, height: width === 390 ? 844 : 720 });
    await p.reload();
    await p.check("#online");
    await p.fill("#topic", "친구들과 떠나는 기차 여행, 4분");
    await p.locator(".tabs button").nth(1).click();
    const before = await p.inputValue("#prompt");
    assert.ok(
      before.startsWith("뮤즈야") &&
        before.includes("친구들과 떠나는 기차 여행") &&
        !before.includes("수업") &&
        before.includes("따로 요청하지 않아도") &&
        before.includes("QR 이미지") &&
        before.includes("HTMLkin"),
    );
    await p.uncheck("#online");
    assert.match(await p.inputValue("#prompt"), /외부에 공개하지 마/);
    assert.ok(!(await p.inputValue("#prompt")).includes("익명으로 공개"));
    await p.check("#online");
    await p.check("#draft");
    assert.match(await p.inputValue("#prompt"), /24시간/);
    assert.match(await p.inputValue("#prompt"), /시안 세 개/);
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
  }
  await p.goto(href("docs/styles.html"));
  assert.equal(await p.locator("main iframe").count(), 3);
  await p.locator("section button").nth(1).click();
  await p.frameLocator("section.large iframe").frameLocator("iframe").locator("#staff2").click();
  assert.equal(
    await p
      .frameLocator("section.large iframe")
      .frameLocator("iframe")
      .locator("#last")
      .innerText(),
    "0분",
  );
  await p.locator("section.large button").click();
  assert.equal(await p.locator("section.large").count(), 0);
  await p.goto(href("docs/meeting.html", 4));
  const model = p.frameLocator("iframe");
  for (const [minutes, diff] of [
    [5, "20시간 절감"],
    [30, "0시간 차이"],
    [45, "12시간 추가"],
  ]) {
    await model.getByRole("button", { name: minutes + "분", exact: true }).click();
    assert.equal(await model.locator("#sum").innerText(), diff);
  }
  await p.goto(href("docs/city.html", 3));
  await model.locator("button").nth(1).click();
  assert.match(await model.locator("output").innerText(), /돌담/);
  await model.locator("button").nth(3).click();
  assert.match(await model.locator("output").innerText(), /멈췄/);
  await p.goto(href("docs/make.html"));
  await p.click("#interactive");
  await p.click("#create");
  await p.getByText(/동작 검사 8건 통과/).waitFor();
  const trial = JSON.parse(await p.inputValue("#source"));
  await download("#speaker", join(dir, "auto-scene.html"));
  assert.equal(
    readFileSync(join(dir, "auto-scene.html"), "utf8"),
    readFileSync("docs/cafe.html", "utf8"),
  );
  trial.slides[1].checks[1].expect = "wrong";
  await p.fill("#source", JSON.stringify(trial));
  await p.click("#create");
  await p.getByText(/expected wrong/).waitFor();
  assert.ok(!(await p.isVisible("#speaker")));
  await p.click("#sample");
  await p.click("#create");
  await p.click("#next");
  await model.locator("table").waitFor({ state: "attached" });
  const meeting = readFileSync("docs/meeting.html", "utf8");
  await p.fill("#source", meeting.split('id="deck">')[1].split("</script>")[0]);
  assert.ok(!(await p.isVisible("#speaker")));
  await p.click("#create");
  await download("#speaker", join(dir, "talk.html"));
  await download("#audience", join(dir, "talk-public.html"));
  assert.equal(readFileSync(join(dir, "talk.html"), "utf8"), meeting);
  assert.equal(
    readFileSync(join(dir, "talk-public.html"), "utf8"),
    build(skill + "/assets/examples/meeting.json", { publicCopy: true }),
  );
  await p.locator("#publish summary").click();
  await download("#upload", join(dir, "index.html"));
  const hosted = readFileSync(join(dir, "index.html"), "utf8");
  assert.ok(!hosted.includes('"notes":'));
  const base = "https://test-talk.htmlkin.io/";
  const site = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  site.setDefaultTimeout(6000);
  await site.route(base, (r) => r.fulfill({ contentType: "text/html", body: hosted }));
  await site.goto(base + "#check");
  const proof = await site.locator("dialog input").inputValue();
  await site.locator("dialog button").last().click();
  await site.goto(base + "#4");
  await site.frameLocator("iframe").locator("#sum").waitFor();
  await site.locator("#next").scrollIntoViewIfNeeded();
  const rect = await site.locator("#next").boundingBox();
  assert.ok(rect.y + rect.height <= 844 - 60);
  await site.close();
  await p.fill("#proof", proof.replace("test-talk", "wrong-deck"));
  await p.click("#verify");
  await p.getByText("공개 주소와 현재 발표가 일치하지 않습니다.").waitFor();
  assert.equal(await p.isVisible("#png"), false);
  await p.fill("#proof", proof);
  await p.click("#verify");
  await download("#png", join(dir, "mobile.png"));
  const shot = PNG.sync.read(readFileSync(join(dir, "mobile.png")));
  assert.equal(jsQR(shot.data, shot.width, shot.height).data, base);
  assert.equal(await p.getAttribute("#publicURL", "href"), base);
  await download("#speaker", join(dir, "verified.html"));
  const verified = JSON.parse(
    readFileSync(join(dir, "verified.html"), "utf8").split('id="deck">')[1].split("</script>")[0],
  );
  assert.equal(verified.sharing.url, base);
  assert.equal(verified.sharing.png, readFileSync(join(dir, "mobile.png")).toString("base64"));
  await p.fill("#proof", proof.replace(/\|\d+\|/, "|1|"));
  await p.click("#verify");
  assert.equal(await p.isVisible("#png"), false);
  await p.fill(
    "#source",
    JSON.stringify({ title: "기밀", slides: [{ type: "focus", title: "사내 전용" }] }),
  );
  await p.click("#create");
  assert.equal(await p.getAttribute("#upload", "href"), null);
  assert.equal(await p.isVisible("#audience"), true);
  await p.fill("#source", "{}");
  await p.click("#create");
  assert.ok(!(await p.isVisible("#audience")));
  await p.goto(href("docs/moon.html", 5));
  const f = p.frameLocator("iframe");
  for (const [pos, percent] of [
    [0, 0],
    [45, 15],
    [90, 50],
    [180, 100],
    [270, 50],
  ]) {
    const stop = f.locator('[data-pos="' + pos + '"]');
    if (pos === 0) await stop.press("Enter");
    else await stop.click();
    await f.getByText("밝은 면 " + percent + "%", { exact: true }).waitFor();
    assert.equal(await f.locator("#portion").innerText(), "밝은 면 " + percent + "%");
  }
  await p.goto(href("docs/fractions.html", 3));
  await f.locator("#toggle").click();
  assert.deepEqual(await f.locator("output").allTextContents(), ["2/3 = 10/15", "3/5 = 9/15"]);
  await f.locator("#one button").last().click();
  assert.equal(await f.locator("output").first().innerText(), "3/3 = 15/15");
  await f.locator("#reset").click();
  assert.equal(await f.locator("output").first().innerText(), "2/3");

  // Verify a real file download reopened offline retains notes, choice of theme and interactive code.
  await p.click("#menu");
  await p.selectOption("#palette", "orchid");
  const saved = join(dir, "saved.html");
  await download("#save", saved);
  await p.goto(href(saved, 3));
  assert.equal(await p.locator("html").getAttribute("data-theme"), "orchid");
  await f.locator("#toggle").click();
  assert.equal(await f.locator("output").first().innerText(), "2/3 = 10/15");
  await p.click("#next");
  await p.click(".track button:last-child");
  assert.ok((await p.innerText("#stepText")).includes("1/15"));
  await p.keyboard.press("n");
  assert.ok(await p.isVisible("#notes"));

  const draft = join(dir, "draft.html");
  execFileSync(process.execPath, [skill + "/scripts/draft.mjs", example, draft]);
  await p.goto(href(draft));
  assert.equal(await p.locator("iframe").count(), 3);
  for (const sub of p.frames().slice(1)) {
    await sub.locator("h1").waitFor();
    assert.ok((await sub.locator("h1").innerText()).includes("달은"));
  }
  const url = "https://qr-sample.here.now/";
  let html;
  const request = async (u, o) => {
    if (o.method === "PUT") {
      html = o.body;
      return new Response();
    }
    if (o.method === "POST" && u.endsWith("/publish"))
      return Response.json({
        slug: "qr-sample",
        expiresAt: new Date(Date.now() + 600000).toISOString(),
        siteUrl: url,
        upload: {
          versionId: "a",
          finalizeUrl: u + "/qr-sample/finalize",
          uploads: [{ path: "index.html", url: "https://test.r2.cloudflarestorage.com/test" }],
        },
      });
    if (o.method === "POST") return Response.json({ currentVersionId: "a" });
    return new Response(html, { headers: { "content-type": "text/html" } });
  };
  const kit = join(dir, "kit");
  await deliver(example, kit, { online: true, request });
  await p.goto(href(join(kit, "presenter.html"), 5));
  await p.click("#share");
  assert.equal(await p.locator("#link").getAttribute("href"), url);
  await download("#saveQR", join(dir, "saved.png"));
  for (const raw of [
    readFileSync(join(dir, "saved.png")),
    await p.locator("#qrView").screenshot(),
  ]) {
    const png = PNG.sync.read(raw);
    assert.equal(jsQR(png.data, png.width, png.height)?.data, url);
  }
  await p.evaluate(() => {
    Date.now = () => Number.MAX_SAFE_INTEGER;
  });
  await p.click("#hideShare");
  await p.click("#share");
  assert.equal(await p.locator("#link").isVisible(), false);
  await p.goto(href(join(kit, "audience.html"), 5));
  assert.equal(await p.locator("#share").isVisible(), false);
  assert.equal(await p.locator("#notesBtn").isVisible(), false);
  await p.goto(href("docs/cafe.html", 2));
  const scene = p.frameLocator("#stage iframe");
  await scene.locator("#staff2").click();
  assert.equal(await scene.locator("#last").innerText(), "0분");
  await p.click("#recap");
  assert.equal(await p.locator("iframe").count(), 0);
  await p.click("#recap");
  assert.equal(await scene.locator("#last").innerText(), "11분");
  await scene.locator("h2").click();
  await p.keyboard.press("ArrowRight");
  await p.locator("article.focus").waitFor();
  await p.click("#prev");
  await scene.locator("h2").waitFor();
  await p.locator("#stage iframe").evaluate((el) => {
    el.srcdoc = "<body><p id='broken'>Broken</p></body>";
  });
  await scene.locator("#broken").waitFor();
  await p.evaluate(() => {
    const el = document.querySelector("#stage iframe");
    window.dispatchEvent(
      new MessageEvent("message", { source: el.contentWindow, data: { ttok: 3, event: "error" } }),
    );
  });
  await p.locator("#summaryText").waitFor();
  assert.ok((await p.innerText("#summaryText")).includes("11분"));
  assert.deepEqual(errors, []);
  console.log(
    "Verified scene checks, previews, static recovery, new and legacy decks, browser-only builds, offline save, mobile/desktop views, QR readback and expiration.",
  );
} finally {
  await browser.close();
  rmSync(dir, { recursive: true, force: true });
}
