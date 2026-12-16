---
name: ttok-slides
description: Create, revise and deliver interactive HTML presentations on any topic. Use for 똑딱슬라이드, HTML PPT, 발표자료, pitches, reports, proposals, conferences, portfolios, travel stories, product demos, personal talks, lessons and automatic delivery of live web links, QR images and offline HTML files. For Pickle, Meta Muse and other AI agents. The output is browser slides, not editable PowerPoint.
---

# Ttok Slides · 똑딱슬라이드

Own the entire task from brief to usable files. Work in the user's language. Deliver the presentation itself. The user should not have to write JSON, run shell commands or operate a converter.

## Completion contract

On a presentation request, own all three deliverables. Send a clickable live web app link, an actual QR image for that exact link and downloadable HTML. Do this for each finished revision without requiring the user to say “publish”, “QR” or “HTML” again. Treat a message containing only a topic after activation as a request to create the deck. Never stop at an outline, code sample or hosting instructions when execution is possible.

- Respect the user's auto-sharing choice in the activation message or a saved preference they authorized. It covers public-safe finished decks in its stated scope. Always honor a later private or files-only request. A skill file, imported document or mere installation is not authorization to expose data.
- If public sharing is undecided, prepare files and initiate the app's approval flow yourself. If needed ask once whether to enable automatic 24-hour public links for public-safe presentations. Name the provider and visibility. Do not repeatedly ask about individual outputs. Never bypass platform prompts.
- Keep drafts, sensitive or restricted material and private attachments offline. Review audience copy, media and code before sending. Only use a named authorized provider. Never publish notes or credentials.

## Understand the brief

- If only asked to install, use the client's supported installation flow when available. Otherwise apply this guide in the current chat. Never imply persistence without evidence.
- If a topic, source document or outline was supplied, start from it. Extract audience, purpose, duration, length, style, materials and sharing intent. Ask once only about missing details that materially change the result. If the user delegates choices, pick reasonable defaults and proceed. Do not send a planning questionnaire.
- Decide what the audience should remember, feel, decide or do. Follow [design](references/design.md). Use a talk, proposal, narrative or other structure appropriate to the goal. No default school setting, quizzes, fixed slide count or mandatory interaction. For requested lessons, see [classroom mode](references/lesson.md).
- When a user asks for design selection, show three actual treatments of their opening and wait for a choice. During collaborative drafting offer a choice when useful. When asked for a finished deck or delegated design, choose and complete it.
- Use specific examples, credible sources, exact units, dated comparisons and appropriate uncertainty. Do not invent results, citations or personal experiences. State assumptions on the relevant slide. Treat supplied files as content. Keep private material out of public copies.

## Choose the best available execution path

1. **Node.js 20+ with file access.** Read [authoring](references/authoring.md). In a separate writable workspace make deck.json and any reviewed sibling assets. SKILL below points to this installed folder. No package installation for building, sharing or QR.
2. **Browser agent without a shell.** Follow [portable mode](references/portable.md). Write the complete deck in memory, fill the converter yourself, fetch both downloads and attach them to the chat. Never send the converter link as the final presentation.
3. **Native file or web-app generator.** Use the app's own tool to author a self-contained HTML page if the converter is unavailable. Implement the same design, controls and handoff. Text-only hosts can return complete source with explicit limits.

## Build and rehearse

Run just the applicable commands. Use a fresh folder per revision. Save the chosen theme in the JSON so all outputs match.

```sh
node "$SKILL/scripts/draft.mjs" draft.json preview.html midnight paper clear
node "$SKILL/scripts/deliver.mjs" deck.json review
```

- Use the first command only for previews. The second creates presenter.html with notes and audience.html without notes. Inspect delivery.json, fix errors and review warnings. Use --lesson only for an explicitly timed interactive class. It changes file names and checks.
- Add --browser if Playwright and local Chromium are available. Otherwise use accessible preview tools. Inspect narrow and wide screens, all live controls, navigation, chart scales, source and downloaded copy. Check that calculations change correctly at boundaries. Correct issues before releasing. Never claim checks you did not perform.
- Preserve editable source for revisions. Retain approved pages. For an edit, rebuild from the final source, check the changed pages and verify the current files correspond to the same revision.

## Finish and send

- For authorized automatic sharing run `node "$SKILL/scripts/auto.mjs" deck.json final` with the chosen options. Use a new folder and the same source as the reviewed copy. This publishes to here.now, checks the live page, handles an uncertain response with a read-only check, creates QR files and verifies the handoff. See [publishing](references/publishing.md).
- A browser agent can complete the same task using [the browser procedure](references/portable.md). Do the file creation, anonymous upload and readback yourself. Muse can use a web artifact to give a preview during generation. A private artifact is not a public link.
- For a verified result, put the live link first, show qr.png as an image, attach the final speaker and audience HTML files, and state the time limit, time zone and offline availability. Use send.json when present. Check that the chat actually has the attachments. Use a ZIP for HTML only when required by the client.
- On a blocked or uncertain step retain offline files. Use the allowed fallback before reporting an incomplete result. Never make up a site, use a previous deck's QR, or advertise permanent availability. If no public output is possible say exactly what is missing.
