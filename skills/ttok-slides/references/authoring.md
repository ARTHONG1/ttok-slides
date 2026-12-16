# Deck data and visuals

Place the UTF-8 JSON and reviewed sibling media files in a new writable folder. The player is offline. Only the automation tools need Node.js 20+. The deck uses built-in platform fonts. Content may be in any language, with ko or en for controls.

## A complete small lesson

```json
{
  "lang":"en", "theme":"signal", "brand":"Geometry lab", "title":"Which route is shorter?", "duration":6,
  "sources":["Illustrative right triangle with side lengths 300, 400 and 500 metres."],
  "slides":[
    {"type":"cover","title":"Two routes.\n**One shortcut.**","body":"How far would you save by crossing a rectangular field?","art":"orbit","minutes":1,"notes":"Draw a 3 by 4 rectangle. Ask which way students would walk. Expect the diagonal, but ask how they know."},
    {"type":"sequence","title":"Measure both routes","items":[["Around","Three blocks east and four north at 100 metres each."],["Across","The diagonal is the hypotenuse. Its square equals 300² + 400²."],["Check","500² = 250,000. The diagonal is 500 metres."]],"minutes":2,"notes":"Invite a prediction before each step. If someone adds the sides, trace the two paths separately."},
    {"type":"chart","title":"Two ways to the same corner","unit":" m","items":[["Two sides",700],["Diagonal",500]],"minutes":1,"notes":"Which bar belongs to the diagonal? Ask how to find the gap without another measurement."},
    {"type":"quiz","title":"How far would a return trip save?","options":["100 m","200 m","400 m"],"answer":2,"explain":"One crossing saves 700 − 500 = 200 metres. Two crossings save 400 metres.","minutes":2,"notes":"Ask why 200 metres might sound plausible. Listen for a return journey having two legs."}
  ]
}
```

## Supported fields

The builder rejects unknown keys to catch spelling mistakes and unintended metadata. Required root fields are title and slides. Optional brand is a short header. Set lang, theme, duration in minutes and sources (a list of plain-text citations). With duration, every slide must have positive minutes and the sum must match duration. Use --lesson for a timed class with notes, a visual and an activity.

All slides take type, title and optionally label, body, notes, minutes. In title and body, pair **two stars** around one emphasis and use JSON newline escapes for intentional line breaks. Text fields are not HTML. Use one of the following types.

| type | fields and behavior |
|---|---|
| cover / visual | Pair with a sibling image and descriptive alt, or art set to moon (procedural sphere) or orbit (abstract lines). Prefer custom imagery for a new topic. Only cover has optional action on its start button. Follow a cover with another slide. |
| focus | One centered question or takeaway, optional body. |
| points | items holds 2 or 3 [heading, text] pairs. Optional phases draws one lunar disc per pair using angles in degrees since new moon. |
| sequence | items holds 2 to 5 [short step, explanation] pairs. Press a step to reveal its explanation. Avoid showing an answer in the step name. |
| chart | items holds 2 to 6 [label, nonnegative number] pairs. unit is a suffix. Set max for a fixed upper bound, e.g. 100 for percentages of a whole. Default scale is the largest data value. Include the common unit and source. |
| quiz | options is an array of 2 to 5 distinct strings. answer is the zero-based index. explain is the reason. No correctness marks in options. Manual reveal and reset. |
| lab | file is a sibling .html document, or html is the entire self-contained markup. Use only one. |

Images may be PNG, JPEG, GIF, WebP or static SVG with a viewBox and no remote references. Attach only reviewed content. Compress photos. A custom diagram works well as an SVG with one short heading in the player, two visually comparable objects, and directly labeled quantities. Use legible labels at 330 px width. For interactive diagrams use lab.

## Lab contract

- One input changes one observable outcome. Include a preset or reset, visible units, a readable explanation outside the frame and text for nonvisual users. Choose the simplest mechanism for the teaching goal. Do not bake student data or answer hints into labels.
- Use native controls, SVG or Canvas. The lab runs in an opaque iframe with inline CSS and JS. It cannot rely on the parent, a network, storage or external libraries. Aim for 44 px touch targets. Fit an inner area around 330×465 and 1100×380, measure the actual canvas and adapt on resize. Use the user's language in lab labels.
- Test initial, boundary, alternate and reset states. Do the numbers and drawing agree? Can students reach all controls? Can the teacher leave the lab and proceed? Check the final slide as well.
- Study [Moon](../assets/examples/moon.json) and [its model](../assets/examples/moon-lab.html) for linked views and a slider. Study [Fractions](../assets/examples/fractions.json), [the visual](../assets/examples/pizza.svg) and [its model](../assets/examples/fraction-lab.html) for fixed-length bars and a unit switch.

## Visual choices

Use midnight for luminous illustrations, paper for a warm serif lesson, signal for high-energy contrast, chalk for board work, orchid for a deep plum field, clear for bright diagrams. Match the artwork and palette together. A preview compares three real renderings in one file. Keep draft decks short so repeated media stays small. The player can change theme from the overview and save the resulting HTML. For revisions edit source JSON and sibling files.
