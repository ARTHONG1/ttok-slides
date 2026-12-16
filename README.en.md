# Ttok Slides · 똑딱슬라이드

Give Pickle, Meta Muse or another AI agent a topic. The skill guides the agent through writing, coding, checking and delivering a presentation you can open in a browser. Use it for a proposal, launch, personal story, conference, research update, lesson or any other occasion.

[**Prompt builder (Korean)**](https://arthong1.github.io/ttok-slides/) · [Download the skill](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/ttok-slides.zip) · [한국어](README.md) · [MIT](LICENSE)

| [A shorter Friday meeting](https://arthong1.github.io/ttok-slides/meeting.html) | [Remembering a city by sound](https://arthong1.github.io/ttok-slides/city.html) |
|---|---|
| [![A five-minute proposal](docs/meeting.jpg)](https://arthong1.github.io/ttok-slides/meeting.html#4) | [![A short story about a city](docs/city.jpg)](https://arthong1.github.io/ttok-slides/city.html#3) |
| Six slides. [Change preparation time](https://arthong1.github.io/ttok-slides/meeting.html#4) and see how much time the team saves. | Five slides. [Play three synthesized sounds](https://arthong1.github.io/ttok-slides/city.html#3) and picture the places they suggest. |

## One café, three talks

Version 3 plans the story around the audience before selecting a layout. Try a [staffing decision](https://arthong1.github.io/ttok-slides/cafe.html#2), a [live experiment with arrival patterns](https://arthong1.github.io/ttok-slides/rush.html) or [fiction with original SVG artwork](https://arthong1.github.io/ttok-slides/writing.html). You can also [compare three compositions of the same idea](https://arthong1.github.io/ttok-slides/styles.html).

Version 3.1 adds [subject-specific art direction](skills/ttok-slides/references/visual-design.md), custom palettes, typography and full-bleed layouts. The editor flags patterns such as repeated question headlines. The [local overview](skills/ttok-slides/references/quality.md) puts the entire sequence in view at desktop and phone sizes.

## Start with one message

Copy the text below to your agent. Change the topic and attach any material you want to include. The example enables automatic public sharing for this conversation. Replace that permission with “Keep this offline” for private presentations.

```text
Use the ttok-slides skill. Install it if supported, or follow the guide in this chat.
https://github.com/ARTHONG1/ttok-slides
https://raw.githubusercontent.com/ARTHONG1/ttok-slides/main/skills/ttok-slides/SKILL.md

I'm giving a five-minute talk at my book club on writing in the margins.
Show the same passage highlighted once and annotated with a question once.
For public-safe work in this conversation, I authorize anonymous publication of
the audience copy on here.now or HTMLkin for up to 24 hours. Always send the
verified link, QR image, expiry, presenter HTML with notes and audience HTML.
Keep private or sensitive materials offline.
```

- To pick a design yourself, ask for three previews with your own opening slide.
- To work from a report, attach it and name the decision or question that matters most. Ask the agent to cite data and flag gaps.
- To revise, say which pages should stay unchanged. Ask for the source if you want to edit later.

If your chat cannot read links, attach the [skill ZIP](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/ttok-slides.zip) or [short Korean guide](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/start.md). Registration, file generation and uploads depend on the host. A chat-only guide may need to be supplied again in a new conversation.

## Present or share

Open presenter.html for your notes. Give audience.html to attendees. Both work offline as individual files. The slides use HTML, CSS and JavaScript. Editable PowerPoint export requires separate conversion.

Use arrow keys or swipe to navigate, F for fullscreen, N for notes, O for overview and theme, Home and End for the first and last slide.

With automatic sharing enabled, just give the next topic. The agent handles publication, checks the address and sends a clickable link with a matching QR image and the two final files. The host app may require a sharing approval.

One note-free file goes to [here.now](https://here.now/docs) or, in a browser-only environment, [HTMLkin](https://htmlkin.io/en). **Anyone can view it for up to 24 hours.** HTMLkin may [list published sites in public examples and search](https://htmlkin.io/en/terms). Keep the files for later. Remove confidential or unlicensed material. Embedded code and quiz answers can be inspected.

## More examples

- [AI agents and vibe coding](https://arthong1.github.io/ai-agent-vibecoding/) is the original 40-slide workshop created by the author that inspired this project. [Try the whale demo](https://arthong1.github.io/ai-agent-vibecoding/#30).
- [Moon phases](https://arthong1.github.io/ttok-slides/moon.html#5) and [comparing fractions](https://arthong1.github.io/ttok-slides/fractions.html#3) are interactive lessons created with the skill.

## Design credits

The workflow combines preview techniques from [Frontend Slides](https://github.com/zarazhangrui/frontend-slides), subject-specific direction from [Anthropic Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md), diagram selection from [Visual Explainer](https://github.com/nicobailon/visual-explainer), live controls from [Anthropic Playground](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/playground/skills/playground/SKILL.md) and visual review from [Impeccable](https://github.com/pbakaus/impeccable). These ideas were implemented independently. No third-party skill installation is necessary. See [pinned sources and implementation notes](skills/ttok-slides/CREDITS.md).

## Agent setup

Install with a compatible [Agent Skills](https://agentskills.io/) client or load the [skill folder](skills/ttok-slides).

```sh
npx skills add ARTHONG1/ttok-slides --skill ttok-slides
```

Agents with browser and download tools can use the [local converter](https://arthong1.github.io/ttok-slides/make.html) to generate files in the browser. When authorized, the agent publishes in a separate browser tab, opens the public URL and uses the confirmation value to generate the final downloads.

Node.js 20+ can build, publish and generate QR codes without additional packages.

```sh
git clone https://github.com/ARTHONG1/ttok-slides.git
cd ttok-slides/skills/ttok-slides
node scripts/draft.mjs assets/examples/opening-1.json preview.html assets/examples/opening-2.json assets/examples/opening-3.json
node scripts/deliver.mjs assets/examples/meeting.json pack
```

Review pack/delivery.json. For authorized automatic publishing run `node scripts/auto.mjs assets/examples/meeting.json final`. Check final/send.json for the verified message and attachments. The verified pack includes link.txt, qr.png and qr.svg. For development, run `npm test` at the repo root. Browser tests require `npm ci`, Chrome and `npm run test:browser`.

**Version 3** adds a full-stage scene with a static summary. Include source-only checks for interactive outcomes. The converter runs them automatically. With Node, use --browser and local Playwright with Chromium. See [model checks](skills/ttok-slides/references/simulation.md).

**Version 2** defaults to presenter.html and audience.html. Use `--lesson` for a timed interactive class with extra checks and the previous teacher.html and student.html filenames.

[Design](skills/ttok-slides/references/design.md) · [Authoring](skills/ttok-slides/references/authoring.md) · [Portable use](skills/ttok-slides/references/portable.md) · [Publishing](skills/ttok-slides/references/publishing.md) · [Issues](https://github.com/ARTHONG1/ttok-slides/issues)

[MIT](LICENSE) for code and included decks. The [QR library](skills/ttok-slides/scripts/vendor/LICENSE) retains its MIT notice. The original linked workshop and its preview belong to their respective rights holders.
