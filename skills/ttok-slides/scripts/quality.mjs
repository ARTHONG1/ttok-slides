// Report observable issues. A human or agent still reviews meaning, accuracy, audience fit and aesthetics.
export function review(d, { lesson = false } = {}) {
  const errors = [],
    warnings = [];
  const count = (k) => d.slides.filter((s) => s.type === k).length;
  const titles = new Set(),
    notes = new Set();
  const requireLesson = (ok, m) => {
    if (lesson && !ok) errors.push(m);
  };
  const wordCount = (s) => Array.from(s.replaceAll("**", "")).length;
  requireLesson(d.duration, "Set duration and per-slide minutes for a timed lesson");
  requireLesson(
    d.slides.some((s) => ["lab", "sequence", "quiz", "scene"].includes(s.type)),
    "Include an activity where learners respond",
  );
  requireLesson(
    d.slides.some(
      (s) => ["chart", "lab", "sequence", "scene"].includes(s.type) || s.image || s.svg || s.phases,
    ),
    "Show the concept with a visual or model",
  );
  d.slides.forEach((s, i) => {
    const at = "Slide " + (i + 1) + " · ";
    const warn = (msg) => warnings.push(at + msg);
    const key = s.title.trim().normalize();
    if (titles.has(key)) warn("repeated headline — check progression");
    titles.add(key);
    const note = s.notes?.trim();
    requireLesson(note && note.length >= 12, at + "provide a teacher cue and likely response");
    if (note && notes.has(note)) warn("repeated speaker note");
    if (note) notes.add(note);
    const visible = [
      s.title,
      s.body,
      s.label,
      ...(s.options || []),
      ...(s.items || []).flat(),
      ...(s.rows || []).flat(),
      ...(s.columns || []),
      s.value,
      s.caption,
      s.explain,
      s.fallback,
    ].filter((v) => typeof v === "string");
    if (
      visible.some((x) =>
        /\b(?:TODO|TBD|Lorem ipsum)\b|제목을 입력|내용을 입력|예시 텍스트/i.test(x),
      )
    )
      errors.push(at + "unfinished placeholder");
    if (
      [s.title, s.body, ...(s.items || []).flat()].some(
        (x) => typeof x === "string" && x.split("**").length % 2 === 0,
      )
    )
      errors.push(at + "unpaired emphasis marks");
    if (
      ["scene", "lab"].includes(s.type) &&
      /<(?:button|input|select)\b/i.test(s.html) &&
      !s.checks?.length
    )
      warn(
        "Interactive controls need a rehearsal. Add checks for starting, changed, boundary and reset states.",
      );
    const wide = ["points", "focus", "lab", "timeline", "compare", "scene"].includes(s.type);
    const ko = d.lang === "ko";
    if (
      wordCount(s.title) > (ko ? (wide ? 40 : 28) : wide ? 80 : 53) ||
      s.title.split("\n").length > 3
    )
      warn("check title wrap at projector size");
    if (s.body && wordCount(s.body) > (ko ? 85 : 160))
      warn("move detail to notes or split the slide");
    if (s.type === "quiz") {
      if (s.options.some((o) => wordCount(o) > (ko ? 36 : 68)))
        warn("check long options after revealing the answer");
      if (s.explain.trim() === s.options[s.answer].trim())
        errors.push(at + "explain why the answer is correct");
    }
    if (
      s.type === "lab" &&
      !/(?:<button|<select|<input|<canvas|<details|pointerdown|onclick|addEventListener)/i.test(
        s.html,
      )
    )
      warn("lab has no obvious input. Check the interaction");
    if (s.type !== "scene" && i >= 2 && [i - 2, i - 1].every((j) => d.slides[j].type === s.type))
      warn("three similar layouts in a row");
    if (
      s.type === "chart" &&
      s.unit === "%" &&
      !s.max &&
      Math.max(...s.items.map((v) => v[1])) < 100
    )
      warn("set max to 100 for a part-of-whole percentage scale");
  });
  // These are editing cues. Repetition may be an intentional teaching or performance device.
  const editorial = (pattern, message) => {
    const pages = d.slides.flatMap((slide, i) => (pattern(slide) ? [i + 1] : []));
    if (pages.length >= 3 && pages.length > d.slides.length / 2) {
      warnings.push("Slides " + pages.join(", ") + " · " + message);
    }
  };
  const headline = (s) => s.title.replaceAll("**", "").trim();
  editorial(
    (s) => /\*\*[^*]+\*\*/.test(s.title),
    "Repeated title emphasis. Keep color for a meaningful contrast.",
  );
  editorial(
    (s) => /[?？]$/.test(headline(s)) && s.type !== "quiz",
    "Repeated question titles. Try stating the observation or decision on a few slides.",
  );
  editorial(
    (s) => /^\s*\d{1,3}\s*[/|·—-]/.test(s.label || ""),
    "Repeated numbered labels. Check if the footer already provides the same information.",
  );
  d.slides.forEach((s, i) => {
    if (
      /^(?:(?:이제|우리|그럼|함께|지금부터)\s*)*(?:시작해|알아|살펴|배워)\s*(?:볼까요|봅시다|보아요|봐요)[.?!~ ]*$|^(?:let['’]s (?:dive in|get started)|unlock the power of .+)[.! ]*$/i.test(
        headline(s),
      )
    )
      warnings.push("Slide " + (i + 1) + " · Generic transition. Name the event or next action.");
  });
  if ((count("chart") || count("metric")) && !d.sources?.length)
    warnings.push("Credit data or identify illustrative values");
  if (
    !lesson &&
    !count("scene") &&
    d.slides.length >= 4 &&
    new Set(d.slides.map((s) => s.type)).size < 3
  )
    warnings.push(
      "Review layout variety. Choose a presentation-specific visual instead of repeating an outline.",
    );
  if (
    !lesson &&
    notes.size &&
    notes.size < d.slides.length &&
    d.slides.some((s) => !s.notes?.trim())
  )
    warnings.push("Review gaps in speaker notes");
  return {
    errors,
    warnings,
    slides: d.slides.length,
    minutes: d.duration,
    quizzes: count("quiz"),
    labs: count("lab"),
    scenes: count("scene"),
    plannedChecks: d.slides.reduce((t, s) => t + (s.checks?.length || 0), 0),
    speakerNotes: d.slides.filter((s) => s.notes?.trim()).length,
    ...(lesson ? { teacherNotes: notes.size } : {}),
  };
}
