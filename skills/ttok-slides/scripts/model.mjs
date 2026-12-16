export const themes = ["midnight", "paper", "chalk", "signal", "clear", "orchid"];
const base = ["type", "label", "title", "body", "notes", "minutes"];
const art = ["image", "alt", "art", "svg", "layout"];
const fields = {
  cover: [...art, "action"],
  visual: art,
  focus: ["layout"],
  points: ["items", "phases"],
  chart: ["items", "unit", "max"],
  lab: ["html", "checks"],
  scene: ["html", "fallback", "checks", "svg", "alt"],
  quiz: ["options", "answer", "explain"],
  sequence: ["items"],
  compare: ["columns", "rows"],
  metric: ["value", "caption"],
  timeline: ["items"],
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
export function contrast(a, b) {
  const light = (c) => {
    const channels = c
      .slice(1)
      .match(/../g)
      .map((h) => parseInt(h, 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  };
  const x = light(a),
    y = light(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
export function validate(d) {
  check(
    text(d?.title) && Array.isArray(d.slides) && d.slides.length > 0,
    "Need title and slides[]",
  );
  exactKeys(
    d,
    ["title", "lang", "theme", "brand", "slides", "duration", "sources", "design"],
    "Deck",
  );
  check(
    ["ko", "en"].includes(d.lang) && themes.includes(d.theme),
    "Use lang ko/en and a known theme",
  );
  if (d.design !== undefined) {
    const t = d.design;
    check(
      t && typeof t === "object" && !Array.isArray(t),
      "design must contain colors and typeface",
    );
    exactKeys(t, ["paper", "ink", "accent", "typeface"], "design");
    check(
      [t.paper, t.ink, t.accent].every((c) => text(c) && /^#[0-9a-f]{6}$/i.test(c)),
      "design needs paper, ink, accent as #rrggbb",
    );
    check(
      [t.ink, t.accent].every((c) => contrast(t.paper, c) >= 4.5),
      "Choose ink and accent with at least 4.5:1 contrast against paper",
    );
    check(
      !("typeface" in t) || ["sans", "serif"].includes(t.typeface),
      "typeface must be sans or serif",
    );
  }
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
    if ("minutes" in s)
      must(Number.isFinite(s.minutes) && s.minutes > 0, "minutes must be positive");
    if ("layout" in s) {
      if (s.type === "focus")
        must(["left", "center"].includes(s.layout), "focus layout must be left or center");
      else {
        must(["plate", "spread", "inset"].includes(s.layout), "choose plate, spread or inset");
        if (s.layout !== "inset")
          must(s.image || s.svg || s.art === "moon", "provide artwork for a plate or spread");
      }
    }
    if ("image" in s)
      must(
        /^data:image\/(jpeg|png|webp|gif|svg\+xml);base64,[A-Za-z0-9+/=]+$/.test(s.image) &&
          text(s.alt) &&
          !("art" in s),
        "embedded image with alt or art",
      );
    if ("svg" in s) {
      must(
        text(s.alt) &&
          !("image" in s) &&
          !("art" in s) &&
          text(s.svg) &&
          /^<svg[\s>]/i.test(s.svg.trim()) &&
          goodLab(s.svg) &&
          !/<script\b|<foreignObject|\son\w+\s*=/i.test(s.svg),
        "use a self-contained static svg and alt",
      );
    }
    if ("art" in s) must(["moon", "orbit"].includes(s.art), "art must be moon or orbit");
    if (s.type === "cover") must(j < d.slides.length - 1, "cover needs a following slide");
    if (s.type === "metric") {
      must(
        text(s.value) && text(s.caption) && s.value.length <= 18,
        "use a short value (including unit) and explain its basis in caption",
      );
    }
    if (s.type === "compare") {
      must(
        Array.isArray(s.columns) && s.columns.length === 2 && s.columns.every(text),
        "name two alternatives in columns",
      );
      must(
        Array.isArray(s.rows) &&
          s.rows.length >= 2 &&
          s.rows.length <= 4 &&
          s.rows.every((row) => Array.isArray(row) && row.length === 3 && row.every(text)),
        "use 2–4 rows of [criterion, left, right]",
      );
    }
    if (s.type === "timeline") {
      must(
        Array.isArray(s.items) &&
          s.items.length >= 2 &&
          s.items.length <= 4 &&
          s.items.every((row) => Array.isArray(row) && row.length === 3 && row.every(text)),
        "use 2–4 entries [when, heading, detail]",
      );
    }
    if (s.type === "quiz") {
      must(
        Array.isArray(s.options) &&
          s.options.length >= 2 &&
          s.options.length <= 5 &&
          s.options.every(text),
        "2–5 options",
      );
      must(
        new Set(s.options.map((x) => x.normalize().trim().replace(/\s+/g, " ").toLowerCase()))
          .size === s.options.length,
        "duplicate quiz choice",
      );
      must(
        !s.options.some((x) => /^\s*(?:✓|✔|✅|정답\s*[:：]|answer\s*:)/i.test(x)),
        "remove answer marks before reveal",
      );
      must(
        Number.isInteger(s.answer) &&
          s.answer >= 0 &&
          s.answer < s.options.length &&
          text(s.explain),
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
    if (s.type === "scene" || s.type === "lab") {
      must(goodLab(s.html), "use self-contained HTML without external dependencies");
      if (s.type === "scene") {
        must(text(s.fallback), "give the audience a meaningful fallback");
        must(!s.alt || s.svg, "use alt with a fallback svg");
      }
      if (s.checks !== undefined) {
        must(
          Array.isArray(s.checks) && s.checks.length > 0 && s.checks.length <= 64,
          "checks must have 1–64 steps",
        );
        const id = (v) => text(v) && /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(v);
        for (const step of s.checks) {
          must(step && typeof step === "object" && !Array.isArray(step), "invalid check");
          exactKeys(step, ["click", "set", "value", "read", "expect"], where + " check");
          must(id(step.read) && text(step.expect), "checks require read ID and expected text");
          must(
            !("click" in step) || (id(step.click) && !("set" in step)),
            "click must be one element ID",
          );
          must(
            "set" in step === "value" in step &&
              (!("set" in step) || (id(step.set) && typeof step.value === "string")),
            "set needs input ID and string value",
          );
        }
      }
    }
  });
  if (d.duration !== undefined) {
    const total = d.slides.reduce((sum, s) => sum + (s.minutes || 0), 0);
    check(
      d.slides.every((s) => s.minutes) && Math.abs(total - d.duration) < 0.001,
      "Planned " + d.duration + " min. Give each slide minutes, currently " + total + " min total",
    );
  }
}
export function formatDeck(template, source, { publicCopy = false, sharing } = {}) {
  const d = structuredClone(source);
  validate(d);
  for (const slide of d.slides) delete slide.checks;
  if (publicCopy) {
    for (const s of d.slides) delete s.notes;
  } else if (sharing) d.sharing = sharing;
  const title = d.title.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return template
    .replace('lang="ko"', 'lang="' + d.lang + '"')
    .replace("TTOK_DECK", () => JSON.stringify(d).replaceAll("<", "\\u003c"))
    .replace("TTOK_TITLE", () => title);
}
export { check, text, goodLab };

// An extra check for common identifiers, never a substitute for reviewing slides and artwork.
export function checkPublic(d) {
  const copy = structuredClone(d);
  for (const slide of copy.slides) {
    delete slide.notes;
    delete slide.checks;
  }
  const content = JSON.stringify(copy);
  check(
    !/(?:대외비|공개\s*금지|비공개\s*(?:문서|자료)|외부\s*(?:공유|배포)\s*금지|사내\s*(?:전용|한정)|strictly confidential|internal use only|do not (?:publish|distribute))/i.test(
      content,
    ),
    "Private material detected. Keep files offline.",
  );
  check(
    !/(?:\b\d{6}-[1-8]\d{6}\b|\b01[016789][ -]?\d{3,4}[ -]?\d{4}\b|[\w.+-]+@[a-z\d.-]+\.[a-z]{2,}\b|-----BEGIN [\w ]*PRIVATE KEY-----|\b(?:ghp_|github_pat_|sk-)[a-z\d_-]{18,})/i.test(
      content,
    ),
    "Possible personal data or credentials. Review the source and keep files offline.",
  );
}
