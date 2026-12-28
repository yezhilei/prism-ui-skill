# Tactile studies 37–42

Use [the gallery](../assets/tactile.html) with [its script](../assets/tactile.js) and [language helper](../assets/language.js) in one directory. Append `?demo=38&lang=en` to choose a scene. Initialize only the selected study. For a single-page app, cancel outstanding frames, timers and document listeners when unmounting. Treat the artwork as a visual example. Put essential content in the DOM.

| Study | Suitable task | Behavior and constraints |
| --- | --- | --- |
| 37 · Ripple poster | A short title on a campaign page | `ripple()` injects a local impulse into a damped height field. Sample a clean image using its gradient. Stop at rest. Offer a Drop button and static rings under reduced motion. Keep body copy outside the distortion. |
| 38 · Scratch print | Revealing a postcard or illustration | `scratch()` erases a separate foil canvas. Sample uncovered area once per frame so repeated strokes do not inflate progress. The demo completes at 48%. Provide Reveal and Start over. Never hide secrets or real prize decisions under a client-side layer. |
| 39 · Vinyl scrubber | Tactile media seeking | `vinyl()` unwraps angles across the seam and ignores a small region at the center. Cancel restores the initial position. The native range input is the keyboard path. The 60-second demo is silent. For real playback use the media element as the clock and surface loading and seek errors. |
| 40 · Precision loupe | Product textures or fine print | `loupe()` uses a high-resolution source. Clamp the sampling rectangle and lens separately. Allow arrows, magnification and recentering. Provide a text equivalent for meaningful details. |
| 41 · Split-flap timer | A short local countdown | `timer()` computes time left from a monotonic deadline. Show only changed digits. Support pause, resume, reset and replay. Disable flips for reduced motion. Real deadlines need an authoritative timestamp. |
| 42 · Folding atlas | A bounded editorial sequence | `book()` draws the receiving page first, turns a double-sided sheet and commits once. A short drag or pointer cancellation restores the current spread. Preserve vertical scrolling and page buttons. Keep real articles in semantic HTML. |

Check interrupted drags, rapid taps, both languages, a 320 px viewport and keyboard controls. In reduced motion, verify the state change even when motion is suppressed.

## Inspiration

The design references below are public YouTube previews and descriptions. The artwork and code were created for this project. No third-party audio, footage or scripts are included.

- 37 · [Codegrid · Water-like ripples](https://www.youtube.com/watch?v=DncmUVn1Yfg)
- 38 · [Coding Artist · Scratch card](https://www.youtube.com/watch?v=XYKyywTf-q8)
- 39 · [Stunning Hub · Virtual record player](https://www.youtube.com/watch?v=GDVkINAipns)
- 40 · [Coding Snow · Image magnifier](https://www.youtube.com/watch?v=Kfh3fN9UobE)
- 41 · [Code With Bubb · Flip clock](https://www.youtube.com/watch?v=x00P_1meF6c)
- 42 · [Frontend Focus Official · Book flip](https://www.youtube.com/watch?v=JUdioT97ec0)
