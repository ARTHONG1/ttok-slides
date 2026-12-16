# Ttok Slides

Turn a lesson idea into an interactive HTML presentation. Designed for teachers using Pickle and Meta Muse, with a portable [Agent Skill](skills/ttok-slides/SKILL.md) for other assistants.

[한국어](README.md) · [Open the moon lab](https://arthong1.github.io/ttok-slides/moon.html#5) · [Download the skill](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/ttok-slides.zip)

[![The moon lesson, drawn in code](docs/moon.jpg)](https://arthong1.github.io/ttok-slides/moon.html)

## Paste this in your assistant

```text
Install Ttok Slides from https://github.com/ARTHONG1/ttok-slides
If installation is unavailable, read the SKILL.md in skills/ttok-slides and use it in this chat.
Build a 20-minute science presentation in English for ages 10–12.
Let students move the Moon along its orbit, predict its appearance and reveal the answer.
Show three cover designs first. Give me one offline HTML file and the editable source.
```

You can also attach the [mobile starter](docs/start.md). Choose a theme, then ask for changes by slide number. In the player, use arrow keys or swipe, **F** for fullscreen, **O** for overview and themes, **N** for notes. Output is a standalone webpage, not a .pptx file.

The [author's 40-slide workshop](https://arthong1.github.io/ai-agent-vibecoding/#30) inspired the project. The [nine-slide lunar lesson](docs/moon.html) is built with this skill. Its code-drawn model simplifies angles, scale and orbital speed. [NASA background](https://science.nasa.gov/moon/top-moon-questions/).

## Use an Agent Skills client

```sh
npx skills add ARTHONG1/ttok-slides --skill ttok-slides
```

Or clone this repository. From its root, with Node.js 20+ and no package install:

```sh
node --test tests/*.test.mjs
cd skills/ttok-slides
node scripts/draft.mjs assets/examples/moon.json preview.html
node scripts/deliver.mjs assets/examples/moon.json classroom --lesson --theme=paper
```

Open **teacher.html** for speaker cues and timing, or **student.html** to keep notes off the projector. Add `--public-24h` with a new output folder for authorized sharing. A verified delivery includes a QR button in the teacher file, PNG and SVG codes, the URL and the expiry time. Review delivery.json for warnings. Optional browser checks run with `--browser` when Playwright and Chromium are available.

Try the [fraction lab](https://arthong1.github.io/ttok-slides/fractions.html#3). Predict whether two thirds is greater than three fifths, then divide both bars into fifteenths. [Teaching design](skills/ttok-slides/references/design.md) · [Authoring guide](skills/ttok-slides/references/authoring.md) · [Publishing guide](skills/ttok-slides/references/publishing.md)

Optional anonymous publishing on [here.now](https://here.now/docs) requires command execution and outbound uploads. A public link lasts up to 24 hours. Save the offline file. Notes are stripped from this public copy, but answers and other embedded content remain accessible. Never publish student information. Available tools vary by assistant.

[MIT](LICENSE) · [QR dependency license](skills/ttok-slides/scripts/vendor/LICENSE). The original workshop and its preview retain their respective rights.
