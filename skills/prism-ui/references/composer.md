# Motion Studio

Open [composer.html](../assets/composer.html) directly with its four neighboring composer files. The studio runs offline. The reference link to the online gallery needs a connection.

## From brief to design

Use the client's actual task, device, palette and motion preferences. For a local shortlist run `node assets/composer-rules.js "Mobile shop with a mint favorite button"` from the skill folder, or use Design brief. The same bilingual keyword scorer ranks sixteen starting points. Review hits, the suggested system, alternate, layout, component, palette and duration. An explicit interaction can override the industry choice. A request for no motion wins over style. Keep existing product tokens and task requirements ahead of these heuristics. When the match is weak, identify what is unknown and choose a conservative fallback.

Exclusions take precedence over explicit choices and defaults. If no candidate remains, revise the brief. Inspect the exclusions for complex phrasing.

Committed edits save one local project in browser storage, without the brief. Reopening validates the draft and restores it unless the URL specifies a component. Export JSON to switch devices or when another tab changes the draft or storage is unavailable.

## Editing

1. Apply a recommendation or select one of the five components. Test the live control separately from its entrance.
2. Select a diamond. Drag it horizontally, use Left/Right or enter a time percentage. Endpoints stay at 0 and 100. Scrub to a free point and add a keyframe. Up to 12 poses with a 3 percentage point gap are supported.
3. Edit X/Y in pixels, rotation in degrees, opacity or scale in percent. Focus a property to see its curve. All properties share the timing and segment easing. Use Undo/Redo or reset. System reduced motion overrides playback.
4. Save JSON in Export before closing. Load it from the same dialog. Only the component, colors by palette index, motion settings and poses are saved. The brief, live interaction and history stay out of the file.
5. HTML is standalone. React JSX and Vue 3 SFC mount into an open shadow root and clean up on unmount. CSS contains the entrance only. Inspect the final pose at the smallest size. Extreme positions can clip content. Keep the license notice.

## Integrate

Listen to `prism-action` on the host, pass `onAction` in React, or use `@action` in Vue. The detail is `{ component, value }`. The zero-based component IDs 0–4 are independent of the gallery numbers.

| ID | Action value |
| --- | --- |
| 0 Orbit pass | Boolean for the reverse side |
| 1 Magnetic dock | Selected destination index |
| 2 Liquid save | Boolean for the local saved state |
| 3 Shared gallery | Image index or null when closed |
| 4 Swipe stack | Visible card index |

Replace sample copy and connect real state before shipping. These actions are local examples. For remote saves, expose a pending state, recover on failure and announce the result. Verify touch, keyboard, repeated activation, forced colors and reduced motion on target devices.
