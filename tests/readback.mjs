import { readFileSync } from "node:fs";
import { PNG } from "pngjs";
import jsQR from "jsqr";
import assert from "node:assert/strict";
import { digest, verify } from "../skills/ttok-slides/scripts/publish.mjs";
import { openBrowser } from "../skills/ttok-slides/scripts/screen.mjs";
const dir = process.argv[2];
const read = (name) => readFileSync(dir + "/" + name);
const receipt = JSON.parse(read("delivery.json"));
const packet = JSON.parse(read("send.json"));
assert.equal(packet.url, receipt.url);
assert.deepEqual(packet.attachments, ["qr.png", receipt.presenter, receipt.audience]);
assert.ok(packet.complete && packet.verified && packet.message.includes(receipt.url));
const png = PNG.sync.read(read("qr.png"));
const scan = jsQR(png.data, png.width, png.height);
assert.equal(scan?.data, receipt.url);
assert.equal(read("link.txt").toString().split("\n")[0], scan.data);
const html = read(receipt.audience).toString();
const parse = (text) => JSON.parse(text.split('id="deck">')[1].split("</script>")[0]);
const presenter = parse(read(receipt.presenter).toString());
assert.equal(presenter.sharing.png, read("qr.png").toString("base64"));
assert.equal(presenter.sharing.url, scan.data);
delete presenter.sharing;
presenter.slides.forEach((s) => delete s.notes);
assert.deepEqual(presenter, parse(html));
assert.equal(digest(html), receipt.audienceSHA256);
assert.ok(await verify(html, receipt));
const browser = await openBrowser();
try {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
  p.setDefaultTimeout(10000);
  const cafe = presenter.slides[1]?.type === "scene";
  const r = await p.goto(scan.data + (cafe ? "#2" : "#4"), { waitUntil: "domcontentloaded" });
  assert.equal(r.status(), 200);
  const model = p.frameLocator("iframe");
  if (cafe) {
    assert.equal(receipt.browser, "passed");
    assert.equal(receipt.passedChecks, 16);
    await model.locator("#staff2").click();
    assert.equal(await model.locator("#last").innerText(), "0분");
    await p.click("#recap");
    assert.ok((await p.innerText("#summaryText")).includes("11분"));
    await p.click("#next");
    await p.locator(".focus").waitFor();
  } else {
    await model.getByRole("button", { name: "30분", exact: true }).click();
    assert.equal(await model.locator("#sum").innerText(), "0시간 차이");
    await p.click("#next");
    assert.equal(await p.locator(".road li").count(), 4);
  }
  assert.ok(!(await p.isVisible("#notesBtn")));
  console.log(
    "PNG matched the text link, speaker deck and audience copy. Tested the calculator and navigation at",
    scan.data,
    receipt.expiryKST,
  );
} finally {
  await browser.close();
}
