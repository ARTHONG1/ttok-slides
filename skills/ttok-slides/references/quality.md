# Review the result, then fix and repeat

**Editorial pass.** Read the opening, transitions and ending aloud. Check the actual brief, audience fit, requested order, time and exclusions. Separate supported facts, hypotheses, estimates and creative fiction. Audit figures, dates, citations, calculations and all claims affected by edits. Confirm each interaction answers a question and the conclusion does not exceed the evidence.

**Visual pass.** Look at the whole deck and the most complex page at projection and phone widths. Identify the first thing you see. Remove irrelevant elements, fix awkward line breaks, adjust contrast and spacing and test the largest labels. Replace decorative variety with a meaningful change of composition. Evaluate the illustrations against the subject, not just against a theme.

**Execution pass.** Run the browser converter or the command below with Playwright and Chromium. Use a fresh folder. Review the checks performed, not just the planned count.

```sh
node "$SKILL/scripts/deliver.mjs" deck.json review --browser
```

The browser audit compares the output with the source, visits each page at 1280×720 and 390×844, checks overflow, notes and quiz behavior, and exercises declared check steps for scenes and labs. For scenes it also checks the static summary and a return to the initial state. Test actual keyboard, touch and audio behavior separately where possible. The automatic checks cannot judge a model's truth, artistic direction or the quality of its argument.

## Local overview

With Playwright and a local Chromium browser available, run this on the **offline audience copy** before publishing. For a lesson use review/student.html. Use a new local folder outside the delivery directory.

```sh
node "$SKILL/scripts/screen.mjs" review/audience.html scratch/proof
```

Open scratch/proof/overview.html in a browser. This page links to local screenshots of each slide in both sizes. Click an image to inspect it. Review patterns across pages before zooming in. Use the slide numbers in warnings to find repeated color emphasis, question titles or numbered labels. Rewrite when the repetition is accidental. Also review initial, changed and reset states of simulations in the live deck. The overview captures the initial frame and cannot show the whole interaction.

Correct failed steps at the source. If a complex interaction cannot be made reliable, supply a working static comparison with its assumptions and tell the user. Reopen saved HTML offline. Audit the audience version for data hidden in the HTML, visuals or scripts. Run the final authorized publication with the reviewed inputs. Verify the link, QR image, expiry and the actual downloadable files. Never claim a check that did not run.
