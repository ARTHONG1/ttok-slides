import fs from "node:fs";
import { resolve, dirname, extname } from "node:path";
import { pathToFileURL } from "node:url";

export const themes = ["midnight", "paper", "chalk", "signal", "clear", "orchid"];
const base = ["type", "label", "title", "body", "notes", "minutes"];
const art = ["image", "alt", "art"];
const fields = {
  cover: [...art, "action"],
  visual: art,
  focus: [],
  points: ["items", "phases"],
  chart: ["items", "unit", "max"],
  lab: ["html"],
  quiz: ["options", "answer", "explain"],
  sequence: ["items"],
};
const text = (s) => typeof s === "string" && s.trim().length > 0;
function check(ok, msg) {
  if (!ok) throw Error(msg);
}
function exactKeys(obj, allowed, where) {
  const extra = Object.keys(obj).filter((k) => !allowed.includes(k));
  check(!extra.length, where + " · unknown field: " + extra.join(", "));
}
function goodLab(html) {
  // Only reviewed, locally authored lab files. The player also enforces a sandbox and CSP.
  return (
    text(html) &&
    !/(?:\b(?:src|href)\s*=\s*["']?(?:https?:|\/\/|file:)|@import\s|url\(\s*["']?(?:https?:|\/\/)|\b(?:fetch|XMLHttpRequest|WebSocket)\s*\(|<\s*base\b|http-equiv\s*=\s*["']?refresh)/i.test(
      html,
    )
  );
}
export function validate(d) {
  check(text(d?.title) && Array.isArray(d.slides) && d.slides.length > 0, "Need title and slides[]");
  exactKeys(d, ["title", "lang", "theme", "brand", "slides", "duration", "sources"], "Deck");
  check(["ko", "en"].includes(d.lang) && themes.includes(d.theme), "Use lang ko/en and a known theme");
  if (d.brand !== undefined) check(text(d.brand), "Use a short brand string");
  if (d.sources !== undefined)
    check(
      Array.isArray(d.sources) && d.sources.every((v) => text(v)),
      "sources must be an array of citations",
    );
  if (d.duration !== undefined)
    check(Number.isFinite(d.duration) && d.duration > 0, "duration must be positive minutes");
  d.slides.forEach((s, j) => {
    const where = "Slide " + (j + 1);
    const must = (ok, msg) => check(ok, where + " · " + msg);
    must(
      text(s?.title) && typeof s.type === "string" && Object.hasOwn(fields, s.type),
      "check title and type",
    );
    exactKeys(s, [...base, ...fields[s.type]], where);
    for (const k of ["label", "body", "notes", "action", "unit"])
      if (k in s) must(typeof s[k] === "string", k + " must be text");
    if ("minutes" in s) must(Number.isFinite(s.minutes) && s.minutes > 0, "minutes must be positive");
    if ("image" in s)
      must(
        /^data:image\/(jpeg|png|webp|gif|svg\+xml);base64,[A-Za-z0-9+/=]+$/.test(s.image) &&
          text(s.alt) &&
          !("art" in s),
        "embedded image with alt or art",
      );
    if ("art" in s) must(["moon", "orbit"].includes(s.art), "art must be moon or orbit");
    if (s.type === "cover") must(j < d.slides.length - 1, "cover needs a following slide");
    if (s.type === "quiz") {
      must(
        Array.isArray(s.options) &&
          s.options.length >= 2 &&
          s.options.length <= 5 &&
          s.options.every(text),
        "2–5 options",
      );
      must(
        new Set(s.options.map((x) => x.normalize().trim().replace(/\s+/g, " ").toLowerCase())).size ===
          s.options.length,
        "duplicate quiz choice",
      );
      must(
        !s.options.some((x) => /^\s*(?:✓|✔|✅|정답\s*[:：]|answer\s*:)/i.test(x)),
        "remove answer marks before reveal",
      );
      must(
        Number.isInteger(s.answer) && s.answer >= 0 && s.answer < s.options.length && text(s.explain),
        "zero-based answer and explanation",
      );
    }
    if (["points", "chart", "sequence"].includes(s.type)) {
      const chart = s.type === "chart",
        count = chart ? 6 : s.type === "sequence" ? 5 : 3;
      must(
        Array.isArray(s.items) &&
          s.items.length >= 2 &&
          s.items.length <= count &&
          s.items.every(
            (v) =>
              Array.isArray(v) &&
              v.length === 2 &&
              text(v[0]) &&
              (chart ? Number.isFinite(v[1]) && v[1] >= 0 : text(v[1])),
          ),
        "use 2–" + count + " pairs in items",
      );
      if ("max" in s)
        must(
          Number.isFinite(s.max) && s.max > 0 && s.items.every((v) => v[1] <= s.max),
          "max must cover all values",
        );
      if ("phases" in s)
        must(
          Array.isArray(s.phases) &&
            s.phases.length === s.items.length &&
            s.phases.every(Number.isFinite),
          "one phase angle per item",
        );
    }
    if (s.type === "lab")
      must(goodLab(s.html), "use self-contained lab HTML without external dependencies");
  });
  if (d.duration !== undefined) {
    const total = d.slides.reduce((sum, s) => sum + (s.minutes || 0), 0);
    check(
      d.slides.every((s) => s.minutes) && Math.abs(total - d.duration) < 0.001,
      "Planned " + d.duration + " min. Give each slide minutes, currently " + total + " min total",
    );
  }
}
export function prepare(file, { theme } = {}) {
  const d = JSON.parse(fs.readFileSync(file, "utf8"));
  d.lang ??= "ko";
  d.theme = theme || d.theme || "midnight";
  function local(name) {
    check(
      text(name) && /^[\p{L}\p{M}\d _.-]+$/u.test(name) && !name.startsWith("."),
      "Use a local sibling filename",
    );
    const path = resolve(dirname(file), name);
    check(fs.lstatSync(path).isFile(), "File required");
    return fs.readFileSync(path);
  }
  for (const s of d.slides || []) {
    if (s.type === "lab" && s.file) {
      check(/\.html$/i.test(s.file) && !("html" in s), "Use one .html file for each lab");
      s.html = local(s.file).toString();
      delete s.file;
    }
    if (s.image && !s.image.startsWith("data:")) {
      const ext = extname(s.image)
        .slice(1)
        .toLowerCase()
        .replace(/^jpg$/, "jpeg")
        .replace(/^svg$/, "svg+xml");
      check(["png", "jpeg", "gif", "webp", "svg+xml"].includes(ext), "Use PNG, JPEG, GIF, WebP or SVG");
      const bytes = local(s.image);
      if (ext === "svg+xml")
        check(
          goodLab(bytes.toString()) && !/<script\b|<foreignObject|\son\w+\s*=/i.test(bytes.toString()),
          "Use a static inline SVG illustration",
        );
      s.image = "data:image/" + ext + ";base64," + bytes.toString("base64");
    }
  }
  validate(d);
  return d;
}

export function render(source, { publicCopy = false, sharing } = {}) {
  const d = structuredClone(source);
  validate(d);
  if (publicCopy) {
    for (const s of d.slides) delete s.notes;
  } else if (sharing) d.sharing = sharing;
  const title = d.title.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return fs
    .readFileSync(new URL("../assets/player.html", import.meta.url), "utf8")
    .replace('lang="ko"', 'lang="' + d.lang + '"')
    .replace("TTOK_DECK", () => JSON.stringify(d).replaceAll("<", "\\u003c"))
    .replace("TTOK_TITLE", () => title);
}
export function build(file, opts = {}) {
  return render(prepare(file, opts), opts);
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    const [input, output, ...flags] = process.argv.slice(2);
    check(
      input && output && /\.html$/i.test(output) && /\.json$/i.test(input),
      "node build.mjs input.json output.html [--public] [--theme=paper] [--force]",
    );
    check(
      flags.every((x) => ["--public", "--force"].includes(x) || x.startsWith("--theme=")),
      "Unknown option",
    );
    const html = build(input, {
      theme: flags.find((x) => x.startsWith("--theme="))?.slice(8),
      publicCopy: flags.includes("--public"),
    });
    fs.writeFileSync(output, html, { flag: flags.includes("--force") ? "w" : "wx" });
    console.log(output, Buffer.byteLength(html), "bytes · offline");
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}
