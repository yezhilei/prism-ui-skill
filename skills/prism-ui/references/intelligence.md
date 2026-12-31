# Design Intelligence

Use Try example for the three original cases. Enter an opaque sRGB brand in the brief or lock an exact HEX, RGB or HSL value. The engine normalizes to 8-bit HEX. Resolve conflicts by editing the brief or clearing the lock. Check the exact fill, derived on/accent colors, exports and studio handoff. The rules read up to 2,000 characters. Summarize longer briefs into actions and hard constraints. Appointments are simulated. The local image tool accepts JPEG, PNG or WebP up to 20 MiB and 32 MP. Target 1–8192 KB (1024 bytes each). JPEG output flattens transparency onto white and may downscale. The original stays out of the project.

Open [the design lab](../assets/design.html) from disk. Use tabs on narrow screens. Select a task override or lock a palette and grid in Edit constraints. Regenerate one option with its circular arrow. Regenerate all after editing the brief. Local storage keeps project settings only. Export JSON before closing if storage is unavailable. Downloads start with sample data and exclude the raw brief and trial form entries.

Inspect existing tokens and product states first. Use the local rules to narrow options, then check all explicit requirements. Interpretations of nuanced prose, exact brand values and compound tasks need review. Flag unsupported brand constraints instead of silently approximating them. Do not imply that sample transactions are real.

## Search and generate

Use Node.js 22+ in the skill directory. Supply a fresh target folder. The build produces A, B and C with the same sample data. Wire actual state and backend services before production.

~~~sh
node assets/design-cli.cjs find "booking"
node assets/design-cli.cjs build my-options "Mobile cabin booking. No carousel. Ivory and forest green. Animation at most 200ms."
~~~

The single-file HTML includes CSS and JS. Export DESIGN.md, tokens.css and project.json separately. Import project.json via JSON ↑ inside Edit constraints. Other views reuse these settings. Motion Studio exports individual React, Vue, HTML, CSS and keyframe JSON files. Its JSON is a different format. The handoff passes the component, nearest color family and duration. Native dates stay in the page.

## Adopt an existing project

Only target an authorized project. Inspect the preview, including existing brand definitions, exclusions and manual notes. The second command requires a reviewed digest from the first. The tool refuses stale previews, edited or unsigned managed blocks and detected conflicting tokens. Content outside the managed block remains untouched. Check CSS manually for indirect tokens and aliases. Keep an unsigned browser export separate from the CLI-managed document.

~~~sh
node assets/design-project.js my-options/A/project.json ./project
node assets/design-project.js my-options/A/project.json ./project --apply REVIEWED_DIGEST
~~~
Test field values, disabled states, focus, language switching, offline reopening and recovery on the chosen page. Record the actual environments for this project. Do not transfer test claims from the examples.
