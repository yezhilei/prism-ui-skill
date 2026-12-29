# Verify the interaction

1. Run the affected project tests. Render at 390, 768 and 1440 CSS pixels when relevant, then test the minimum supported width and one pixel on either side of actual breakpoints. Capture normal, active and failure states.
2. Inspect alignment, hierarchy, contrast, target sizes and clipped focus rings. Try long English and Chinese strings and text zoom. Investigate any excess of `document.documentElement.scrollWidth` over `clientWidth`.
3. Complete the task, go back and retry. Test rapid activation, reversing direction, cancellation, losing focus, resizing mid-transition, network errors and stale results. Confirm a previous callback cannot overwrite newer input.
4. Use Tab, Enter, Space, arrows and Escape as appropriate. Check names, focus return, inert content and an alternative to each drag or hover. Preserve native vertical scrolling. In reduced motion, check that final values, loading and error feedback remain clear.
5. Check script errors, failed requests and work that continues offscreen. Verify fallback paths and cleanup. Fix and retest. Name actual environments, simulated widths, software rendering and untested hardware separately. If no browser is available, report static review only.

## 43–47

Verify opaque fallback, grouped negative amounts, 1 to 0 lane transfers, cancellation, rollback, heading line breaks and invalid curve coordinates. Run in both languages at 320, 390, 768 and 1280 CSS pixels. Recheck the final view after interrupted movement. See [premium motion](premium.md).
