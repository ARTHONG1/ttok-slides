// Rehearse local input before enabling downloads. No test steps remain in the delivered decks.
async function rehearsal(d, progress, alive) {
  let passed = 0;
  for (const [i, s] of d.slides.entries()) {
    if (s.type !== "scene" && !s.checks?.length) continue;
    for (const [w, h] of [
      [1280, 576],
      [390, 732],
    ]) {
      if (!alive()) return;
      const scope = i + 1 + "쪽 · " + w + "px";
      progress(scope + " 장면 확인 중…");
      const probe = document.createElement("iframe");
      probe.setAttribute("sandbox", "allow-scripts");
      probe.setAttribute("aria-hidden", "true");
      probe.inert = true;
      probe.style.cssText =
        "position:fixed;left:-9999px;top:0;width:" + w + "px;height:" + h + "px;opacity:0";
      try {
        await new Promise((resolve, reject) => {
          let timer;
          function done(error) {
            clearTimeout(timer);
            removeEventListener("message", handle);
            if (error) reject(Error(scope + " · " + error));
            else resolve();
          }
          const handle = (e) => {
            if (e.source !== probe.contentWindow || !e.data || e.data.probe !== true) return;
            done(e.data.error);
          };
          addEventListener("message", handle);
          timer = setTimeout(() => done("응답 시간 초과"), 12000);
          const script = (code) => "<scr" + "ipt>" + code + "</scr" + "ipt>";
          const args = JSON.stringify(s.checks || []).replaceAll("<", "\\u003c");
          const runner =
            "(()=>{const report=error=>parent.postMessage({probe:true,error},'*');addEventListener('error',e=>report(e.message||'script error'));addEventListener('unhandledrejection',()=>report('promise error'));addEventListener('load',()=>(" +
            runChecks.toString() +
            ")(" +
            args +
            ").then(()=>report(''),e=>report(e.message)))})()";
          probe.srcdoc =
            '<!doctype html><html lang="' +
            d.lang +
            '"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\';script-src \'unsafe-inline\';style-src \'unsafe-inline\';img-src data:">' +
            script(runner) +
            s.html.replace(/<!doctype html>/i, "");
          document.body.append(probe);
        });
        passed += (s.checks || []).length;
      } finally {
        probe.remove();
      }
    }
  }
  return passed;
}
