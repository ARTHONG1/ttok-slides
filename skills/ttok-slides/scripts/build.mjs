import fs from "node:fs";
import { resolve, dirname, extname } from "node:path";
import { pathToFileURL } from "node:url";

import { validate, formatDeck, check, text, goodLab } from "./model.mjs";
export { validate, themes } from "./model.mjs";
export function prepare(file, { theme } = {}) {
  const d = JSON.parse(fs.readFileSync(file, "utf8"));
  d.lang ??= "ko";
  if (theme) delete d.design;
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
    if (["lab", "scene"].includes(s.type) && s.file) {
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

export function render(source, options = {}) {
  return formatDeck(
    fs.readFileSync(new URL("../assets/player.html", import.meta.url), "utf8"),
    source,
    options,
  );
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
