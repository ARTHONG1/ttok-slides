# Motion and sound

Animate only a change the viewer needs to follow. Plan the initial state, action, consequence and resting state. Let the speaker advance when ready. Prefer direct manipulation to an autoplay sequence people can miss. For quiet presentations a still drawing and a pause may be the best treatment.

Use CSS for transitions or requestAnimationFrame with elapsed time for continuous motion. Separate physics from rendering, bound long time steps after a background tab resumes, and use a fixed random seed when reproducibility matters. Recompute canvas size on resize. Draw only when visible. Pause on visibilitychange and dispose callbacks, observers and audio on pagehide. Never start audio until an explicit user gesture. Provide text alternatives for important sounds.

Respect prefers-reduced-motion with a meaningful still frame or simple state changes. Let users pause or reset. Provide an SVG or text summary when a graphics context fails. Rehearse a fast series of page changes and return to a known initial state.
