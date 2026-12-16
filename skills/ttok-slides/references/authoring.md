# Author a deck

Use the same directory for the input JSON, reviewed lab source and images. Each item below is one slide. Try a three-slide draft before investing in an elaborate illustration.

```json
{
  "lang":"en", "theme":"signal", "brand":"Studio 06", "title":"Which route is shorter?",
  "slides":[
    {"type":"cover","title":"Two routes.\n**One shortcut.**","body":"Estimate the distance before measuring.","art":"orbit","notes":"1 min. Draw a 3 by 4 rectangle. Ask which way students would walk."},
    {"type":"chart","title":"Three blocks east, four north","unit":" m","items":[["Two sides",700],["Diagonal",500]],"body":"In this model each block is 100 metres."},
    {"type":"quiz","title":"How far did we save?","options":["100 m","200 m","300 m"],"answer":1,"explain":"700 − 500 = 200 metres."}
  ]
}
```

- lang selects player controls (ko or en). The content itself may use any language. Themes include midnight (deep navy), paper (warm serif), signal (blue and lime), chalk (green and gold), orchid (plum) and clear (bright white). In each slide, supply type and title. Optional label, body, notes. Use **paired stars** for one accent and JSON newline escapes for intentional line breaks. HTML in text fields displays literally.
- cover or visual pairs the message with art orbit (moving linework) or moon (procedural sphere), or a sibling image filename and alt text. Supported images are PNG, JPEG, GIF and WebP. Compress images first. Cover needs a following slide. Optional action sets its button label.
- focus is a single centered takeaway. points takes 2–3 pairs in items, each [heading, text]. Optional phases draws a lunar disc per pair from angles in degrees since new moon. chart takes 2–6 [label, nonnegative number] pairs plus optional unit. Bars scale to the largest value. Include context, source and a common unit.
- quiz takes 2–5 options, a zero-based answer and an explain string. Put one plausible misconception in the choices. Reveal is manual. Students can inspect the file, so use this for discussion rather than secure assessment.
- lab uses file with a sibling .html filename or html containing complete inline markup. See assets/examples/moon-lab.html. It runs in an opaque sandbox with inline CSS/JS, no remote resources. Draw a subject-specific model using SVG or Canvas. Include an input that visibly changes a quantity, clear labels, units and a reset or preset. Fit both 330×465 and 1100×380. Prefer native buttons and inputs. Never interpolate untrusted code, access parent state, collect personal data or depend on external libraries.
- Aim for one thought per slide. Reserve the largest type for the learner's question. Shorten copy if it wraps into controls. Give every teacher note an action and a possible learner response. Source uncertain material or remove it. Keep private information out of every field including notes.
- The editable source is the original JSON plus sibling files. A saved HTML is a portable snapshot. Notes and answers in a local file are inspectable.
