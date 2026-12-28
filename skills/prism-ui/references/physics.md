# Physics and page transitions 21–28

[Gallery](../assets/motion.html) · [Motion helpers](../assets/motion.js) · [Integration](../assets/playground.js)

Separate committed state from visual position. Resolve navigation and selection even if the animation never finishes.

| ID | Use | Constraints |
| --- | --- | --- |
| 21 Spring switch | Project the release position using velocity and snap to an endpoint. Update the checked state first. | Cancellation restores the old value. Support click, Space and an accessible name. |
| 22 Collision lab | Resolve approaching velocity along the center line, damp wall reflections and stop at rest. | Pairwise testing costs O(n²). Use a few equal-mass disks. Small fast bodies may tunnel through each other. Keep key actions independent. |
| 23 Inertia dial | Predict a landing point from release speed. Clamp first and snap to the nearest step. | Provide arrows, Home, End and page keys. Offer direct input for precise values. |
| 24 Rubber band | Compress excess distance with diminishing returns. Move a preview layer and restore on release. | Preserve native vertical scrolling and system back gestures. |
| 25 Magnetic button | Move only the inner artwork. Reset on pointer exit and window blur. | Keep the hit area and focus ring still. Avoid critical actions and dense grids. |
| 26 Shared element | Match media by stable ID, measure both rectangles and animate from the inverted transform. | Clip or crop the media. Keep text and inputs unscaled. |
| 27 Slide | Reverse direction for back navigation and respect writing direction. | Honor browser history. Commit immediately even when motion is interrupted. |
| 28 Iris | Expand a circle from the selected cover to its farthest corner. | Test clipped edges. Switch directly when large repaints are too expensive. |

## Try a spring

Save the following beside `motion.js` and open it in a browser.

```html
<!doctype html>
<html lang="en"><meta charset="utf-8">
<button id="toggle" type="button" aria-pressed="false">Toggle preview</button>
<div id="preview" style="width:72px;height:72px;background:#2166ca;border-radius:16px;margin:24px"> </div>
<script src="./motion.js"></script>
<script>
  const btn = document.querySelector('#toggle');
  const preview = document.querySelector('#preview');
  const axis = PrismMotion.spring(x => {
    preview.style.transform = 'translateX(' + x + 'px)';
  }, { stiffness: 230, damping: 20 });
  btn.onclick = () => {
    const on = btn.getAttribute('aria-pressed') === 'false';
    btn.setAttribute('aria-pressed', on);
    axis.to(on ? 120 : 0);
  };
  window.addEventListener('pagehide', e => { if (!e.persisted) axis.destroy(); });
</script></html>
```

## Helper contracts

- `spring(render, options)` exposes `value`, `to(target, speed)`, `jump(value)` and `destroy()`. Unit-mass acceleration is stiffness times remaining displacement minus damping times velocity. Raise stiffness to respond sooner and damping to reduce overshoot. Jump during drag and animate on release.
- `loop(step, paint, finish)` passes seconds to step. Continue while it returns true. Use start, stop, settle and destroy. Bound elapsed time and split large steps instead of assuming a refresh rate.
- `drag(element, {start, move, end})` returns a cleanup function. Start may reject with false. Move receives accumulated dx and dy, velocities vx and vy, and the event. Check the cancellation flag in end. Set touch-action for the intended axis.
- `rubber(distance, limit)` requires a positive limit. `collide(a,b,restitution)` updates bodies with x, y, r, vx and vy. Use restitution below one for damping.

## Routes

`navigatorFor(stage)` returns change, stop and destroy. Keep the stage mounted inside a clipping wrapper. Pass `{mode,from,back,commit,backdrop}` to change. Modes are shared, slide and iris. The source is the outgoing visual and back indicates direction. Commit synchronously changes the DOM and returns `{to,focus,content}`. Use a heading with `tabindex="-1"` as the focus target. A backdrop callback may supply a static, inert visual. Avoid cloning forms, media, live custom elements or private data.

The gallery uses same-document hashes #work-1 through #work-3. Push history on entry, replace it between details and provide a way back on direct entry. Integrate asynchronous routers through their layout hooks after data is ready. Preserve scroll anchors and stable selection. Cross-document navigation needs its own lifecycle.

Verify rapid reversals, pointer exit, halfway release, blur, resize and teardown. Open a deep link, refresh, move forward and back, and interrupt a transition. Check focus restoration, an inert outgoing view and immediate completion with reduced motion.
