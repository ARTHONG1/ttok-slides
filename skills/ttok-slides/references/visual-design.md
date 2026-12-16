# Art direction and previews

Find one visual decision specific to this subject. A ticket number can hold the central question in a staffing proposal. A row of arrival times can become the central graphic of an explanation. A window shadow can carry the final line of a story. Decide what viewers should see from across the room first. Let scale, hierarchy, spacing, typography and color reinforce that decision.

Use the user's images when supplied and approved. Otherwise start with local code and platform fonts. Let illustrations be as specific as the content. Use a common visual language within the deck while varying the composition when the reasoning changes. Avoid repeated boxes, generic badges, labels describing the design process and decoration that competes with the evidence. Test Korean line breaks at projection and phone widths.

## Before drawing

Work out the detail the audience should remember with their eyes closed. Write one private sentence that connects it to a choice about scale, framing or type. If the detail is irrelevant to the subject, go back to the source. Reuse the method, never a sample's visual identity by default.

| Material in the brief | One design decision the agent could make | What to check |
|---|---|---|
| A customer places order 12 at 08:11 | Open on the stamped slip. Track that same order as staff count changes. | Is 012 still legible on a phone? Does waiting end when work begins? |
| A sound diary | Reserve the quiet half of the street for the title. Let the other half hold the departing bus. | Can the audience locate each sound without playing audio? |
| A process fails on step four | Put one real failed input and its output side by side, with a short annotation at the point of failure. | Can the reader identify what changed? Redact sensitive values. |
| A team has to decide between two dates | Typeset the dates at reading distance. Align the one constraint that changes the decision under each. | Is a deadline or cost missing from the brief? Leave it unknown. |

A title in plain type may be enough. A dense comparison may need a table. A playful talk may need intentional excess. A brand guide or approved reference takes priority. Choose a type style, spacing and narrow palette appropriate to this talk, then carry them into the controls, chart and lab. Use the code samples as implementation references. For a new subject, design its own drawing, evidence or interaction.

## Edit the actual output

1. Read only the headlines in order. Replace empty prompts with the particular observation, quote or choice the speaker would actually say. Keep a question when the audience really gets a turn. For example, “준비 시간이 30분이면 절감은 0시간” works after a calculation. It would spoil a prediction before it.
2. Hide the chrome. Remove badges, logos, decorative orbits, repeated numbers and generic English captions that merely fill space. Drop automatic highlight words, glowing gradients, repeated three-card grids and entrance effects unless they carry meaning. A label such as “08:11” can be essential evidence. A presentation does not usually need a start button.
3. Inspect the full sequence as thumbnails. Check whether every page seems to be the same page with new nouns. Change the framing where the content changes, keeping stable scales for comparisons. Find the busiest page, take away its weakest element and keep the clearer version.
4. Enlarge the opening, the busiest visual and the ending on phone and projector. Check Korean word breaks, stray single syllables, line lengths, small labels and contrast over the actual image. Put the artwork below the text on narrow screens. Use an inset when a crop would lose evidence. Rebuild after an edit and look again.

## When a choice is requested

Use the same key claim and real wording in three short proposals. Change composition and how the same evidence is encountered. A full-bleed illustration, working comparison and typographic opening can all express the same question. Use meaningful differences, not switches of theme alone. Keep previews private and omit notes. If a new composition takes the whole page, use a scene. Run from a writable workspace:

```sh
node "$SKILL/scripts/draft.mjs" A.json preview.html B.json C.json
```

The script builds three independent decks and flags identical structural signatures. Still inspect each one. In browser-only mode create a private three-page sample, one alternative per page, and show real images or an offline file. Never publish a preview as a finished deck. Wait only when the user asked to choose. Carry the selected visual system into the complete presentation and verify the result against the approved sample.

For a user asking only to vary the palette of the same layout, the older three-theme command remains available.
