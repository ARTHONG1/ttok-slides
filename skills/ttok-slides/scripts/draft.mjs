import { prepare, render, themes } from "./build.mjs";
import { writeFileSync } from "node:fs";
const [src, out, ...list] = process.argv.slice(2);
const different = list.length === 2 && list.every((name) => name.endsWith(".json"));
const choices = different ? [src, ...list] : list.length ? list : ["midnight", "paper", "signal"];
if (
  !src ||
  !out?.endsWith(".html") ||
  choices.length !== 3 ||
  new Set(choices).size !== 3 ||
  (!different && !choices.every((t) => themes.includes(t)))
)
  throw Error("node draft.mjs source.json preview.html [B.json C.json | midnight paper signal]");
const d = prepare(src);
const { design, ...base } = d;
const versions = different
  ? choices.map((path) => prepare(path))
  : choices.map((theme) => ({ ...base, theme }));
if (different) {
  const compositions = versions.map((v) =>
    JSON.stringify(v.slides.map((s) => [s.type, s.layout, s.html, s.svg, s.art, s.image])),
  );
  if (new Set(compositions).size !== 3)
    throw Error("Create three distinct compositions, not palette-only changes.");
}
const cards = versions
  .map((version, j) => {
    const theme = different ? (d.lang === "ko" ? "구성" : "Design") : version.theme;
    const html = render(version, { publicCopy: true })
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;");
    return (
      "<section><h2>" +
      theme +
      "　" +
      "ABC"[j] +
      '</h2><button type="button" aria-pressed="false">' +
      (d.lang === "ko" ? "크게 보기" : "Enlarge") +
      '</button><div><iframe title="' +
      theme +
      " ABC"[j + 1] +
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
<style>*{box-sizing:border-box}body{margin:auto;padding:5vw;background:#faf9f5;color:#20231f;font-family:system-ui}h1{font-size:clamp(22px,3vw,50px)}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:2vw}@media(min-width:1080px){main{grid-template-columns:repeat(3,minmax(0,1fr))}}
h2{font-size:18px;display:inline-block}button{background:#27342d;color:white;cursor:pointer;border:none;padding:10px 16px;border-radius:2px;float:right;font:inherit}button:hover{background:#a53417}
section.large{position:fixed;z-index:2;inset:0;overflow:auto;padding:16px max(3vw,(100vw - 155vh)/2);background:#faf9f5}div{aspect-ratio:16/9;overflow:hidden;outline:1px solid #2222;container-type:inline-size}iframe{width:1280px;height:720px;transform-origin:0 0;transform:scale(calc(100cqw / 1280px));border:none}section.large iframe{width:100%;height:100%;transform:none!important}
section.large div{aspect-ratio:auto;height:calc(100dvh - 100px)}@media(max-width:760px){section.large{padding:6px}section.large div{height:calc(100dvh - 77px)}}</style>
<h1>${heading}</h1><main>${cards}</main>
<script>
const enlarge=b=>{
 const expanded=b.parentNode.classList.toggle("large");
 b.setAttribute("aria-pressed",expanded);
 b.textContent=expanded?"${d.lang === "ko" ? "모두 보기" : "Show all"}":"${d.lang === "ko" ? "크게 보기" : "Enlarge"}";
 for(const s of document.querySelectorAll("section"))s.inert=expanded&&s!==b.parentNode;
}
for(const b of document.querySelectorAll('button'))b.onclick=()=>enlarge(b);
addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.large button')?.click()});
document.querySelectorAll('iframe').forEach(f=>new ResizeObserver(()=>{f.style.transform='scale('+f.parentElement.clientWidth/1280+')'}).observe(f.parentElement))</script></html>`,
  { flag: "wx" },
);
