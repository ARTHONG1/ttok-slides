// Report observable issues. A human or agent still reviews meaning, accuracy, teaching value and aesthetics.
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
    d.slides.some((s) => ["lab", "sequence", "quiz"].includes(s.type)),
    "Include an activity where learners respond",
  );
  requireLesson(
    d.slides.some((s) => ["chart", "lab", "sequence"].includes(s.type) || s.image || s.phases),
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
    if (note && notes.has(note)) warn("repeated teacher note");
    if (note) notes.add(note);
    const visible = [
      s.title,
      s.body,
      s.label,
      ...(s.options || []),
      ...(s.items || []).flat(),
      s.explain,
    ].filter((v) => typeof v === "string");
    if (
      visible.some((x) => /\b(?:TODO|TBD|Lorem ipsum)\b|제목을 입력|내용을 입력|예시 텍스트/i.test(x))
    )
      errors.push(at + "unfinished placeholder");
    if (
      [s.title, s.body, ...(s.items || []).flat()].some(
        (x) => typeof x === "string" && x.split("**").length % 2 === 0,
      )
    )
      errors.push(at + "unpaired emphasis marks");
    const wide = ["points", "focus", "lab"].includes(s.type);
    const ko = d.lang === "ko";
    if (wordCount(s.title) > (ko ? (wide ? 40 : 28) : wide ? 80 : 53) || s.title.split("\n").length > 3)
      warn("check title wrap at projector size");
    if (s.body && wordCount(s.body) > (ko ? 85 : 160)) warn("move detail to notes or split the slide");
    if (s.type === "quiz") {
      if (s.options.some((o) => wordCount(o) > (ko ? 36 : 68)))
        warn("check long options after revealing the answer");
      if (s.explain.trim() === s.options[s.answer].trim())
        errors.push(at + "explain why the answer is correct");
    }
    if (
      s.type === "lab" &&
      !/(?:<button|<select|<input|<canvas|<details|pointerdown|onclick|addEventListener)/i.test(s.html)
    )
      warn("lab has no obvious input; check learner interaction");
    if (i >= 2 && [i - 2, i - 1].every((j) => d.slides[j].type === s.type))
      warn("three similar layouts in a row");
    if (s.type === "chart" && s.unit === "%" && !s.max && Math.max(...s.items.map((v) => v[1])) < 100)
      warn("set max to 100 for a part-of-whole percentage scale");
  });
  if (count("chart") && !d.sources?.length)
    warnings.push("Credit chart data or identify illustrative model values");
  return {
    errors,
    warnings,
    slides: d.slides.length,
    minutes: d.duration,
    quizzes: count("quiz"),
    labs: count("lab"),
    teacherNotes: notes.size,
  };
}
