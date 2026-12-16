# Optional public sharing

Only publish if the user has authorized a public link for this deck. An explicit request for public 24-hour hosting suffices. Follow app approval prompts. Show the deck offline first if permission is unclear. Review all visible text, images, extra JSON fields and code. Omit student identifiers, secrets, private data and unlicensed content. Public means anyone with the link can read and copy it.

Use the same final source and theme as the offline copy. Run once from the output folder:

```sh
node "$SKILL/scripts/publish.mjs" deck.json --public-24h share.svg
```

This sends a single rebuilt index.html with slide notes removed to here.now using anonymous hosting, with no access keys. It never uploads the directory. The QR file is generated locally after a read-back check. The script uses the JSON theme, so write the chosen theme there before publishing. It cannot redact other fields.

Report a verified link only if verified is true. Include the returned expiry in local time if present. Explain that the public URL lasts up to 24 hours from creation and downloads survive expiry. Attach the original offline HTML separately. When publishing fails or external requests are blocked, preserve the file. An unverified URL may already be live. Check it before retrying to avoid duplicates. Never substitute a permanent host without consent. Official limits and API: https://here.now/docs
