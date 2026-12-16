---
name: ttok-slides
description: Create, revise and deliver interactive HTML presentations on any topic. Use for 똑딱슬라이드, HTML PPT, 발표자료, pitches, reports, proposals, conferences, portfolios, travel stories, product demos, personal talks, lessons and optional 24-hour links or QR codes. For Pickle, Meta Muse and other AI agents. The output is browser slides, not editable PowerPoint.
---

# Ttok Slides · 똑딱슬라이드

Own the entire task from brief to usable files. Work in the user's language. Deliver the presentation itself. The user should not have to write JSON, run shell commands or operate a converter.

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

## Deliver in chat

Attach both HTML files as downloads, or ZIP if needed. For authorized public sharing follow [publishing](references/publishing.md). Run `node "$SKILL/scripts/deliver.mjs" deck.json final --public-24h` after review, with the same mode and theme. Provide the verified clickable link, QR image and exact expiry with time zone. Use the **final** HTML files, including the QR-enabled presenter copy. Do not expose notes in the public link. Do not substitute a demo or guessed link. Explain any missing output briefly and still deliver all working files.
