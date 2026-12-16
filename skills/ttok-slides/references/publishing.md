# One presentation, one verified handoff

Publish only when the user authorizes a public link for the specific presentation. Use the app's approval prompts. Check visible text, media, attribution, metadata, comments and embedded code. Strip private names, private data, tokens and unlicensed material. An anonymous link can be copied by anyone. The audience version omits speaker notes, but quiz answers are inspectable.

Run once from the reviewed source folder. SKILL points to the installed skill directory. For a general presentation run the following command.

```sh
node "$SKILL/scripts/deliver.mjs" deck.json final --public-24h
```

If --theme was used during review, use the same option here, or save the theme in deck.json. Only for a timed interactive class, add --lesson and substitute teacher.html and student.html for presenter.html and audience.html below. Add --browser when Playwright and Chrome are available. Node 20+ needs no npm packages for offline build, publishing or QR generation. The optional browser audit runs before upload. It does not test the live URL or interpret your content.

## What to hand over

- Read final/delivery.json. Only send a public link when mode is public, verified is true and expiresAt is still in the future. The script compares the served deck data, CSS and player with the audience version. It uses anonymous hosting and sends only the audience HTML as index.html.
- Give the live URL, attach qr.png for the phone, presenter.html for the presenter and audience.html for attendees. Provide qr.svg for print and link.txt for copy/paste when useful. The final presenter file includes a QR button that displays the same address. Do not send the whole folder to attendees.
- Provide actual files through the app. If an app cannot attach HTML, use a downloadable ZIP with clearly named files. If the app limits attachments, prioritize the live link in text, the QR image and the presenter file. Never assume a local filesystem path is user-accessible.
- Confirm the URL from link.txt matches the displayed QR target. Decode the PNG using an available offline decoder when possible. Check the first slide, one interaction and note removal in a fresh browser. Do not claim to have scanned or opened anything that you did not check.
- Show the expiry with date and time zone, explain the maximum 24 hours from publication and the non-expiring offline file. Do not round up remaining time. A live link cannot replace a downloaded copy. Do not share editing credentials, claim URLs or upload tokens.

## If something fails

The script writes offline copies first. An error means no verified handoff. If final/.pending.json exists, keep it private. With the exact same inputs and directory, replace --public-24h with --recheck. This makes only read requests and will not create another site. If unresolved, send the offline copies and explain that the public version may exist but is unconfirmed. Never reuse an old QR for a changed deck. A new publication requires a fresh folder and authorization. Do not retry indefinitely.

Official service and limits: https://here.now/docs
