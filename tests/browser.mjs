import { audit, openBrowser } from "../skills/ttok-slides/scripts/screen.mjs";
import { deliver } from "../skills/ttok-slides/scripts/deliver.mjs";
import { build } from "../skills/ttok-slides/scripts/build.mjs";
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
for (const name of ["moon", "fractions"]) {
  const target = "docs/" + name + ".html";
  assert.equal(build(skill + "/assets/examples/" + name + ".json"), readFileSync(target, "utf8"));
  console.log(name, await audit(target));
}
const browser = await openBrowser();
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 }, reducedMotion: "reduce" });
  p.setDefaultTimeout(6000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  async function download(selector, filename) {
    const download = p.waitForEvent("download");
    await p.locator(selector).click();
    await (await download).saveAs(filename);
  }
  await p.goto(href("docs/moon.html", 5));
  const f = p.frameLocator("iframe");
  for (const [pos, percent] of [
    [0, 0],
    [45, 15],
    [90, 50],
    [180, 100],
    [270, 50],
  ]) {
    await f.locator('[data-pos="' + pos + '"]').click();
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
  await deliver(example, kit, { online: true, lesson: true, request });
  await p.goto(href(join(kit, "teacher.html"), 5));
  await p.click("#share");
  assert.equal(await p.locator("#link").getAttribute("href"), url);
  await download("#saveQR", join(dir, "saved.png"));
  for (const raw of [readFileSync(join(dir, "saved.png")), await p.locator("#qrView").screenshot()]) {
    const png = PNG.sync.read(raw);
    assert.equal(jsQR(png.data, png.width, png.height)?.data, url);
  }
  await p.evaluate(() => {
    Date.now = () => Number.MAX_SAFE_INTEGER;
  });
  await p.click("#hideShare");
  await p.click("#share");
  assert.equal(await p.locator("#link").isVisible(), false);
  await p.goto(href(join(kit, "student.html"), 5));
  assert.equal(await p.locator("#share").isVisible(), false);
  assert.equal(await p.locator("#notesBtn").isVisible(), false);
  assert.deepEqual(errors, []);
  console.log(
    "Verified both models, offline save, slide sequence, themes, notes, mobile/desktop views, QR readback and expiration.",
  );
} finally {
  await browser.close();
  rmSync(dir, { recursive: true, force: true });
}
