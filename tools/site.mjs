import { readFileSync, writeFileSync } from "node:fs";
const get = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
export function standalone() {
  const model = ["model", "quality"]
    .map((n) =>
      get("../skills/ttok-slides/scripts/" + n + ".mjs")
        .replace(/^export\s*\{[^}]*\};?\s*$/gm, "")
        .replace(/^export /gm, ""),
    )
    .join("\n");
  const player = JSON.stringify(get("../skills/ttok-slides/assets/player.html")).replaceAll(
    "<",
    "\\u003c",
  );
  return get("./portable.in")
    .replace("__MODEL__", () => model)
    .replace("__PLAYER__", () => player);
}
if (process.argv.includes("--build"))
  writeFileSync(new URL("../docs/make.html", import.meta.url), standalone());
