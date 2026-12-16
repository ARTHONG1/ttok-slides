# Pickle, Muse and other conversational agents

Apply [the Korean guide](https://arthong1.github.io/ttok-slides/start.md) in this conversation if installation is unavailable. If the host supports installation, use the [package](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/ttok-slides.zip). Confirm capabilities by actually checking available tools. Handle file creation yourself.

## Browser and download tools

1. Write the entire presentation following [authoring](authoring.md). Use inline svg plus alt for custom illustrations and html for self-contained demonstrations. Local file paths cannot be read by the converter. Do not paste any unreviewed executable content.
2. Open [the converter](https://arthong1.github.io/ttok-slides/make.html) or the downloaded make.html. Fill the textarea #source with the JSON string. Click #create. Read #result and fix errors in the source. The conversion runs in the page.
3. Use #next and #previous to check slides. Save the downloads from #speaker and #audience. Open the actual downloads and check navigation and notes. For design choices, generate short samples with the same message before producing full copies. Retain the chosen source for edits.
4. Attach presenter.html and audience.html using the host file tools. Never give a converter address or a temporary blob URL as the presentation.

## File or web-app tools only

Use the app's file generator to create full standalone HTML with embedded CSS, inline SVG and JS. Implement keyboard and touch navigation, overview, full screen and speaker notes. Build a separate audience copy with the note data removed. Follow the same design and review process. If only text is supported, provide complete source and explain the limit.

## Public sharing

The converter generates files locally. When an authorized publication tool is available, follow [publishing](publishing.md). Publish only the reviewed audience copy. Check the anonymous URL, expiry and QR target before reporting success. If uploading is unavailable, deliver the files, state the limitation and omit the QR. Never substitute an app preview, a sample link or a different host without consent.
