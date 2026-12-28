# Interaction patterns 01–12

Open [the lab](../assets/lab.html) and select an example by index. The examples use local CSS and canvas. Replace sample state with real data. See [controls](controls.md), [physics](physics.md) or [scroll and 3D](immersive.md) for advanced interactions.

| Example | Implementation | Recovery and alternatives |
| --- | --- | --- |
| 01 Light dock | [Draw a canvas light trail](../assets/dock.html). Separate preview from committed selection. | Restore selection on exit. Provide pause, touch and links with `aria-current` for navigation. |
| 02 Expand player | Switch from artwork to a detail panel. Stack it on small screens. | Synchronize `aria-expanded` and inert content. The demo has no media playback. |
| 03 Lift icons | Animate the inner glyph inside a stable target. | Distinguish press from selection and avoid retriggering at edges. |
| 04 Waveform | Pause the simulated signal or sample authorized audio once per frame. | Label simulated data, provide a static placeholder and release resources on exit. |
| 05 Density | Change the parent gap while retaining data and selection. | Anchor the visible row by ID and skip transitions for long lists. |
| 06 Elastic grid | Read old rectangles, batch span changes on a 24-column grid, read new positions and invert transforms. | Animate the shell to avoid text distortion. Cancel the previous run on repeated clicks. |
| 07 Image reveal | Use a range input to clip the upper image and output a percentage. | Match crop and scale, support both endpoints and describe important differences in text. |
| 08 Reorder | Drag or use up and down buttons to change DOM order. | Keep focus on the moved item, announce position and roll back failed persistence. |
| 09 Disclosure | Use native `details` and `summary`. | Keep content readable if exclusive grouping is unsupported. |
| 10 Progress | Use `progress` with status text. Stop at completion and offer reset. | Omit `value` if the total is unknown. |
| 11 Command palette | Open a modal dialog and scope shortcuts to its active lifetime. | Escape restores the launcher. Selecting a command focuses its destination. Respect IME composition. |
| 12 Undo | Keep an archived item recoverable and announce the result. | Offer undo only for reversible actions. Restore focus to an available action. |

Choose feedback by the user's action, changed state and next step. Try 150ms for hover and 280ms for layout changes. Favor transforms and opacity. Batch measurements and let the latest intent win. Respect reduced motion in CSS and script, pause continuous loops and retain static loading, selection and error cues.
