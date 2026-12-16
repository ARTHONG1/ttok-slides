import { readFileSync } from "node:fs";
import { PNG } from "pngjs";
import jsQR from "jsqr";
import assert from "node:assert/strict";
import { digest, verify } from "../skills/ttok-slides/scripts/publish.mjs";
import { openBrowser } from "../skills/ttok-slides/scripts/screen.mjs";
const dir = process.argv[2];
const read = (name) => readFileSync(dir + "/" + name);
const receipt = JSON.parse(read("delivery.json"));
const png = PNG.sync.read(read("qr.png"));
const scan = jsQR(png.data, png.width, png.height);
assert.equal(scan?.data, receipt.url);
assert.equal(read("link.txt").toString().split("\n")[0], scan.data);
const html = read("student.html").toString();
const parse = (text) => JSON.parse(text.split('id="deck">')[1].split("</script>")[0]);
const teacher = parse(read("teacher.html").toString());
assert.equal(teacher.sharing.png, read("qr.png").toString("base64"));
assert.equal(teacher.sharing.url, scan.data);
delete teacher.sharing;
teacher.slides.forEach((s) => delete s.notes);
assert.deepEqual(teacher, parse(html));
assert.equal(digest(html), receipt.studentSHA256);
assert.ok(await verify(html, receipt));
const browser = await openBrowser();
try {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
  p.setDefaultTimeout(10000);
  const r = await p.goto(scan.data + "#5", { waitUntil: "domcontentloaded" });
  assert.equal(r.status(), 200);
  await p.frameLocator("iframe").locator('[data-pos="180"]').click();
  assert.equal(await p.frameLocator("iframe").locator("#portion").innerText(), "밝은 면 100%");
  await p.click("#next");
  await p.click("#next");
  await p.locator(".opt").nth(1).click();
  await p.click("#reveal");
  assert.match(await p.innerText("#reply"), /맞아요/);
  assert.ok(!(await p.isVisible("#notesBtn")));
  console.log(
    "PNG matched the text link, teacher deck and public student copy. Opened and tested the lab and quiz at",
    scan.data,
    receipt.expiryKST,
  );
} finally {
  await browser.close();
}
