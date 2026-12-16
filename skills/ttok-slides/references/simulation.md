# Build a model people can interrogate

Before writing controls, specify the question, inputs and units, ranges, rule or equation, assumptions, displayed result and at least one limit of the model. If the interpretation depends on a real-world parameter, cite the source or label it as illustrative. If the rule cannot be defended, show a concrete observation, static comparison or clearly labeled illustration.

Write a pure calculation with one source of state. Derive the picture, numbers, units and short explanation from the result. Keep motion separate from the model. Start at an intelligible state. A useful first change should expose a real difference. Provide an easy way to get back. Prefer a small number of meaningful controls. Show what stays constant and what is deliberately excluded.

## Source-only checks

For a lab or scene, write a checks array in the source JSON. Use stable IDs without a leading #. Read the visible text of one named element after each step. A step can click a control, set the string value of an input, range, textarea or select, or simply read the current result. Keep updates synchronous or fast. Use a regular control for reset. Avoid testing time-dependent animation frames. Give canvas results a text output. Up to 64 checks per scene.

```json
[
  {"read":"last","expect":"11분"},
  {"click":"staff2","read":"last","expect":"0분"},
  {"click":"staff3","read":"last","expect":"0분"},
  {"click":"staff1","read":"last","expect":"11분"}
]
```

For a time slider use a step like `{"set":"time","value":"4","read":"burst","expect":"대기 2명"}`. Compute expected results independently. For example, 11 earlier drinks at 2 minutes each means drink 12 starts at minute 22 with one worker. It arrives at minute 11, so the wait is 11 minutes. Two workers alternately finish by the next assigned order, yielding zero waiting time. Verify an initial state, changed state, a boundary and reset when applicable. Do not change expected values just to pass. Inspect constraints and math first.

The [staff model](../assets/examples/staff.html) and [arrival model](../assets/examples/arrivals.html) use the same service rule to answer different questions. Test scripts and expected values stay out of both delivered files. The browser converter runs the supplied checks. With a shell, use --browser on deliver.mjs or auto.mjs. If browser execution is unavailable, verify what you can independently and report any untested controls.
