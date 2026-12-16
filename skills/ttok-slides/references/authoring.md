# Deck data and visuals

Place the UTF-8 JSON and reviewed sibling media files in a new writable folder. The player is offline. Only the automation tools need Node.js 20+. The deck uses built-in platform fonts. Content may be in any language, with ko or en for controls.

## A small proposal

```json
{
  "title":"Where should we hold the exhibition?", "lang":"en", "theme":"paper",
  "slides":[
    {"type":"cover","title":"The first exhibition","body":"An independent bookshop or an online gallery","notes":"Start by asking what people should notice about the work."},
    {"type":"compare","title":"Reach or texture?","columns":["Bookshop","Online"],"rows":[["Experience","See brush marks","Visit from anywhere"],["Preparation","Space and lighting","Photos and permissions"]],"notes":"The artists want visitors to see the layers of paint up close."},
    {"type":"focus","title":"Start at the bookshop","body":"Can we arrange a site visit this week?","notes":"Ask for a volunteer to contact the owner and check lighting."}
  ]
}
```

For longer examples, see the [meeting proposal](../assets/examples/meeting.json) and its [time calculator](../assets/examples/meeting-lab.html), or the [city story](../assets/examples/city.json) with a [sound demonstration](../assets/examples/sound-lab.html).

## Supported fields

The builder rejects unknown keys to catch spelling mistakes and unintended metadata. Required root fields are title and slides. Optional brand appears in the contents dialog. Set lang, theme, duration in minutes and sources (a list of plain-text citations). With duration, every slide must have positive minutes and the sum must match duration. Use --lesson for a timed class with notes, a visual and an activity.

The optional root field design provides colors and title typography for the whole presentation. A complete example is `"design":{"paper":"#faf3e5","ink":"#2d2119","accent":"#a23418","typeface":"serif"}`. Use six-digit hex colors. Ink and accent must each have at least 4.5:1 contrast with the paper. The optional typeface is sans or serif, using local fonts. Match custom scene and lab CSS to the palette. Overrides via --theme or the player's palette replace design for built-in layouts. Select Original before saving to retain the custom design. The theme selector cannot recolor artwork or code inside a custom frame.

For cover and visual, layout defaults to inset. Choose plate for a cropped right-hand artwork panel, or spread for an image extending across the page. Use a static image, inline svg or the procedural moon. In a spread place the subject on the right and keep the left quiet. Mobile layouts reflow the image under the text. Use inset for an uncropped diagram. Check actual crops and text contrast over imagery separately. Compare [a plate](../assets/examples/cafe.json) and [a spread](../assets/examples/city.json).

All slides take type, title and optionally label, body, notes, minutes. In title and body, optionally pair **two stars** around meaningful emphasis and use JSON newline escapes for intentional line breaks. Text fields are not HTML. Use one of the following types.

| type | fields and behavior |
|---|---|
| cover / visual | Optionally use image for a sibling filename or svg for inline static markup. Either requires descriptive alt. Alternatively use art set to moon (procedural sphere) or orbit (abstract lines). Prefer custom imagery for a new topic. Only cover accepts action. Omit it to hide the start button. With no artwork, the slide uses type alone. Follow a cover with another slide. |
| focus | One line or takeaway, optional body. Set layout to left for a left-aligned statement or center for the default. |
| points | items holds 2 or 3 [heading, text] pairs. Optional phases draws one lunar disc per pair using angles in degrees since new moon. |
| sequence | items holds 2 to 5 [short step, explanation] pairs. Press a step to reveal its explanation. Avoid showing an answer in the step name. |
| chart | items holds 2 to 6 [label, nonnegative number] pairs. unit is a suffix. Set max for a fixed upper bound, e.g. 100 for percentages of a whole. Default scale is the largest data value. Include the common unit and source. |
| metric | value is text of up to 18 characters including unit. caption explains its meaning and basis. |
| compare | columns contains two short alternative names. rows contains 2 to 4 [criterion, left, right] string triples. |
| timeline | items holds 2 to 4 [when, heading, detail] string triples in chronological order. |
| quiz | options is an array of 2 to 5 distinct strings. answer is the zero-based index. explain is the reason. No correctness marks in options. Manual reveal and reset. |
| lab | A framed demonstration below the main heading. Supply file or html. Optional source-only checks. |
| scene | A full custom composition inside the shared player. Supply file or html, a required plain text fallback and optional static svg plus alt for the summary. Supply checks for interactive results. |

Inline SVG should start with <svg and include xmlns="http://www.w3.org/2000/svg". Keep scripts and event handlers out of static illustrations. Images may be PNG, JPEG, GIF, WebP or static SVG with a viewBox and no remote references. Attach only reviewed content. Compress photos. A custom diagram works well as an SVG with one short heading in the player, two visually comparable objects, and directly labeled quantities. Use legible labels at 330 px width. For interactive diagrams use lab.

## Whole-page scenes

Compose freely within the stage above the player's bottom toolbar. Use a local sibling .html file in Node or an inline html string in either path. Supply exactly one. The player title is available to assistive technology and the overview. Draw any visible heading, explanation, credits and controls inside the scene. The common body and label are not painted in this mode. Fit approximately 1280×668 and 390×790. Use the iframe's actual dimensions and reflow for smaller devices. Include inline CSS and scripts. Keep external references, navigation, storage and parent access out of the scene. The frame is destroyed on navigation and restarts on re-entry. Use a concise factual fallback when no script runs in the frame.

```json
{
  "type":"scene",
  "title":"The twelfth order",
  "html":"<style>body{margin:0;display:grid;place-content:center;min-height:100dvh;background:#122952;color:white;font:5vmin system-ui}strong{font-size:17vmin}</style><strong>08:11</strong><p>Order 12 arrives.</p>",
  "fallback":"With one order per minute from 08:00, order 12 arrives at 08:11.",
  "notes":"Ask the audience when the team can start making this drink."
}
```

[Staffing](../assets/examples/cafe.json) and [arrival patterns](../assets/examples/rush.json) show real optional checks. [Short prose](../assets/examples/writing.json) uses a still SVG composition. For checks, read [model design](simulation.md). Checks are never embedded in final files. For alternate page designs supply three separate JSON files to draft.mjs as shown in [visual design](visual-design.md).

## Lab contract

- One input changes one observable outcome. Include a preset or reset, visible units, a readable explanation outside the frame and text for nonvisual users. Choose the simplest mechanism for the point being made. Never embed confidential data.
- Use native controls, SVG or Canvas. The lab runs in an opaque iframe with inline CSS and JS. It cannot rely on the parent, a network, storage or external libraries. Aim for 44 px touch targets. Fit an inner area around 330×465 and 1100×380, measure the actual canvas and adapt on resize. Use the user's language in lab labels.
- Test initial, boundary, alternate and reset states. Do the numbers and drawing agree? Can people reach all controls? Can the presenter leave the lab and proceed? Check the final slide as well.
- Study [Moon](../assets/examples/moon.json) and [its model](../assets/examples/moon-lab.html) for linked views and a slider. Study [Fractions](../assets/examples/fractions.json), [the visual](../assets/examples/pizza.svg) and [its model](../assets/examples/fraction-lab.html) for fixed-length bars and a unit switch.

## Visual choices

Use midnight for luminous illustrations, paper for a warm serif treatment, signal for high-energy contrast, chalk for board work, orchid for a deep plum field, clear for bright diagrams. Match the artwork and palette together. A preview can compare three independently authored compositions or three palette variants in one file. Keep draft decks short so repeated media stays small. The player can change theme from the overview and save the resulting HTML. For revisions edit source JSON and sibling files.
