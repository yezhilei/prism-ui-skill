# Scroll stories and 3D products 29–36

[Lens demo](../assets/immersive.html) · [Story and orbit](../assets/immersive.js) · [Geometry and shaders](../assets/optic.js) · [Wiring](../assets/showcase.js)

| ID | Pattern | Implementation and limits |
| --- | --- | --- |
| 29 | Sticky chapters | Pin the stage inside a tall section. Allow normal scroll, chapter controls and a next button. Leave the footer reachable. |
| 30 | Parallax | Move decorative text and guides at different rates, keep controls stable and disable hit testing on decoration. Remove parallax for reduced motion. |
| 31 | Camera rail | Blend yaw, pitch and zoom by chapter. The sample rotates the object relative to a fixed camera. Use short arcs or quaternion interpolation for multiple cameras. |
| 32 | Reversible exploded view | Store each part's rest position, axis and travel. Compute rest plus offset times progress every frame. Avoid accumulation. Check intersections and clipping on the return trip. |
| 33 | Orbit | Allow desktop yaw and pitch. On touch reserve horizontal drag for rotation. Keep native vertical scroll and pinch zoom. Provide arrows and Home. Release pointer capture on cancellation. |
| 34 | Local zoom | Use a range input for projection scale. Show the percentage and reset, preserve wheel scrolling and test both endpoints. |
| 35 | Material | Update selected parts without changing glass, markings and fittings. Name swatches, draw a selection ring and expose `aria-pressed`. Reuse geometry. |
| 36 | Lighting | Vary key light direction independently of rotation. The procedural shading illustrates appearance only. Avoid claims about physical color accuracy or optics. |

## Try a scroll track

Save this file beside `immersive.js`. Test with normal scrolling and reduced motion.

```html
<!doctype html>
<html lang="en"><meta charset="utf-8">
<style>
  body { margin:0 }
  #story { height:300svh }
  #pin { position:sticky; top:0; height:100svh; display:grid; align-content:center; gap:24px }
  #sample { height:72px; width:72px; border-radius:20px; background:#1750dc }
  button { min-height:44px }
  @media (prefers-reduced-motion:reduce) {
    #story { height:auto }
    #pin { position:relative }
  }
</style>
<section id="story"><div id="pin">
  <div id="sample"></div><div><button>Start</button><button>Middle</button><button>End</button></div>
</div></section>
<script src="./immersive.js"></script>
<script>
  const root = document.querySelector('#story');
  const stage = document.querySelector('#pin');
  const sample = document.querySelector('#sample');
  const buttons = [...stage.querySelectorAll('button')];
  const track = PrismImmersive.story(root, stage, {
    count: 3,
    render({ progress, index }) {
      const distance = Math.max(0, stage.clientWidth - sample.offsetWidth);
      sample.style.transform = 'translateX(' + (distance * progress) + 'px)';
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === index));
    }
  });
  buttons.forEach((b, i) => b.onclick = () => track.go(i));
  window.addEventListener('pagehide', e => { if (!e.persisted) track.destroy() });
</script></html>
```

## Integration

1. Start with a readable document. Inspect overflow ancestors, pinned height and fixed navigation. The helper assumes a viewport scroller with a top offset of zero. Recalculate offsets and visible height for nested scrollers. Call update after layout shifts.
2. `story(root, sticky, {count, render})` renders immediately. Use at least two chapters. Progress runs from 0 to 1. Index identifies the nearest chapter, from and to identify neighbors, mix is eased weight and reduced reflects user preference. The instance provides go with a zero-based index, update, position and destroy.
3. `orbit(element, draw)` returns turn(dx,dy), reset and destroy. Add manual yaw and pitch in radians to the scroll baseline. Apply `touch-action: pan-y pinch-zoom` and `tabindex="0"`. Avoid a second gesture controller on the same target.
4. `PrismOptic.build(gl)` takes a dedicated WebGL context. Call `draw({yaw,pitch,explode,zoom,color,angle})` and dispose on teardown. Angles use radians. Explosion progress and RGB components use the unit interval. Zoom is a multiplier. Canvas 2D builds the markings. Replace geometry and materials for an actual product.
5. Use authorized assets with known scale, origin, normals and part IDs. Separate opaque and transparent passes, compress meshes and textures, cap pixel ratio and canvas dimensions. Reuse buffers, batch frame requests, pause offscreen and release GPU resources.
6. On WebGL failure or context loss show a labeled diagram. Disable unavailable controls. Rebuild resources on restoration. In reduced motion and short landscape windows replace long scrolling with direct chapter selection.

## Verify

Scroll to the end, back and into the footer. Interrupt with drag, chapter selection and resizing. Test keyboard and touch at narrow widths. If enlarged text clips, use document flow and chapter buttons. Reset material and lighting. Check context loss and restoration, fallback visibility and idle work. Report software rendering separately from physical device performance.
