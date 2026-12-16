// Optional visual smoke tests. No browser installation or network access during deck checks.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
import { runChecks } from "./rehearse.mjs";
export async function openBrowser() {
  const req = createRequire(import.meta.url);
  const local = createRequire(process.cwd() + "/package.json");
  let chromium;
  for (const lib of ["playwright", "playwright-core"]) {
    for (const load of [req, local])
      try {
        chromium = load(lib).chromium;
        break;
      } catch {}
    if (chromium) break;
  }
  if (!chromium)
    throw Error("Browser audit needs playwright-core or playwright with a local Chromium browser");
  const executablePath = [
    process.env.TTOK_CHROME,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    chromium.executablePath(),
  ].find((p) => p && existsSync(p));
  if (!executablePath) throw Error("Set TTOK_CHROME to your installed Chrome/Chromium executable");
  return chromium.launch({ executablePath, headless: true });
}

// Local review only. Captions come from indices, never from notes or untrusted slide markup.
function saveOverview(folder, viewports, count) {
  const pages = Array.from({ length: count }, (_, i) => i + 1);
  const sections = viewports
    .map(([w, h]) => {
      const strip = pages
        .map((n) => {
          const file = Number(w) + "-" + n + ".png";
          return (
            '<a href="' +
            file +
            '"><img src="' +
            file +
            '" alt="Slide ' +
            n +
            '"><span>' +
            n +
            "</span></a>"
          );
        })
        .join("");
      return (
        "<section><h2>" +
        Number(w) +
        " × " +
        Number(h) +
        '</h2><div style="--width:' +
        (w < h ? 150 : 280) +
        'px">' +
        strip +
        "</div></section>"
      );
    })
    .join("");
  const style =
    "body{background:#e5e5e2;margin:2vw;color:#232323;font:14px system-ui}h2{font-size:16px}div{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--width)),1fr));gap:14px}a{color:inherit;text-decoration:none}img{width:100%;display:block}span{display:block;margin-top:4px}";
  writeFileSync(
    join(folder, "overview.html"),
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Slide overview</title><style>' +
      style +
      "</style>" +
      sections +
      "</html>",
  );
}

export async function audit(
  file,
  {
    screens,
    source,
    viewports = [
      [1280, 720],
      [390, 844],
    ],
  } = {},
) {
  if (screens) mkdirSync(screens, { recursive: true });
  const browser = await openBrowser(),
    issues = [];
  let current = "load",
    checks = 0;
  try {
    const p = await browser.newPage({ reducedMotion: "reduce" });
    p.setDefaultTimeout(6000);
    p.on("pageerror", (e) => issues.push(current + " script: " + e.message));
    p.on("console", (m) => {
      if (m.type() === "error") issues.push(current + " " + m.text().slice(0, 150));
    });
    await p.route(/^https?:/, (r) => {
      issues.push(current + " external request");
      return r.abort();
    });
    await p.goto(pathToFileURL(file).href);
    const d = await p.locator("#deck").evaluate((e) => JSON.parse(e.textContent));
    if (source) {
      const reviewed = structuredClone(source);
      for (const slide of reviewed.slides) delete slide.checks;
      if (!d.slides.some((s) => "notes" in s))
        for (const slide of reviewed.slides) delete slide.notes;
      const actual = structuredClone(d);
      delete actual.sharing;
      assert.deepEqual(actual, reviewed, "Rehearsal source differs from this deck");
    }
    const inspect = async (frame, suffix) => {
      const size = await frame.evaluate(() => [
        document.documentElement.scrollWidth - innerWidth,
        document.documentElement.scrollHeight - innerHeight,
      ]);
      if (size[0] > 1 || size[1] > 1)
        issues.push(current + " " + suffix + " overflow " + size.join(" × ") + "px");
    };
    for (const [width, height] of viewports) {
      await p.setViewportSize({ width, height });
      for (const [j, s] of d.slides.entries()) {
        current = width + "px slide " + (j + 1);
        await p.evaluate((n) => jump(n), j);
        await p.locator("h1").first().waitFor({ state: "attached" });
        assert.equal(
          await p.locator("#notesBtn").isVisible(),
          !!s.notes,
          current + " note visibility",
        );
        if (s.image || s.svg) await p.locator("img.art").evaluate((el) => el.decode());
        if (["lab", "scene"].includes(s.type)) {
          const f = await p.locator("iframe").elementHandle();
          const frame = await f.contentFrame();
          await frame.waitForFunction(
            () => document.readyState === "complete" && !!document.body?.children.length,
          );
          if (s.type === "scene") await p.locator("#stage iframe").waitFor({ state: "visible" });
          await inspect(frame, s.type);
          const steps = source?.slides[j].checks;
          if (screens)
            await p.screenshot({
              path: screens + "/" + width + "-" + (j + 1) + ".png",
              fullPage: true,
            });
          if (steps?.length) {
            try {
              checks += await frame.evaluate(runChecks, steps);
            } catch (e) {
              throw Error(current + " " + e.message);
            }
          }
          if (s.type === "scene") {
            await p.click("#recap");
            assert.equal(await p.locator("#summaryText").innerText(), s.fallback);
            assert.equal(await p.locator("#stage iframe").count(), 0);
            await inspect(p, "fallback");
            await p.click("#recap");
            await p.locator("#stage iframe").waitFor({ state: "visible" });
            if (steps?.[0] && !steps[0].click && !steps[0].set)
              await (
                await (await p.locator("#stage iframe").elementHandle()).contentFrame()
              ).evaluate(runChecks, [steps[0]]);
          }
        }
        await inspect(p, "default");
        if (screens && !["lab", "scene"].includes(s.type))
          await p.screenshot({
            path: screens + "/" + width + "-" + (j + 1) + ".png",
            fullPage: true,
          });
        if (s.type === "quiz") {
          const buttons = p.locator(".opt");
          assert.equal(await buttons.count(), s.options.length, current + " quiz length");
          await p.mouse.move(1, 1);
          const styles = await buttons.evaluateAll((els) =>
            els.map((el) => {
              const s = getComputedStyle(el);
              return [s.color, s.backgroundColor, s.fontWeight, s.borderColor].join("/");
            }),
          );
          assert.equal(new Set(styles).size, 1, current + " pre-reveal hint");
          assert.equal(await p.locator("#reply").isVisible(), false);
          await buttons.nth((s.answer + 1) % s.options.length).click();
          await p.locator("#reveal").click();
          assert.equal(
            await buttons.nth(s.answer).evaluate((b) => b.classList.contains("correct")),
            true,
            current + " answer",
          );
          assert.ok((await p.locator("#reply").textContent()).includes(s.explain));
          await inspect(p, "answer");
          await p.locator("#reveal").click();
          assert.equal(await p.locator(".correct,[aria-pressed=true]").count(), 0);
        }
        if (s.type === "sequence") {
          for (let k = 0; k < s.items.length; k++) {
            await p.locator(".track button").nth(k).click();
            await inspect(p, "step " + (k + 1));
          }
        }
      }
    }
    if (screens) saveOverview(screens, viewports, d.slides.length);
    if (issues.length) throw Error([...new Set(issues)].join("\n"));
    return { pages: d.slides.length, viewports, checks };
  } finally {
    await browser.close();
  }
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    console.log(await audit(process.argv[2], { screens: process.argv[3] }));
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}
