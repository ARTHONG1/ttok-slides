// A single, anonymous public deployment. Never reads account keys or uploads a directory.
import { prepare, render } from "./build.mjs";
import { checkPublic } from "./model.mjs";
import { qr } from "./qr.mjs";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import { writeFileSync, existsSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
export { qr };
const api = "https://here.now/api/v1/publish";
export const digest = (body) => createHash("sha256").update(body).digest("hex");
async function send(request, step, url, options) {
  const r = await request(url, {
    ...options,
    redirect: "error",
    credentials: "omit",
    signal: AbortSignal.timeout(35000),
  }).catch((e) => {
    throw Error(step + " failed (" + (e.cause?.code || "network") + "). Keep the offline HTML.");
  });
  if (!r.ok) throw Error(step + " failed (HTTP " + r.status + "). Keep the offline copy.");
  return r;
}
export function validURL(url) {
  return typeof url === "string" && /^https:\/\/[a-z0-9-]+\.here\.now\/$/.test(url);
}
// The host inserts social preview metadata. Match the complete payload, styling and executable player.
export function matches(html, remote) {
  const start = '<script type="application/json" id="deck">';
  const a = html.indexOf(start),
    b = html.indexOf("<style>"),
    end = html.indexOf("</style>");
  return (
    a >= 0 &&
    b >= 0 &&
    end > b &&
    remote.split(start).length === 2 &&
    remote.includes(html.slice(b, end + 8)) &&
    remote.includes(html.slice(a, html.lastIndexOf("</script>") + 9))
  );
}
export async function verify(
  html,
  { url, expiresAt },
  request = fetch,
  delays = [0, 1000, 3000, 5000],
) {
  if (!validURL(url)) throw Error("Unexpected public URL");
  const ttl = Date.parse(expiresAt) - Date.now();
  if (!Number.isFinite(ttl) || ttl <= 0 || ttl > 86400000 + 300000)
    throw Error("Could not confirm the 24-hour expiry");
  for (const delay of delays) {
    if (delay) await wait(delay);
    try {
      const page = await send(request, "Check", url, { cache: "no-store" });
      const ct = page.headers?.get("content-type");
      if (ct && !ct.includes("text/html")) continue;
      if (matches(html, await page.text()) && Date.parse(expiresAt) > Date.now()) return true;
    } catch {}
  }
  return false;
}
export async function publishDeck(d, { request = fetch, pending = () => {} } = {}) {
  checkPublic(d);
  const html = render(d, { publicCopy: true });
  const meta = {
    path: "index.html",
    contentType: "text/html; charset=utf-8",
    size: Buffer.byteLength(html),
    hash: digest(html),
  };
  const post = (step, url, data) =>
    send(request, step, url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((r) => r.json());
  const info = await post("Create", api, { files: [meta], ttlSeconds: 86400 });
  const { upload, siteUrl, expiresAt, slug } = info;
  const url = "https://" + slug + ".here.now/";
  if (
    !validURL(url) ||
    ![url, url.slice(0, -1)].includes(siteUrl) ||
    upload?.finalizeUrl !== api + "/" + slug + "/finalize" ||
    !upload.versionId
  )
    throw Error("Unexpected site details");
  const part = upload.uploads?.[0];
  if (part) {
    const dest = new URL(part.url);
    if (
      part.path !== "index.html" ||
      dest.protocol !== "https:" ||
      !dest.hostname.endsWith(".r2.cloudflarestorage.com")
    )
      throw Error("Unexpected upload target");
    await send(request, "Upload", part.url, {
      method: "PUT",
      body: html,
      headers: { "Content-Type": part.headers?.["Content-Type"] || meta.contentType },
    });
  } else if (!upload.skipped?.length) throw Error("Missing upload");
  // Preserve only public fields for a read-only retry, never the claim token or upload URL.
  const record = { url, expiresAt, hash: meta.hash };
  pending(record);
  const done = await post("Finalize", upload.finalizeUrl, { versionId: upload.versionId });
  if (!done.currentVersionId) throw Error("Could not confirm publication");
  record.expiresAt = done.expiresAt || expiresAt;
  pending(record);
  const verified = await verify(html, record, request);
  return {
    ...record,
    verified,
    notice:
      "Public for up to 24 hours. Save the offline HTML now. 공개 링크는 최대 24시간 유지됩니다. HTML 원본을 보관하세요.",
  };
}
export const publish = (file, request = fetch) => publishDeck(prepare(file), { request });
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    const [file, flag, out] = process.argv.slice(2);
    if (
      !file?.endsWith(".json") ||
      flag !== "--public-24h" ||
      (out && (!out.endsWith(".svg") || existsSync(out)))
    )
      throw Error("Usage: node publish.mjs deck.json --public-24h [new-qr.svg]");
    const result = await publish(file);
    console.log(JSON.stringify(result, null, 2));
    if (result.verified && out) writeFileSync(out, qr(result.url), { flag: "wx" });
    if (!result.verified) process.exitCode = 2;
  } catch (e) {
    console.error(e.message.replace(/https?:\S+/g, "[URL]"));
    process.exitCode = 1;
  }
}
