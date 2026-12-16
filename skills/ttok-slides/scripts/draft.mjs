import { prepare, render, themes } from "./build.mjs";
import { writeFileSync } from "node:fs";
const [src, out, ...list] = process.argv.slice(2);
const choices = list.length ? list : ["midnight", "paper", "signal"];
if (
  !src ||
  !out?.endsWith(".html") ||
  choices.length !== 3 ||
  new Set(choices).size !== 3 ||
  !choices.every((t) => themes.includes(t))
)
  throw Error("node draft.mjs source.json preview.html [midnight paper signal]");
const d = prepare(src);
const cards = choices
  .map((theme, j) => {
    const html = render({ ...d, theme }, { publicCopy: true })
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;");
    return (
      "<section><h2>" +
      "ABC"[j] +
      "　" +
      theme +
      '</h2><div><iframe title="' +
      theme +
      '" sandbox="allow-scripts" srcdoc="' +
      html +
      '"></iframe></div></section>'
    );
  })
  .join("");
const heading = d.lang === "ko" ? "원하는 디자인을 골라 주세요" : "Choose a design";
writeFileSync(
  out,
  `<!doctype html><html lang="${d.lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${heading}</title>
<style>*{box-sizing:border-box}body{margin:auto;padding:5vw;background:#101622;color:white;font-family:system-ui}h1{font-size:clamp(22px,3vw,50px)}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:2vw}h2{font-size:18px}div{aspect-ratio:16/9;overflow:hidden;border-radius:12px;outline:1px solid #fff3;container-type:inline-size}iframe{width:1280px;height:720px;transform-origin:0 0;transform:scale(calc(100cqw / 1280px));border:none}</style>
<h1>${heading}</h1><main>${cards}</main>
<script>document.querySelectorAll('iframe').forEach(f=>new ResizeObserver(()=>{f.style.transform='scale('+f.parentElement.clientWidth/1280+')'}).observe(f.parentElement))</script></html>`,
  { flag: "wx" },
);
