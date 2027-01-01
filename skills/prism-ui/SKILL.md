---
name: prism-ui
description: Design, build or refine responsive websites, dashboards, product pages, portfolios and interactive web components. Use for page alternatives, generating DESIGN.md, frontend layout, gestures, microinteractions, spring physics, page transitions, scroll storytelling and 3D product views. 适用于中文网页设计、移动端布局、交互动效与前端组件开发。Exclude backend-only work, copywriting and refactors with no visible changes.
---

# Prism UI

## Design Intelligence · v1.9.2

Separate defaults from allowed values. Verify times, guests, nights, file limits, format and transparency against working controls. Flag conflicts before generation. Distinguish staff scheduling from customer appointments.

Treat client industry, earlier ideas and visual references separately from the current action. Preserve exact opaque sRGB colors, including light fills. Check label contrast and the exported page before handoff. Report exclusions and unsupported tasks.

For page alternatives, constraints, visual direction or DESIGN.md handoff, read the [design workflow](references/intelligence.md). Use [Design Intelligence](assets/design.html) or its local CLI. Surface contradictions before generating. Check the selected page against the [critique guide](references/critique.md). Query only relevant records. Inspect the diff before writing into an authorized project.

Read the existing design notes, styles and relevant components first. Identify the main task, target devices and constraints. Match the project's language, framework and accessibility conventions. Answer in the user's language. For Chinese guidance, see the [Chinese edition](SKILL.zh-CN.md). All 47 examples support English and Simplified Chinese. Keep [language.js](assets/language.js) beside the examples. Use the header switch or append `?lang=en` or `?lang=zh` to a demo URL. Check both languages after interaction, including errors, accessible names and narrow layouts.

For Chinese clients, chat-only handoff or offline delivery, follow the [host guide](references/zh-CN/clients.md). Resolve references relative to this file.

## Match the brief and edit motion

For a design recommendation, motion timeline, keyframes or advanced components, read the [studio guide](references/composer.md). Use the [local rules](assets/composer-rules.js) via Node when available. Report the task evidence, a system choice, an interaction, timing and a reduced-motion alternative. When a project already has tokens, preserve them. The [offline studio](assets/composer.html) adds five editable components alongside the 47 numbered demos. Use [the player](assets/composer-player.js) for the live implementation. Test the selected output and disclose any untested devices.

## Build from the task

1. Keep the existing system. For a new interface choose [one design system](references/systems.md) by task. Map a useful exception to existing tokens rather than importing another UI kit.
2. Prioritize the primary action at the narrowest supported width. Introduce columns only when their content fits. Reuse project variables or adapt [selected tokens](assets/tokens.css). For a redesign, update the affected sections of DESIGN.md using the [decision record](references/design.md).
3. Select the smallest example that demonstrates the requested behavior. Define trigger, intermediate state, commit, cancellation, failure and recovery. Replace simulated data and timers with real project state where applicable. Never represent a local simulation as a completed transaction.
4. Preserve native scroll, history, focus and keyboard controls. With reduced motion, show the meaningful final state immediately. For GPU scenes provide a readable static alternative.
5. Implement within the requested scope. Follow the [verification checklist](references/qa.md) with available browser tools. Report the design choice, how to try the change, observations and untested cases. Only claim tests you ran.

## Pick an example

| Task | Guide | Working files |
| --- | --- | --- |
| Navigation, layout, filters, dialogs, undo | [01–12 Essentials](references/motion.md) | [Lab](assets/lab.html) · [Light dock](assets/dock.html) |
| Buttons, gestures and task feedback | [13–20 Controls](references/controls.md) | [Studio](assets/studio.html) · [Web components](assets/interactions.js) |
| Springs, collisions, drag and navigation | [21–28 Physics](references/physics.md) | [Gallery](assets/motion.html) · [Helpers](assets/motion.js) |
| Scroll narratives and 3D products | [29–36 Immersive](references/immersive.md) | [Lens](assets/immersive.html) · [Scroll and orbit](assets/immersive.js) |
| Ripples, foil reveals, turntables, magnifiers, flip timers and page turns | [37–42 Tactile studies](references/tactile.md) | [Studio](assets/tactile.html) · [Implementation](assets/tactile.js) |
| Glass navigation, currency, reordering, hero text and easing | [43–47 Premium motion](references/premium.md) | [Studio](assets/premium.html) · [Source](assets/premium.js) |

Keep neighboring scripts with each HTML demo. Read only the relevant guide and implementation. When porting a route transition, preserve deep links and restoration of scroll position and focus.

## Export a demo

For a runnable single-file example, use the gallery's Code panel. Keep [code.js](assets/code.js) and [recipes.js](assets/recipes.js) with the standalone pages. Select the correct example, language and target. React JSX and Vue 3 SFC exports use a shared imperative implementation inside Shadow DOM. The vanilla export is a standalone HTML document. For production integration, adapt state, events and styles to the project and preserve the MIT notice. Prefer the individual source files when reading the skill. The generated catalog is for the copy panel only.

## Production integration

Use the website for intent search and live tuning. Map supplied colors, radii, tap feedback and applicable spring settings to project tokens. React and Vue expose theme, busy, disabled and onAction or @action. For switch 21 and favorite 25, set compact and bind checked with onCheckedChange in React or v-model:checked in Vue. Connect commit(next, signal) to the real save operation. Reject failed writes, surface accessible errors and cancel requests on unmount. Test keyboard, repeated use, failure and recovery. For login feedback, adapt example 17 and keep authentication in the host application.
