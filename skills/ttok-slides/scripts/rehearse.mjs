// This function runs inside a sandboxed scene in both the browser converter and Playwright.
// The source author supplies only actions on named controls and expected visible text.
export async function runChecks(steps) {
  const clean = (s) => String(s).normalize().trim().replace(/\s+/g, " ");
  function element(id) {
    const el = document.getElementById(id);
    if (!el || !el.getClientRects().length || getComputedStyle(el).visibility === "hidden")
      throw Error("Missing visible #" + id);
    return el;
  }
  const tick = () => new Promise((resolve) => setTimeout(resolve, 36));
  const fit = () => {
    if (
      document.documentElement.scrollWidth > innerWidth + 1 ||
      document.documentElement.scrollHeight > innerHeight + 1
    )
      throw Error("Content exceeds " + innerWidth + "×" + innerHeight);
  };
  await tick();
  fit();
  for (const [j, step] of steps.entries()) {
    if (step.click) {
      const button = element(step.click);
      if (button.disabled) throw Error("Disabled #" + step.click);
      button.click();
    }
    if (step.set) {
      const input = element(step.set);
      if (input.disabled || !["INPUT", "SELECT", "TEXTAREA"].includes(input.tagName))
        throw Error("Invalid input #" + step.set);
      input.value = step.value;
      if (input.value !== step.value) throw Error("Input out of range #" + step.set);
      for (const name of ["input", "change"]) input.dispatchEvent(new Event(name, { bubbles: true }));
    }
    await tick();
    const read = () => clean(element(step.read).innerText);
    let actual = read();
    for (let k = 0; k < 8 && actual !== clean(step.expect); k++) {
      await tick();
      actual = read();
    }
    if (actual !== clean(step.expect))
      throw Error(
        "Check " +
          (j + 1) +
          " #" +
          step.read +
          " expected " +
          step.expect +
          ", got " +
          actual.slice(0, 80),
      );
    fit();
  }
  return steps.length;
}
