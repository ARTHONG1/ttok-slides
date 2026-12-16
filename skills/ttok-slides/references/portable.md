# Portable use in a conversation

When persistent installation isn't available, load the guide for this chat. Find the packaged skill at https://github.com/ARTHONG1/ttok-slides/releases/latest/download/ttok-slides.zip or open https://arthong1.github.io/ttok-slides/start.md for Korean instructions. Inspect files before executing. Use the app's approval prompts where required.

## File tools, no Node

1. Read assets/player.html. Create JSON matching references/authoring.md with explicit lang, theme and slides. Replace a lab's file property with html containing the complete reviewed document. Inline local images as data URIs. Use only allowed fields. Strip private data from all fields before sharing.
2. Start from the unmodified template twice. Set the html lang attribute, replace TTOK_DECK with compact JSON (replace every literal < in the serialized JSON with the six characters \u003c) and then TTOK_TITLE with the HTML-escaped title. For student.html remove all slide notes before serialization. Do not merge arbitrary code into the outer page.
3. If template access fails, use the platform's own interactive artifact tool to create self-contained HTML with local CSS, SVG and JavaScript. Follow the same design and rehearsal rules. Prefer a working download to an untested block of code. Use the chat's normal file attachments.
4. For a user-approved public link, use an available here.now publisher configured for anonymous 24-hour sites. Publish a single reviewed student copy named index.html from an otherwise empty folder. Verify the returned page and expiration and generate a QR for that exact public address with a local QR tool. Otherwise deliver offline HTML and state which sharing feature is unavailable. Never send files to a substitute hosting or QR service without consent. Do not describe a workspace preview as an anonymous link.
