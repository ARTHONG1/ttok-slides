# Pickle, Muse and other conversational agents

Apply [the Korean guide](https://arthong1.github.io/ttok-slides/start.md) in this conversation if installation is unavailable. If the host supports installation, use the [package](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/ttok-slides.zip). Confirm capabilities by actually checking available tools. Handle file creation yourself.

## Browser and download tools

1. Write the entire presentation following [authoring](authoring.md). Use inline svg plus alt for custom illustrations and html for self-contained demonstrations. A full custom scene needs a plain text fallback. Include source checks for model outputs. Local file paths cannot be read by the converter. Do not paste any unreviewed executable content.
2. Open [the converter](https://arthong1.github.io/ttok-slides/make.html#auto) or the downloaded make.html. Fill the textarea #source with the JSON string. Click #create. Wait for scene rehearsal at both sizes. A failure or a changed input invalidates the downloads. Read #result and fix errors in the source. The conversion runs in the page.
3. Use #next and #previous to check slides. Save the downloads from #speaker and #audience. Open the actual downloads and check navigation and notes. For requested design choices, create one private preview with three independently composed versions of the same scene. Keep only the selected direction when producing final copies. Retain the chosen source for edits.
4. For automatic sharing continue to the publishing procedure below before attaching the final presenter.html and audience.html. For offline mode, attach both files now. Never give a converter address or a temporary blob URL as the presentation.

## File or web-app tools only

Use the app's file generator to create full standalone HTML with embedded CSS, inline SVG and JS. Implement keyboard and touch navigation, overview, full screen and speaker notes. Build a separate audience copy with the note data removed. Follow the same design and review process. If only text is supported, provide complete source and explain the limit.

## Automatic publishing with only a browser

Use this when HTMLkin was authorized and the final deck is suitable for public indexing. The calculator, publication and verification steps are the agent's work. The user should only need to give a topic and any mandatory app approval.

1. In the converter, click “게시용 index.html 저장” (#upload). Only this file is meant for upload. Keep the tab open.
2. Open [HTMLkin](https://htmlkin.io/en) in a new signed-out browser tab. Use Choose a file to upload that index.html. If only clipboard tools are available use “게시용 HTML 복사” in the converter and Paste HTML at the host. Do not sign up or claim a site. Check that Published, a unique HTTPS URL and the anonymous 24-hour countdown appear. Do not reuse a sample link.
3. Open that public URL in a fresh tab with #check at the end. Read the full confirmation value from the visible input. Close the dialog and check the opening, navigation, one interaction where present and the absence of speaker notes. Never ask the user to copy the value.
4. Return to the converter, paste the value into #proof, click #verify. The converter checks the URL and the note-free presentation against the current draft. A mismatch or expiry prevents issuance. If the tab closed, regenerate from exactly the same JSON and verify again. Do not upload twice.
5. Return the clean #publicURL without a fragment, attach #png as qr.png and both final HTML downloads (#speaker, #audience). The presenter file now includes a QR button. Report the host's countdown and the conservative use-by time in #limit. Downloaded HTML remains usable. Do not call this estimate the exact server deletion time.

If the browser cannot upload or get the verified files, follow the failure guidance in SKILL.md. Never direct a user to a converter or to login-only content as their live presentation. The anonymous host may index published pages and show them in its examples. See [terms](https://htmlkin.io/en/terms).
