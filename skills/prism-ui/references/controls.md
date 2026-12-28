# Buttons and gestures 13–20

[Studio](../assets/studio.html) · [Component source](../assets/interactions.js) · [Essentials](motion.md)

Start with the state the user needs to change. Give it one primary response inside a stable hit area. For bulk work prioritize progress and recovery over visual effects.

| ID and kind | Behavior | Failure and alternatives |
| --- | --- | --- |
| 13 `deck` | Cross a horizontal threshold to switch cards. | Cancel to restore. Keep vertical scrolling and previous/next buttons. Use thumbnails for a long set. |
| 14 `progress` | Generate, cancel or encode, then expose a ready download. | The demo counts drawn rows. Use real callbacks and abort signals for jobs. Show indeterminate progress without a known total. |
| 15 `magnet` | A liquid favorite button follows pointer proximity. Toggle `aria-pressed` on activation. | Allow direct taps. Keep it reversible and omit expensive filters in dense lists. |
| 16 `morph` | Expand, focus, validate and submit a small tag input in place. | Escape cancels except during composition. Four tags and fourteen UTF-16 units are demo limits. |
| 17 `save` | Block duplicate submissions and distinguish pending, saved, failed and retry. | Replace the mock timer with a real response. Keep input and ignore obsolete callbacks. |
| 18 `actions` | Group secondary commands. Focus the first item, navigate with arrows and close with Escape. | Return focus to the trigger unless an outside click moved it elsewhere. Keep primary actions visible. |
| 19 `scrub` | Raise marks beside the pointer while a range input handles steps and bounds. | Preview on input, batch heavy work per frame and persist on change. |
| 20 `hold` | Cancel on early release, exit, blur or backgrounding. | Offer a keyboard-accessible confirmation for short presses. Use only for reversible previews, never as identity or payment verification. |

## Embed a favorite button

Place `interactions.js` beside this HTML and load it once. Allow about 280 CSS pixels. The `bare` attribute hides explanatory text. Use a dark surface for the light scrubber.

```html
<prism-demo kind="magnet" bare></prism-demo>
<output id="result">Not saved</output>
<script src="./interactions.js"></script>
<script>
  const control = document.querySelector('prism-demo');
  control.addEventListener('prism-change', event => {
    const { value } = event.detail;
    document.getElementById('result').textContent = value ? 'Saved' : 'Not saved';
  });
</script>
```

Listen to bubbling `prism-change` events. Read `detail.kind` and the matching fields. Deck supplies index and label, progress supplies state (running, cancelled or ready) and ready bytes, magnet supplies a Boolean value, morph supplies tags, save supplies state (busy, error or saved), actions supplies labels, scrub supplies a value from 0 to 100 and hold supplies unlocked. Changing kind rebuilds the component and resets state.

The custom elements use Shadow DOM. Check contrast after changing `--prism-bg`, `--prism-ink` or `--prism-focus`. With a strict content security policy, move inline styles to an approved stylesheet. For existing component libraries port the state transitions and local styles, then dispose listeners on unmount.

## Verify

Double-click save, simulate failure, retry and cancel generation just before restarting it. Exercise keyboard, touch, pointer cancellation and reduced motion. Render two instances to detect leaked state. Revoke blob URLs and remove frame loops and document listeners on exit. Test offline, delayed responses and retry idempotency against your own service separately.

## Interaction credits

These studies inspired behavior. The demo code, shapes and task flows were independently implemented.

- [Progress button](https://x.com/withAnimationUI/status/2107359197511692380) and [multi-state button](https://x.com/nitishkmrk/status/2064987874685243670) informed 14.
- [Sticky control](https://x.com/mihirtwt/status/1992945773366104520) informed the droplet in 15.
- [Morphing input](https://x.com/nitishkmrk/status/2012775964887986629) informed 16.
- [Save feedback](https://x.com/dev_ya/status/1991193618787254462) informed 17.
- [Expanding actions](https://x.com/nickpyl/status/1975480622773875178) informed 18.

Examples 13, 19 and 20 were added independently.
