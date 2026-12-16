// Public delivery entry point for agents with user authorization. Use deliver.mjs for drafts or private decks.
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { deliver } from "./deliver.mjs";
import { digest, validURL } from "./publish.mjs";
import { qrPNG } from "./qr.mjs";

export function handoff(dir) {
  const read = (name) => readFileSync(join(dir, name));
  const receipt = JSON.parse(read("delivery.json"));
  if (
    receipt.mode !== "public" ||
    receipt.verified !== true ||
    !validURL(receipt.url) ||
    !(Date.parse(receipt.expiresAt) > Date.now())
  )
    throw Error("No current verified publication");
  const { presenter, audience, url } = receipt;
  const names = [
    ["presenter.html", "audience.html"],
    ["teacher.html", "student.html"],
  ];
  if (!names.some(([p, a]) => presenter === p && audience === a)) throw Error("Unexpected deck names");
  const parse = (name) =>
    JSON.parse(read(name).toString().split('id="deck">')[1].split("</script>")[0]);
  const speaker = parse(presenter);
  const shared = parse(audience);
  const png = read("qr.png");
  if (
    !png.equals(qrPNG(url)) ||
    read("link.txt").toString().split("\n")[0] !== url ||
    speaker.sharing?.png !== png.toString("base64") ||
    speaker.sharing?.url !== url ||
    speaker.sharing.expiresAt !== receipt.expiresAt ||
    receipt.audienceSHA256 !== digest(read(audience))
  )
    throw Error("Files and URL do not match");
  delete speaker.sharing;
  for (const s of speaker.slides) delete s.notes;
  if (JSON.stringify(speaker) !== JSON.stringify(shared))
    throw Error("Deck versions differ or notes are exposed");
  return {
    complete: true,
    verified: true,
    url,
    expiresAt: receipt.expiresAt,
    expiryKST: receipt.expiryKST,
    message:
      speaker.lang === "ko"
        ? `발표 열기 ${url}\n공개 링크와 QR은 최대 24시간 유효하며 ${receipt.expiryKST}에 만료됩니다. 저장한 HTML은 계속 사용할 수 있습니다.`
        : `Open slides ${url}\nThe public link and QR expire within 24 hours, at ${receipt.expiresAt}. Keep the offline HTML.`,
    attachments: ["qr.png", presenter, audience],
    inlineImage: "qr.png",
    optional: ["qr.svg", "link.txt"],
  };
}

export async function finish(file, dir, { lesson = false, browser = false, request = fetch } = {}) {
  const pending = () => existsSync(join(dir, ".pending.json")) && !existsSync(join(dir, "qr.png"));
  const args = { lesson, browser, request };
  if (pending()) await deliver(file, dir, { ...args, recheck: true });
  else {
    try {
      await deliver(file, dir, { ...args, online: true });
    } catch (error) {
      if (!pending()) throw error;
      // The upload may already be live. Never repeat creation, upload or finalization here.
      await deliver(file, dir, { ...args, recheck: true });
    }
  }
  const result = handoff(dir);
  writeFileSync(join(dir, "send.json"), JSON.stringify(result, null, 2) + "\n", { flag: "wx" });
  return result;
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [file, dir, ...flags] = process.argv.slice(2);
  try {
    if (
      !file?.endsWith(".json") ||
      !dir ||
      dir.startsWith("-") ||
      flags.some((x) => !["--lesson", "--browser"].includes(x))
    )
      throw Error("node auto.mjs deck.json NEW-DIR [--lesson] [--browser]");
    console.log(
      JSON.stringify(
        await finish(file, dir, {
          lesson: flags.includes("--lesson"),
          browser: flags.includes("--browser"),
        }),
        null,
        2,
      ),
    );
  } catch (error) {
    const uncertain = !!dir && existsSync(join(dir, ".pending.json"));
    console.error(
      JSON.stringify({
        complete: false,
        reason: error.message.replace(/https?:\S+/g, "[URL]"),
        next: uncertain
          ? "Possibly published. Do not republish. Keep offline files and retry read-only with the same inputs."
          : "Inspect offline files. If publication was blocked before finalization, use the approved browser route when available.",
      }),
    );
    process.exitCode = 1;
  }
}
