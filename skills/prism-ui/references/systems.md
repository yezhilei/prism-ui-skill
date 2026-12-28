# Choose a design system

Start with the current product's conventions. For a new project use the dominant task to choose a starting point. The following web adaptations are examples. Check the installed component version for exact APIs.

## Apple HIG · Immersive media and compact tools

[Layout](https://developer.apple.com/design/human-interface-guidelines/layout) accounts for variable space, orientations and safe areas. Extend backgrounds to the edge. Give a fixed toolbar `padding-block-end: max(1rem, env(safe-area-inset-bottom, 0px))` and reserve its full height in the scroll area. Test landscape, the on-screen keyboard and text zoom. Check translucent overlays against the brightest frame and supply an opaque fallback.

## Material Design 3 · List and detail views

Use the [available window](https://m3.material.io/foundations/layout/overview) as it changes. See [adaptive size classes](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes). A list needing 18rem, a detail panel needing 28rem and a 1.5rem gap require 47.5rem of usable width. Below that, keep selection and restore the list scroll position on return. Prefer container queries in sidebars. Test short landscape windows. Avoid translating Android dp directly to CSS px.

## IBM Carbon · Data and analytics

[Named spacing steps](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) make dense rows predictable. Try 8px between an icon and its label, 16px within a field group and 24px between sections. Align numeric columns to the end and use tabular figures. Preserve headings and sorting. Keep identity, key value and actions visible on narrow screens and scroll only the table if necessary.

## Microsoft Fluent 2 · Editors and command bars

Use the [layout guidance](https://fluent2.microsoft.design/layout) to reflow commands in 4px steps. A small icon can have a generous target. Move secondary commands into overflow first, keep the active task and save status visible and return focus to the trigger after closing the menu. Name icon-only actions.

## Ant Design · Forms and administration

Map [layout](https://ant.design/docs/spec/layout/) and [24-column grids](https://ant.design/components/grid/) to `repeat(24,minmax(0,1fr))` with a separate gap. Try spans of 16 and 8 for the main task and a supporting panel, or 8 each for three peers. Stack in task order on narrow screens. Align hints and errors with fields and test long labels. Use a reading measure for articles.

## Atlassian · Boards and collaboration

Use [semantic spacing](https://atlassian.design/foundations/spacing/) for inline, card and group gaps. Try 8px between compact rows and 16px in a comfortable view. Keep hit areas, selection and scroll anchors stable. Announce a moved item's position and support reordering without dragging.

## Resolve conflicts

For an Ant project with a translucent bottom toolbar, keep its grid, theme and button states. Borrow only safe area handling and the opaque fallback. Use one semantic token per spacing role across pages.
