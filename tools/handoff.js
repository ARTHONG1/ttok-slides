// Both ends hash the same public payload, its URL and the time the upload file was made.
async function fingerprint(data, base, stamp) {
  const seed = new TextEncoder().encode(JSON.stringify([base, stamp, data]));
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", seed));
  return Array.from(hash.slice(0, 12), (b) => b.toString(16).padStart(2, "0")).join("");
}
function siteAddress(url) {
  return /^https:\/\/[a-z0-9][a-z0-9-]{1,62}\.htmlkin\.io\/$/.test(url);
}
async function onPublished(stamp, checking) {
  if (!checking || !siteAddress(location.origin + "/") || window.top !== window.self) return;
  if (!document.querySelector("#stage h1") || !document.getElementById("notesBtn").hidden) return;
  const data = JSON.parse(document.getElementById("deck").textContent);
  if (data.sharing || data.slides.some((s) => "notes" in s)) return;
  const base = location.origin + "/";
  const code = await fingerprint(data, base, stamp);
  const dialog = document.createElement("dialog");
  const label = document.createElement("label");
  label.innerText = "발표 확인값 · 복사해서 제작 탭에 붙여 넣으세요.";
  const field = document.createElement("input");
  field.style = "display:block;margin:18px 0;width:100%;font:16px monospace;padding:12px";
  field.value = base + "|" + stamp + "|" + code;
  field.readOnly = true;
  field.onclick = () => field.select();
  label.append(field);
  const done = document.createElement("button");
  done.innerText = "발표 보기";
  done.onclick = () => dialog.close();
  dialog.append(label, done);
  document.body.append(dialog);
  dialog.showModal();
  field.select();
}
function uploadedHTML(html, stamp) {
  return html
    .replace(
      "<head>",
      '<head><meta name="robots" content="noindex,nofollow,noarchive"><style>body #app{min-height:calc(100dvh - 72px);margin-bottom:72px}body #app main{padding-block:1.3vh}@media(max-width:760px),(max-aspect-ratio:1/1){body #app iframe{height:425px}}@media(min-width:761px) and (max-height:780px){body #app header,body #app footer{min-height:52px}}</style>',
    )
    .replace(
      "\nroute();\n",
      () =>
        "\nconst checking=location.hash==='#check';\nroute();\n" +
        [siteAddress, fingerprint, onPublished].map((fn) => fn.toString()).join("\n") +
        "\nonPublished(" +
        stamp +
        ",checking);\n",
    );
}
function codePNG(url) {
  const q = qrcode(0, "Q");
  q.addData(url, "Byte");
  q.make();
  const n = q.getModuleCount(),
    c = document.createElement("canvas"),
    step = 16;
  c.width = c.height = (n + 8) * step;
  const g = c.getContext("2d");
  g.fillStyle = "#fff";
  g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = "#000";
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      if (q.isDark(i, j)) g.fillRect((j + 4) * step, (i + 4) * step, step, step);
  return c.toDataURL("image/png");
}
let current = null,
  revision = 0;
function setFile(id, html) {
  const a = find(id);
  if (a.href) URL.revokeObjectURL(a.href);
  a.href = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
}
function clearReceipt() {
  revision++;
  find("handoff").hidden = true;
  find("verifyResult").textContent = "";
  for (const id of ["publicURL", "png"]) find(id).removeAttribute("href");
  find("qrImage").removeAttribute("src");
  if (current) setFile("speaker", current.presenter);
}
function prepareUpload() {
  clearReceipt();
  find("proof").value = "";
  try {
    checkPublic(current.deck);
  } catch (error) {
    find("upload").removeAttribute("href");
    find("verifyResult").textContent = error.message;
    return false;
  }
  current.stamp = Date.now();
  current.upload = uploadedHTML(current.audience, current.stamp);
  setFile("upload", current.upload);
  return true;
}
find("upload").onclick = prepareUpload;
find("copyHTML").onclick = async () => {
  if (!prepareUpload()) return;
  try {
    await navigator.clipboard.writeText(current.upload);
    find("verifyResult").textContent =
      "공개용 HTML을 복사했습니다. 게시 탭에서 Paste HTML을 선택하세요.";
  } catch {
    find("verifyResult").textContent =
      "복사 기능을 사용할 수 없습니다. 게시용 index.html을 저장하세요.";
  }
};
find("proof").oninput = clearReceipt;
find("verify").onclick = async () => {
  clearReceipt();
  const token = revision;
  try {
    const [url, when, proof, ...extra] = find("proof").value.trim().split("|");
    const stamp = Number(when);
    if (!current?.stamp || !siteAddress(url) || extra.length || !proof || !Number.isSafeInteger(stamp))
      throw Error("현재 게시용 파일의 공개 주소 끝에 #check를 붙여 확인값을 복사하세요.");
    const cutoff = stamp + 86400000;
    if (Date.now() < stamp - 60000 || Date.now() >= cutoff) throw Error("공유 가능 시간이 지났습니다.");
    if (proof !== (await fingerprint(current.data, url, stamp)))
      throw Error("공개 주소와 현재 발표가 일치하지 않습니다.");
    if (token !== revision) return;
    const png = codePNG(url),
      expiresAt = new Date(cutoff).toISOString();
    const sharing = { url, expiresAt, png: png.split(",")[1], estimated: true };
    setFile("speaker", formatDeck(player, current.deck, { sharing }));
    find("qrImage").src = find("png").href = png;
    find("publicURL").textContent = find("publicURL").href = url;
    find("limit").textContent =
      "익명 게시 후 최대 24시간 · 사용 권장 기한 " +
      new Date(cutoff).toLocaleString("ko-KR", { timeZone: "Asia/Seoul" }) +
      " KST (게시 파일 생성 기준)";
    find("handoff").hidden = false;
    find("verifyResult").textContent =
      "공개 주소와 발표 원고가 일치합니다. 아래 QR 이미지와 HTML 두 파일을 함께 전달하세요.";
  } catch (e) {
    if (token === revision) find("verifyResult").textContent = e.message;
  }
};
