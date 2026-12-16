import fs from "node:fs";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { prepare, render } from "./build.mjs";
import { review } from "./quality.mjs";
import { publishDeck, verify, digest } from "./publish.mjs";
import { qr, qrPNG } from "./qr.mjs";

export async function deliver(
  file,
  folder,
  { theme, lesson = false, online = false, recheck = false, request = fetch, browser = false } = {},
) {
  const d = prepare(file, { theme });
  const reviewResult = review(d, { lesson });
  if (reviewResult.errors.length) throw Error(reviewResult.errors.join("\n"));
  const dir = resolve(folder);
  const put = (name, data) => fs.writeFileSync(join(dir, name), data);
  const json = (name, obj) => put(name, JSON.stringify(obj, null, 2) + "\n");
  const pendingPath = join(dir, ".pending.json");
  const privateName = lesson ? "teacher.html" : "presenter.html",
    sharedName = lesson ? "student.html" : "audience.html";
  const presenter = render(d),
    audience = render(d, { publicCopy: true });
  const receipt = {
    ...reviewResult,
    presenter: privateName,
    audience: sharedName,
    ...(lesson ? { teacher: privateName, student: sharedName } : {}),
    theme: d.theme,
    mode: "offline",
    browser: "not run",
    audienceSHA256: digest(audience),
    ...(lesson ? { studentSHA256: digest(audience) } : {}),
  };
  const pending = (record) => json(".pending.json", { ...record, presenterHash: digest(presenter) });
  if (recheck) {
    if (online || !fs.existsSync(pendingPath) || fs.existsSync(join(dir, "qr.png")))
      throw Error("Use --recheck only on an unverified delivery folder");
  } else {
    fs.mkdirSync(dir); // A new folder prevents stale QR codes or links from a previous run.
    put(privateName, presenter);
    put(sharedName, audience);
    json("delivery.json", receipt);
  }
  if (browser) {
    const { audit } = await import("./screen.mjs");
    const first = await audit(join(dir, privateName), { source: d });
    const second = await audit(join(dir, sharedName), { source: d });
    receipt.passedChecks = first.checks + second.checks;
    receipt.browser = "passed";
    json("delivery.json", receipt);
  }
  if (!online && !recheck) return receipt;
  let status;
  if (recheck) {
    status = JSON.parse(fs.readFileSync(pendingPath, "utf8"));
    if (
      status.hash !== digest(audience) ||
      (status.presenterHash ?? status.teacherHash) !== digest(presenter) ||
      fs.readFileSync(join(dir, sharedName), "utf8") !== audience ||
      fs.readFileSync(join(dir, privateName), "utf8") !== presenter
    )
      throw Error("The source, theme or output changed since publishing");
    status.verified = await verify(audience, status, request);
  } else status = await publishDeck(d, { request, pending });
  if (!status.verified)
    throw Error(
      "Could not verify the live deck. Use the same command with --recheck instead of --public-24h. No QR issued.",
    );
  const { url, expiresAt } = status;
  const png = qrPNG(url);
  const sharing = { url, expiresAt, png: png.toString("base64") };
  const expiryKST =
    new Intl.DateTimeFormat("ko-KR", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Asia/Seoul",
    }).format(new Date(expiresAt)) + " KST";
  const notice =
    d.lang === "ko"
      ? "링크와 QR은 공개 후 최대 24시간만 유효합니다. HTML은 만료되지 않습니다."
      : "Public link and QR expire within 24 hours. Keep the offline HTML.";
  put("qr.png", png);
  put("qr.svg", qr(url));
  put("link.txt", url + "\n" + notice + "\n" + (d.lang === "ko" ? expiryKST : expiresAt) + "\n");
  put(privateName, render(d, { sharing }));
  Object.assign(receipt, {
    verified: true,
    mode: "public",
    url,
    expiresAt,
    expiryKST,
    notice,
    qr: "qr.png",
    print: "qr.svg",
  });
  json("delivery.json", receipt);
  fs.unlinkSync(pendingPath);
  return receipt;
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [file, dir, ...args] = process.argv.slice(2);
  try {
    if (
      !file?.endsWith(".json") ||
      !dir ||
      dir.startsWith("--") ||
      args.some(
        (x) =>
          !["--lesson", "--public-24h", "--recheck", "--browser"].includes(x) &&
          !/^--theme=[a-z]+$/.test(x),
      )
    )
      throw Error(
        "node deliver.mjs deck.json NEW-DIR [--lesson] [--theme=paper] [--browser] [--public-24h | --recheck]",
      );
    const result = await deliver(file, dir, {
      lesson: args.includes("--lesson"),
      theme: args.find((x) => x.startsWith("--theme="))?.slice(8),
      browser: args.includes("--browser"),
      online: args.includes("--public-24h"),
      recheck: args.includes("--recheck"),
    });
    console.log(JSON.stringify(result, null, 2));
  } catch (e) {
    console.error(e.message.replace(/https?:\S+/g, "[URL]"));
    if (dir && fs.existsSync(join(dir, ".pending.json")))
      console.error("Check this same delivery with --recheck before creating any new link.");
    process.exitCode = 1;
  }
}
