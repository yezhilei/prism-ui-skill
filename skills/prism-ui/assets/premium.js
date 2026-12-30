// 调参和导出共用一个实现。构建时只提取所选场景。
function premium(root, n, zh, initial, scene, resume) {
  const host = root.host,
    life = new AbortController(),
    { signal } = life
  const $ = (s) => root.querySelector(s),
    all = (s) => [...root.querySelectorAll(s)]
  const on = (el, type, fn, opts = {}) => el.addEventListener(type, fn, { ...opts, signal })
  const t = (en, cn) => (zh ? cn : en),
    clamp = (x, a, b) => Math.min(b, Math.max(a, x))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const time = { tap: 150, state: 280, layout: 420, story: 720 },
    ease = 'cubic-bezier(.2,.7,.2,1)'
  let props = {},
    active = true,
    cleanup,
    update = () => {},
    pause = () => {},
    schema = {},
    v = {},
    reset = () => {}
  const motion = () => !reduced.matches && !v.still
  // 质量固定为 1，按实际时间求解二阶系统。正速度朝向目标。
  function spring(k = 245, c = 24, speed = 0) {
    const h = c / 2,
      d = k - h * h,
      w = Math.sqrt(Math.abs(d))
    const value = (s) =>
      1 -
      Math.exp(-h * s) *
        (d === 0
          ? 1 + (h - speed) * s
          : d > 0
            ? Math.cos(w * s) + ((h - speed) * Math.sin(w * s)) / w
            : Math.cosh(w * s) + ((h - speed) * Math.sinh(w * s)) / w)
    const frames = [0]
    for (let i = 1; i <= 480; i++) {
      const x = value(i / 60)
      frames.push(x)
      if (Math.abs(1 - x) < 0.001 && Math.abs(x - frames[i - 1]) < 0.0002) break
    }
    frames[frames.length - 1] = 1
    return { frames, ms: ((frames.length - 1) * 1000) / 60 }
  }
  function tween(el, frames, ms = time.state, options = {}) {
    el.getAnimations().forEach((a) => a.cancel())
    if (!motion() || !active || !ms) return
    return el.animate(frames, { duration: ms, easing: ease, ...options })
  }
  const line = (d) =>
    `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>`
  const style = `
 :host{display:block;container-type:inline-size;--paper:#14171c;--ink:#f5f7fa;--dim:#b7bec7;--wire:#ffffff29;--mint:#8cf7d6;--pad:clamp(14px,4cqi,30px);color-scheme:dark}
 :host([data-tone=light]){--paper:#fafbf9;--ink:#132325;--dim:#49585d;--wire:#10262530;--mint:#046b55;color-scheme:light}
 *{box-sizing:border-box} [hidden]{display:none!important}
 .prism-surface{font:500 14px/1.45 system-ui,sans-serif;background:var(--paper);color:var(--ink);overflow-wrap:anywhere;font-variant-numeric:tabular-nums;--tap:150ms;--shift:280ms;--curve:cubic-bezier(.2,.7,.2,1)}
 h2,p{margin:0}button,select,input,summary{font:inherit;color:inherit;min-width:0;max-width:100%;border:1px solid var(--wire);background:transparent;border-radius:12px;padding:0 12px;min-height:44px}
 button,summary{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;transition:background var(--tap),color var(--tap);line-height:1.25}
 button:disabled{opacity:.5;cursor:default}button:not(:disabled):active{background:var(--wire)}
 button[aria-pressed=true],.primary{color:var(--paper);background:var(--mint);border-color:transparent;font-weight:650}
 :focus-visible{outline:3px solid var(--mint);outline-offset:2px}button:focus-visible{box-shadow:0 0 0 2px var(--paper)}
 .row,.tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.spread{justify-content:space-between}
 .tools{padding:12px var(--pad);border-top:1px solid var(--wire)}.inset{padding:var(--pad)}.mono{font:600 11px/1.5 ui-monospace,monospace;letter-spacing:.1em}
 .dim,.notice{color:var(--dim);font-size:13px}.notice{margin:0 var(--pad);padding:10px 0 14px;min-height:31px}
 .sr{position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden;white-space:nowrap}
 details{border-top:1px solid var(--wire);padding:0 var(--pad) 14px}
 summary{border:none;display:flex;justify-content:space-between;min-height:52px;padding:0}summary:after{content:'+';font-size:19px;color:var(--mint)}details[open] summary:after{content:'−'}
 .controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,133px),1fr));gap:12px 20px;margin-bottom:14px}
 label{display:grid;grid-template-columns:1fr auto;align-items:center;gap:5px;font-size:13px;color:var(--dim)}
 input,select{width:100%;grid-column:1/-1;color:var(--ink);background:var(--paper);font-size:16px}
 input[type=range]{accent-color:var(--mint);padding:0;margin:0;cursor:pointer}output{color:var(--mint);font:12px monospace}
 .tools>button,.foot button{flex:auto}.foot button{font-size:13px}
 @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 `
  const tell = (msg) => {
    $('.notice').textContent = msg
  }
  function setup(css, html, fields) {
    schema = fields
    for (const [key, [, def]] of Object.entries(schema)) v[key] = def
    root.innerHTML = `<style>${style}${css}</style><section class="prism-surface"><div class="scene">${html}</div><p class="notice" role="status"></p><details open><summary>${t('Live controls', '实时调参')}</summary><div class="controls"></div><div class="row foot"><button id="reset">${t('Reset', '重置')}</button><button id="params">${t('Copy settings', '复制参数')}</button></div></details></section>`
    all('button').forEach((el) => (el.type = 'button'))
    for (const [key, [name, def, min, max, step = 1, unit = '']] of Object.entries(fields)) {
      const l = document.createElement('label'),
        options = Array.isArray(min)
      l.append(name)
      const e = document.createElement(options ? 'select' : 'input')
      if (options) for (const [id, text] of min) e.add(new Option(text, id))
      else if (typeof def === 'number') {
        e.type = unit === 'input' ? 'number' : 'range'
        e.min = min
        e.max = max
        e.step = step
        if (e.type === 'range') l.append(document.createElement('output'))
      } else {
        e.type = 'text'
        e.maxLength = 240
      }
      e.id = key
      e.setAttribute('aria-label', name)
      l.append(e)
      $('.controls').append(l)
      const valid = () => e.value.trim() && e.checkValidity()
      on(e, 'input', () => {
        if (valid()) change({ [key]: typeof def === 'number' ? +e.value : e.value }, key)
      })
      on(e, 'change', () => {
        if (!valid()) {
          sync()
          tell(t('Invalid input. Previous value restored.', '输入无效，已恢复上次的值。'))
        }
      })
    }
  }
  function sync() {
    for (const [key, [, , , , , unit]] of Object.entries(schema)) {
      const el = $('#' + key)
      if (
        el.value !== String(v[key]) &&
        !(el === root.activeElement && el.type === 'number' && el.value && +el.value === v[key])
      )
        el.value = v[key]
      const out = el.parentElement.querySelector('output')
      if (out) out.value = v[key] + (unit || '')
    }
  }
  function change(patch = {}, key = 'external') {
    const before = { ...v }
    for (const [k, [, def, min, max, step = 1]] of Object.entries(schema)) {
      const x = patch[k]
      if (x === undefined) continue
      if (Array.isArray(min)) {
        if (min.some(([id]) => id === x)) v[k] = x
      } else if (typeof def === 'number') {
        if (
          Number.isFinite(x) &&
          x >= min &&
          x <= max &&
          (step === 'any' || Math.abs((x - min) / step - Math.round((x - min) / step)) < 1e-6)
        )
          v[k] = x
      } else if (typeof x === 'string' && x.trim()) v[k] = x.slice(0, 240)
    }
    sync()
    update(key, before)
    host.prismOptions = { ...v }
    host.dispatchEvent(new CustomEvent('prism-tuned', { detail: { ...v }, bubbles: true, composed: true }))
  }
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text)
      if (!signal.aborted) tell(t('Copied', '已复制'))
    } catch {
      if (!signal.aborted) {
        const a = document.createElement('textarea')
        a.value = text
        a.style.width = '100%'
        $('.notice').replaceChildren(a)
        a.select()
      }
    }
  }
  const ctx = {
    root,
    host,
    $,
    all,
    on,
    t,
    clamp,
    line,
    setup,
    v,
    change,
    tell,
    copy,
    spring,
    tween,
    motion,
    signal,
    time,
    ease,
    get props() {
      return props
    },
    get active() {
      return active
    },
  }
  const api = scene(ctx, resume)
  if (api.snapshot) host.prismSnapshot = api.snapshot
  ;({ update, cleanup, pause = () => {}, reset = () => {} } = api)
  on($('#params'), 'click', () => copy(JSON.stringify(v, null, 2)))
  on($('#reset'), 'click', () => {
    reset()
    change(Object.fromEntries(Object.entries(schema).map(([k, a]) => [k, a[1]])), 'reset')
  })
  on(reduced, 'change', () => update('motion', { ...v }))
  let inside = true
  function visibility() {
    active = inside && !document.hidden
    pause(!active)
  }
  const io = new IntersectionObserver(([e]) => {
    inside = e.isIntersecting
    visibility()
  })
  io.observe(host)
  on(document, 'visibilitychange', visibility)
  host.prismUpdate = (next) => {
    const prev = props
    props = next || {}
    $('.prism-surface').inert = !!(props.busy || props.disabled)
    $('.prism-surface').setAttribute('aria-busy', String(!!props.busy))
    $('details').hidden = !!props.compact
    if (props.label) $('.prism-surface').setAttribute('aria-label', props.label)
    if (props.settings !== prev.settings && props.settings) change(props.settings)
    api.receive?.(props, prev)
  }
  host.prismSet = change
  change(initial, 'init')
  return () => {
    life.abort()
    io.disconnect()
    cleanup?.()
    all('*').forEach((e) => e.getAnimations().forEach((a) => a.cancel()))
    delete host.prismSet
    delete host.prismUpdate
    delete host.prismSnapshot
    delete host.prismOptions
    root.replaceChildren()
  }
}
function scene43(ctx, resume) {
  const { $, all, on, t, setup, v, signal, change, line, clamp, tell } = ctx
  const names = [t('Explore', '探索'), t('Library', '图库'), t('Saved', '收藏')]
  const icons = [
    'M12 2a10 10 0 1 0 .01 0M16 8l-2.5 5.5L8 16l2.5-5.5Z',
    'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01',
    'M6 4h12v17l-6-4-6 4Z',
  ]
  // 可复制的背景切片，在玻璃边缘放大并用渐变蒙版衔接。
  let landscape = '<svg viewBox="0 0 880 390" preserveAspectRatio="none" aria-hidden="true">'
  for (let j = 0; j < 7; j++) {
    const ridge = (x) =>
      128 +
      j * 33 +
      Math.sin(x / 130 + j * 0.55) * 47 +
      Math.cos(x / 57 + j * 0.33) * 15 +
      Math.cos(x / 17 + j) * 3 +
      Math.sin(x * 0.27 + j) * 0.54
    let path = 'M0 400'
    for (let i = 0; i <= 880; i += 3) path += 'L' + i + ' ' + ridge(i).toFixed(1)
    landscape += `<path d="${path}V400Z" fill="${['#e18d63', '#b75f44', '#793b36', '#503237', '#273138', '#162a30', '#0b1e26'][j]}"/>`
  }
  landscape += '</svg>'
  setup(
    `
 .vista{height:clamp(310px,55cqi,410px);position:relative;overflow:hidden;isolation:isolate;color:#241f21}
 .sky{position:absolute;inset:0;background:radial-gradient(circle at 72% 20%,#ffefce 0 clamp(22px,5cqi,42px),transparent calc(clamp(22px,5cqi,42px) + 1px)),linear-gradient(#f6b976,#ffda96 50%,#ea8348);pointer-events:none}.sky svg{width:100%;height:100%}
 .vista:not([data-bg=sunset]) .sky svg{display:none}.vista[data-bg=paper] .sky{background:#fff}
 .vista[data-bg=ink] .sky{background:#06080c}.vista[data-bg=ink]{color:white}
 .vista[data-bg=grid] .sky{background:repeating-linear-gradient(116deg,#181b21 0 19px,#faf9f3 19px 38px)}
 .caption{position:absolute;top:22px;left:var(--pad);max-width:80%}.caption h2{font-size:clamp(29px,6cqi,48px);letter-spacing:-.045em;line-height:1.22;margin-top:6px}
 [data-bg=grid] .caption{background:#faf9f3;padding:8px}
 .glass{position:absolute;isolation:isolate;display:flex;gap:2px;align-items:center;padding:7px;border-radius:var(--r);max-width:calc(100% - 16px);background:rgb(15 23 35 / .14);color:white;box-shadow:inset 0 1.5px 1px #fffd,inset 1px 0 1px #fff6,inset 0 -2px 4px #0005,0 12px 28px #0003,0 2px 4px #0002}
 .lens,.veil{position:absolute;inset:0;pointer-events:none;border-radius:inherit;overflow:hidden;z-index:-1}
 .lens{mask-image:linear-gradient(#000,transparent 29% 71%,#000)}.lens .sky{transform:scale(var(--zoom));transform-origin:var(--origin)}
 .veil{background:radial-gradient(ellipse at var(--shine) -15%,#fff5,transparent 44%),rgb(6 13 25 / var(--alpha));box-shadow:inset 0 0 0 1px #ffffff75,inset 0 -4px 10px #fff2;backdrop-filter:blur(var(--blur)) saturate(1.35)}
 .glass button{color:inherit;border:0;min-width:44px;padding:0 9px;height:52px;border-radius:max(8px,calc(var(--r) - 6px));text-shadow:0 1px 3px #0009}
 .glass button[aria-pressed=true]{background:#fffc;color:#18202b;text-shadow:none;box-shadow:0 1px 4px #0003}
 .glass button:focus-visible{outline-color:#1edebb;outline-offset:-3px;box-shadow:inset 0 0 0 2px #10202f}
 .glass button svg{flex:none}.grip{touch-action:none;cursor:grab}.grip:active{cursor:grabbing}
 .glass.solid{background:#142335}.solid .veil,.solid .lens{display:none}
 @container(max-width:445px){.glass button:not([aria-pressed=true]) span{display:none}.glass button{padding:0 6px}}
 @container(max-width:279px){.glass span{display:none}}
 `,
    `<div class="vista"><div class="sky">${landscape}</div><div class="caption"><div class="mono">PRISM / 0<b></b></div><h2></h2></div>
 <nav class="glass" aria-label="${t('Collection', '作品集')}"><div class="lens"><div class="sky">${landscape}</div></div><div class="veil"></div><button class="grip" aria-label="${t('Drag or use arrows. Home to center', '拖动或按方向键，Home 复位')}">${line('M9 6h.1M15 6h.1M9 12h.1M15 12h.1M9 18h.1M15 18h.1')}</button>${names.map((a, i) => `<button class="tab" aria-label="${a}">${line(icons[i])}<span>${a}</span></button>`).join('')}</nav></div>`,
    {
      scene: [
        t('Backdrop', '背景'),
        'sunset',
        [
          ['sunset', t('Dusk', '暮色')],
          ['paper', t('White', '纯白')],
          ['ink', t('Black', '纯黑')],
          ['grid', t('Stripes', '条纹')],
        ],
      ],
      material: [
        t('Material', '材质'),
        'clear',
        [
          ['clear', t('Crystal', '水晶')],
          ['smoke', t('Smoke', '烟灰')],
          ['solid', t('Opaque', '不透明')],
        ],
      ],
      opacity: [t('Opacity', '不透明度'), 48, 20, 95, 1, '%'],
      blur: [t('Blur', '模糊'), 9, 0, 24, 1, 'px'],
      bend: [t('Refraction', '折射'), 11, 0, 32, 1, '%'],
      round: [t('Radius', '圆角'), 30, 10, 38, 1, 'px'],
    },
  )
  const box = $('.vista'),
    bar = $('.glass'),
    grip = $('.grip'),
    sample = $('.lens .sky'),
    pref = matchMedia('(prefers-reduced-transparency: reduce)'),
    contrast = matchMedia('(forced-colors: active)')
  let x = resume?.x ?? 0.5,
    y = resume?.y ?? 0.68,
    drag,
    tab = resume?.tab ?? 0
  function place() {
    const w = box.clientWidth,
      h = box.clientHeight,
      dx = Math.max(0, w - bar.offsetWidth - 16),
      dy = h - bar.offsetHeight - 16
    const l = 8 + x * dx,
      u = 8 + y * dy
    Object.assign(bar.style, { left: l + 'px', top: u + 'px' })
    Object.assign(sample.style, { width: w + 'px', height: h + 'px', left: -l + 'px', top: -u + 'px' })
    bar.style.setProperty('--origin', l + bar.offsetWidth / 2 + 'px ' + (u + bar.offsetHeight / 2) + 'px')
    bar.style.setProperty('--shine', 85 - 70 * x + '%')
  }
  function select(i) {
    tab = i
    all('.tab').forEach((b, j) => (b.ariaPressed = String(i === j)))
    $('.caption b').textContent = i + 1
    $('h2').textContent = [
      t('Last light', '日落之前'),
      t('Field notes', '山野手记'),
      t('Quiet places', '静谧之地'),
    ][i]
    place()
  }
  all('.tab').forEach((b, i) =>
    on(b, 'click', () => {
      select(i)
      ctx.props.onValueChange?.(i)
      if (Number.isInteger(ctx.props.value) && names[ctx.props.value]) select(ctx.props.value)
    }),
  )
  function stop(cancel) {
    if (!drag) return
    const d = drag
    drag = null
    if (cancel) {
      x = d.x
      y = d.y
      place()
    }
    if (grip.hasPointerCapture(d.id)) grip.releasePointerCapture(d.id)
  }
  on(grip, 'pointerdown', (e) => {
    if (!e.isPrimary || e.button) return
    grip.setPointerCapture(e.pointerId)
    drag = { id: e.pointerId, x, y, a: e.clientX, b: e.clientY }
  })
  on(grip, 'pointermove', (e) => {
    if (drag?.id !== e.pointerId) return
    x = clamp(drag.x + (e.clientX - drag.a) / Math.max(1, box.clientWidth - bar.offsetWidth - 16), 0, 1)
    y = clamp(drag.y + (e.clientY - drag.b) / (box.clientHeight - bar.offsetHeight - 16), 0, 1)
    place()
  })
  on(grip, 'pointerup', () => stop(false))
  on(grip, 'lostpointercapture', () => stop(true))
  on(grip, 'keydown', (e) => {
    if (
      !['Home', 'Escape', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' '].includes(e.key)
    )
      return
    e.preventDefault()
    if (e.key === 'Escape') return stop(true)
    if (e.key.startsWith('Arrow')) {
      x = clamp(x + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0) * 0.1, 0, 1)
      y = clamp(y + (e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0) * 0.1, 0, 1)
    } else {
      x = 0.5
      y = 0.68
    }
    place()
  })
  function update() {
    const solid = pref.matches || contrast.matches || v.material === 'solid',
      basic =
        !CSS.supports('backdrop-filter', 'blur(1px)') ||
        !CSS.supports('mask-image', 'linear-gradient(red,blue)') ||
        navigator.deviceMemory <= 2 ||
        !v.bend
    box.dataset.bg = v.scene
    bar.classList.toggle('solid', solid)
    $('.lens').hidden = basic
    for (const [k, val] of Object.entries({
      r: v.round + 'px',
      alpha:
        Math.max(v.scene === 'paper' || v.scene === 'grid' ? 0.59 : 0.39, v.opacity / 100) +
        (v.material === 'smoke' ? 0.15 : 0),
      zoom: 1 + v.bend / 100,
      blur: (basic ? Math.min(6, v.blur) : v.blur) + 'px',
    }))
      bar.style.setProperty('--' + k, val)
    tell(
      (solid
        ? t('Opaque', '不透明')
        : basic
          ? t('Basic glass', '基础玻璃')
          : t('Simulated refraction', '折射近似')) +
        t(' · Drag the grip or use arrow keys', ' · 拖动左侧手柄或使用方向键'),
    )
    select(tab)
  }
  on(window, 'blur', () => stop(true))
  const ro = new ResizeObserver(place)
  ro.observe(box)
  ro.observe(bar)
  on(pref, 'change', update)
  on(contrast, 'change', update)
  return {
    update,
    pause(off) {
      if (off) stop(true)
    },
    reset() {
      stop(true)
      x = 0.5
      y = 0.68
      tab = 0
    },
    snapshot: () => ({ tab, x: drag?.x ?? x, y: drag?.y ?? y }),
    cleanup: () => ro.disconnect(),
    receive(p) {
      if (Number.isInteger(p.value) && names[p.value]) select(p.value)
    },
  }
}
function scene44(ctx) {
  const { $, on, t, v, setup, change, tell, tween, clamp } = ctx
  const unit = t('Format', '单位')
  setup(
    `
 .metric{padding:var(--pad);background:linear-gradient(145deg,#73e6b00b,transparent)}
 .readout{margin:18px 0 0;display:flex;align-items:center;height:88px;overflow:clip;white-space:nowrap}
 .digits{display:flex;flex:none;font:540 64px/1.18 system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.03em;transform-origin:left center}
 .slot{position:relative;overflow:hidden;display:block}.slot i{display:block;font-style:normal}.slot i:first-child:not(:last-child){position:absolute;inset:0}
 .chart{display:block;width:100%;height:99px;color:var(--mint)}.metric .mono{color:var(--mint)}
 .metric h2{font-size:16px;font-weight:550}.metric .stamp{display:flex;justify-content:space-between;font-size:12px;color:var(--dim)}
 `,
    `<div class="metric"><div class="row spread"><h2></h2><div class="mono">● ${t('SAMPLE', '模拟数据')}</div></div>
 <div class="readout"><div class="digits" aria-hidden="true"></div><div class="sr" aria-live="polite" aria-atomic="true"></div></div>
 <svg aria-hidden="true" class="chart" viewBox="0 0 460 100" preserveAspectRatio="none"><defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".24"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path d="M0 25h460M0 50h460M0 75h460" stroke="currentColor" opacity=".18" stroke-dasharray="3 5"/><path class="area" fill="url(#wash)"/><path class="trend" stroke="currentColor" stroke-width="2" fill="none" vector-effect="non-scaling-stroke"/></svg>
 <div class="stamp"><span>${t('Last 24 values', '最近 24 次')}</span><span>${t('Now', '当前')}</span></div></div><div class="tools"><button id="minus">− 100</button><button id="plus">+ 100</button><button class="primary" id="tick">${t('Next sample', '下一笔')}</button></div>`,
    {
      target: [
        t('Value (1 = 100%)', '数值（1 为 100%）'),
        28419.95,
        -999999999999999,
        999999999999999,
        'any',
        'input',
      ],
      unit: [
        unit,
        t('USD', 'CNY'),
        ['USD', 'CNY', 'EUR', 'decimal', 'percent'].map((x, i) => [
          x,
          [x, x, x, t('Decimal', '数值'), t('Percent', '百分比')][i],
        ]),
      ],
      locale: [
        t('Locale', '地区'),
        zhLocale(),
        ['zh-CN', 'en-US', 'de-DE', 'fr-FR', 'ja-JP', 'hi-IN'].map((x) => [x, x]),
      ],
      precision: [t('Fraction digits', '小数位'), 2, 0, 6],
      direction: [
        t('Direction', '方向'),
        'auto',
        [
          ['auto', t('Automatic', '自动')],
          ['up', t('Up', '向上')],
          ['down', t('Down', '向下')],
        ],
      ],
      speed: [t('Duration', '时长'), 420, 0, 1200, 20, 'ms'],
    },
  )
  function zhLocale() {
    return t('en-US', 'zh-CN')
  }
  const digits = $('.digits'),
    chart = $('.trend')
  let last,
    old = {},
    data = [],
    raf = 0,
    step = 0
  function fit() {
    digits.style.transform =
      'scale(' + Math.min(1, $('.readout').clientWidth / Math.max(1, digits.scrollWidth)) + ')'
  }
  function draw() {
    raf = 0
    const x = ctx.props.value ?? v.target,
      currency = v.unit.length === 3
    if (!Number.isFinite(x)) {
      tell(t('Expected a finite number', '请输入有效数字'))
      return
    }
    const fmt = new Intl.NumberFormat(v.locale, {
      style: currency ? 'currency' : v.unit,
      currency: currency ? v.unit : undefined,
      minimumFractionDigits: v.precision,
      maximumFractionDigits: v.precision,
    })
    const parts = fmt.formatToParts(x),
      next = {},
      dir = v.direction === 'auto' ? (x < last ? -1 : 1) : v.direction === 'up' ? 1 : -1
    let places = parts.filter((p) => p.type === 'integer').reduce((a, b) => a + b.value.length, 0),
      frac = 0
    digits.replaceChildren()
    for (const { type, value } of parts)
      for (const ch of value) {
        const key = type === 'integer' ? 'i' + --places : type === 'fraction' ? 'f' + frac++ : null
        const slot = document.createElement('span')
        slot.className = 'slot'
        digits.append(slot)
        const item = document.createElement('i')
        item.textContent = ch
        if (key && old[key] != null && old[key] !== ch && ctx.motion() && v.speed) {
          const prev = item.cloneNode()
          prev.textContent = old[key]
          slot.append(prev, item)
          tween(
            prev,
            [{ transform: 'translateY(0px)' }, { transform: 'translateY(' + -dir * 105 + '%)' }],
            v.speed,
            { fill: 'forwards' },
          )
          tween(
            item,
            [{ transform: 'translateY(' + dir * 105 + '%)' }, { transform: 'translateY(0px)' }],
            v.speed,
          )
          prev.getAnimations()[0]?.addEventListener('finish', () => prev.remove(), { once: true })
          if (!prev.getAnimations().length) prev.remove()
        } else slot.append(item)
        if (key) next[key] = ch
      }
    old = next
    if ($('.sr').textContent !== fmt.format(x)) $('.sr').textContent = fmt.format(x)
    fit()
    if (!data.length && ctx.props.value === undefined)
      data = [
        0.55, 0.53, 0.61, 0.68, 0.65, 0.64, 0.74, 0.69, 0.79, 0.8, 0.75, 0.62, 0.67, 0.69, 0.75, 0.83, 0.91,
        0.85, 0.83, 0.96, 0.89, 0.95, 0.98,
      ].map((i) => i * x)
    if (!data.length || x !== last) {
      data.push(x)
      data = data.slice(-24)
    }
    const low = Math.min(...data),
      range = Math.max(...data) - low || 1
    const d = data
      .map(
        (a, i) =>
          (i ? 'L' : 'M') + (24 - data.length + i) * 20 + ' ' + (91 - (80 * (a - low)) / range).toFixed(2),
      )
      .join('')
    chart.setAttribute('d', d)
    $('.area').setAttribute('d', d + 'V100H' + (24 - data.length) * 20 + 'Z')
    last = x
    const live = ctx.props.value !== undefined
    $('.mono').textContent = live ? t('● CONNECTED', '● 外部数据') : t('● SAMPLE', '● 模拟数据')
    $('h2').textContent =
      ctx.props.label || (currency ? t('Net revenue', '净收入') : t('Current reading', '当前指标'))
    $('#target').disabled = live
    $('.tools').hidden = live
    tell(
      live
        ? t('Value supplied by host', '数值由应用提供')
        : t('Try 999.99 → 1,000 or enter a negative value.', '试试从 999.99 进位到 1,000，或输入负数。'),
    )
  }
  function update(key, before) {
    if (key === 'reset') {
      data = []
      step = 0
    }
    if (key === 'target') ctx.props.onValueChange?.(v.target)
    if (!raf) raf = requestAnimationFrame(draw)
  }
  const ro = new ResizeObserver(fit)
  ro.observe($('.readout'))
  function add(x) {
    change(
      { target: clamp(Number((v.target + x).toFixed(6)), -999999999999999, 999999999999999) },
      'target',
    )
  }
  on($('#plus'), 'click', () => add(100))
  on($('#minus'), 'click', () => add(-100))
  on($('#tick'), 'click', () => add([1580.05, -312.47, 2400, 767.93, -920][step++ % 5]))
  return {
    update,
    receive(p, prev) {
      if ((prev.value === undefined) !== (p.value === undefined)) data = []
      if (prev.value !== p.value || p.label !== prev.label) update()
    },
    cleanup() {
      cancelAnimationFrame(raf)
      ro.disconnect()
    },
  }
}
function scene45(ctx, resume) {
  const { $, all, on, t, setup, v, tell, spring, tween, signal, clamp, line } = ctx
  setup(
    `
 .board{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));padding:var(--pad);gap:var(--gap);align-items:start;max-height:420px;overflow:auto}
 .board.single{grid-template-columns:1fr}.lane{min-height:165px;display:grid;align-content:start;gap:var(--gap);padding:4px}
 h2{font-size:14px;display:flex;align-items:center;justify-content:space-between;gap:5px;margin-bottom:6px}h2 b{color:var(--dim);font-weight:400}
 .ticket,.gap{min-height:var(--size);border-radius:12px;box-sizing:border-box}
 .ticket{position:relative;display:flex;align-items:center;border:1px solid var(--wire);background:color-mix(in srgb,var(--paper) 93%,var(--mint));padding:6px 8px 6px 0;gap:2px;min-width:0}
 .ticket .mono{color:var(--mint);font-size:10px;letter-spacing:.04em}
 .ticket button{flex:none;width:44px;cursor:grab;border:0;padding:0;touch-action:none;user-select:none;color:var(--dim);-webkit-touch-callout:none}
 .ticket button:hover{color:var(--mint)}.ticket strong{display:block;line-height:1.34;font-weight:560;margin-top:3px}
 .gap{background:color-mix(in srgb,var(--mint) 9%,transparent);border:1px dashed var(--mint)}
 .ghost{position:fixed;pointer-events:none;z-index:80;box-shadow:0 15px 36px #0005;opacity:1;rotate:-2deg;border-color:var(--mint)}
 
 .board[aria-busy=true]{opacity:.68}
 @container(max-width:480px){.board{padding:10px 6px}.ticket:not(.single .ticket){align-items:flex-start;flex-direction:column;padding:0 6px 8px}.ticket:not(.single .ticket) button{margin-left:-5px}.ticket strong{font-size:13px}.lane{min-width:0}}
 `,
    `<div class="board"></div><div class="tools"><button id="fail" aria-pressed="false">${t('Fail next save', '模拟下次失败')}</button><button id="cancel" hidden>${t('Cancel', '取消')}</button></div>`,
    {
      layout: [
        t('Layout', '布局'),
        'board',
        [
          ['board', t('Two columns', '双列')],
          ['list', t('One list', '单列')],
        ],
      ],
      size: [t('Card height', '最小卡高'), 88, 64, 160, 4, 'px'],
      gap: [t('Gap', '间距'), 12, 4, 28, 2, 'px'],
      stiffness: [t('Stiffness', '刚度'), 245, 80, 480, 5],
      damping: [t('Damping', '阻尼'), 24, 6, 48],
    },
  )
  const board = $('.board'),
    fail = $('#fail'),
    cancel = $('#cancel')
  const seed = () =>
    [
      t('Map the journey', '梳理用户旅程'),
      t('Check contrast', '检查对比度'),
      t('Review copy', '核对文案'),
      t('Draw icons', '绘制图标'),
      t('Ship tokens', '发布变量'),
    ].map((title, i) => ({ id: 'P-' + (31 + i), title, lane: i > 2 ? 1 : 0 }))
  let savingId,
    rows = seed(),
    draft,
    drag,
    hold,
    timer,
    job,
    scroll = 0,
    failNext = false
  // 使用新语言的标题，只还原已提交的顺序和分列。
  if (resume) {
    const localized = new Map(rows.map((row) => [row.id, row]))
    if (resume.order.length === localized.size && resume.order.every(({ id }) => localized.has(id)))
      rows = resume.order.map(({ id, lane }) => ({ ...localized.get(id), lane }))
    failNext = resume.failNext
    fail.ariaPressed = String(failNext)
  }
  const lane = (r) => (v.layout === 'list' ? 0 : r.lane)
  const message = () =>
    tell(
      t(
        'Hold a grip to drag or focus it and press arrow keys.',
        '长按手柄拖动，或聚焦手柄后用方向键移动。',
      ),
    )
  const card = (id) => all('.board .ticket').find((e) => e.dataset.id === id)
  const focus = (id) => card(id)?.querySelector('button').focus({ preventScroll: true })
  function draw(items = rows) {
    board.classList.toggle('single', v.layout === 'list')
    board.replaceChildren()
    for (let j = 0; j < (v.layout === 'list' ? 1 : 2); j++) {
      const col = document.createElement('section')
      col.className = 'lane'
      col.dataset.lane = j
      const list = items.filter((r) => lane(r) === j)
      col.innerHTML = `<h2>${v.layout === 'list' ? t('Release plan', '发布计划') : j ? t('In review', '审核中') : t('To do', '待处理')}<b>${list.length}</b></h2>`
      if (!list.length)
        col.insertAdjacentHTML('beforeend', `<p class="dim">${t('Drop here', '放到这里')}</p>`)
      for (const r of list) {
        const e = document.createElement('div')
        e.dataset.id = r.id
        if (drag?.id === r.id) {
          e.className = 'gap'
          e.style.height = drag.h + 'px'
        } else {
          e.className = 'ticket'
          e.innerHTML = `<button type="button" aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight">${line('M8 5h.5M15 5h.5M8 12h.5M15 12h.5M8 19h.5M15 19h.5')}</button><div><span class="mono"></span><strong></strong></div>`
          e.querySelector('.mono').textContent = r.id
          e.querySelector('strong').textContent = r.title
          e.querySelector('button').ariaLabel = t('Move ', '移动 ') + r.title
        }
        col.append(e)
      }
      board.append(col)
    }
  }
  function rects() {
    return new Map(all('.board .ticket').map((e) => [e.dataset.id, e.getBoundingClientRect()]))
  }
  function shift(map) {
    if (!ctx.motion()) return
    const curve = spring(v.stiffness, v.damping)
    const positions = rects()
    for (const [id, r] of positions) {
      const b = map.get(id)
      if (!b || Math.abs(b.left - r.left) + Math.abs(b.top - r.top) < 1) continue
      tween(
        card(id),
        curve.frames.map((x) => ({
          transform: `translate(${(b.left - r.left) * (1 - x)}px,${(b.top - r.top) * (1 - x)}px)`,
        })),
        curve.ms,
        { easing: 'linear' },
      )
    }
  }
  function propose(id, to, index) {
    const item = rows.find((r) => r.id === id),
      rest = rows.filter((r) => r.id !== id),
      list = rest.filter((r) => lane(r) === to)
    const pos = list[index]
      ? rest.indexOf(list[index])
      : list.length
        ? rest.indexOf(list.at(-1)) + 1
        : rest.length
    rest.splice(pos, 0, { ...item, lane: v.layout === 'list' ? item.lane : to })
    return rest
  }
  function abort() {
    job?.abort()
    job = null
    cancel.hidden = true
    board.ariaBusy = 'false'
  }
  async function commit(next, id, from) {
    if (job) return
    const old = rows,
      request = new AbortController()
    job = request
    savingId = id
    board.ariaBusy = 'true'
    cancel.hidden = false
    draw(next)
    shift(from)
    focus(id)
    tell(t('Saving…', '正在保存…'))
    try {
      if (ctx.props.commit)
        await ctx.props.commit(
          next.map((r) => ({ ...r })),
          request.signal,
        )
      else if (failNext) {
        failNext = false
        fail.ariaPressed = 'false'
        throw new Error('Demo rejection')
      }
      if (request.signal.aborted) return
      if (ctx.props.value === undefined) rows = next
      else draw(rows)
      ctx.props.onValueChange?.(next)
      tell(ctx.props.commit ? t('Saved', '已保存') : t('Local order updated', '本地顺序已更新'))
    } catch (err) {
      if (request.signal.aborted) return
      const prev = rects()
      rows = old
      draw()
      shift(prev)
      tell(t('Save failed. Order restored. Try again.', '保存失败，已恢复顺序，请重试。'))
      ctx.props.onError?.(err)
    } finally {
      if (job === request) {
        abort()
        focus(id)
      }
    }
  }
  function end(ok = false) {
    clearTimeout(timer)
    hold = null
    cancelAnimationFrame(scroll)
    scroll = 0
    if (!drag) return
    const { id, ghost, pid, valid } = drag,
      from = rects()
    from.set(id, ghost.getBoundingClientRect())
    ghost.remove()
    drag = null
    if (board.hasPointerCapture(pid)) board.releasePointerCapture(pid)
    if (
      ok &&
      valid &&
      draft !== rows &&
      draft.some((item, i) => item.id !== rows[i].id || item.lane !== rows[i].lane)
    )
      commit(draft, id, from)
    else {
      draw()
      shift(from)
      focus(id)
      message()
    }
  }
  function hit() {
    if (!drag) return
    const { x, y, id, ghost, dx, dy } = drag
    ghost.style.left = x - dx + 'px'
    ghost.style.top = y - dy + 'px'
    const r = board.getBoundingClientRect(),
      cols = all('.lane')
    drag.valid = x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
    if (!drag.valid) return
    const to = cols.length === 2 && x > r.left + r.width / 2 ? 1 : 0
    const boxes = [...cols[to].querySelectorAll('.ticket')]
    const i = boxes.filter(
      (el) => y > r.top + board.clientTop + el.offsetTop - board.scrollTop + el.offsetHeight / 2,
    ).length
    const loc = to + ':' + i
    if (loc === drag.last) return
    drag.last = loc
    const from = rects()
    draft = propose(id, to, i)
    draw(draft)
    shift(from)
  }
  function auto() {
    scroll = 0
    if (!drag) return
    const r = board.getBoundingClientRect(),
      y = drag.y,
      delta = y < r.top + 32 ? -8 : y > r.bottom - 32 ? 8 : 0
    if (delta && drag.valid) {
      const before = board.scrollTop
      board.scrollTop += delta
      if (before !== board.scrollTop) {
        hit()
        scroll = requestAnimationFrame(auto)
      }
    }
  }
  on(board, 'pointerdown', (e) => {
    const b = e.target.closest('button')
    if (!b || !e.isPrimary || e.button || job || drag || ctx.props.busy || ctx.props.disabled) return
    const el = b.parentElement,
      id = el.dataset.id,
      pid = e.pointerId,
      x = e.clientX,
      y = e.clientY
    hold = { pid, x, y }
    const lift = () => {
      if (!hold || !el.isConnected) return
      const r = el.getBoundingClientRect(),
        ghost = el.cloneNode(true)
      ghost.classList.add('ghost')
      ghost.style.width = r.width + 'px'
      ghost.setAttribute('aria-hidden', 'true')
      ghost.inert = true
      board.setPointerCapture(pid)
      drag = { pid, id, x, y, ghost, dx: x - r.left, dy: y - r.top, h: r.height }
      draft = rows
      hold = null
      $('.scene').append(ghost)
      drag.last =
        lane(rows.find((a) => a.id === id)) +
        ':' +
        [...el.parentElement.querySelectorAll('.ticket')].indexOf(el)
      draw()
      hit()
      tell(t('Release inside the board. Esc cancels.', '在看板内松手，按 Esc 取消。'))
    }
    if (e.pointerType === 'touch') timer = setTimeout(lift, 270)
    else lift()
  })
  on(window, 'pointermove', (e) => {
    if (hold?.pid === e.pointerId && Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 9) end()
    if (drag?.pid === e.pointerId) {
      drag.x = e.clientX
      drag.y = e.clientY
      hit()
      if (!scroll) auto()
    }
  })
  on(window, 'scroll', hit, { capture: true, passive: true })
  on(window, 'pointerup', (e) => {
    if (drag?.pid === e.pointerId) {
      drag.x = e.clientX
      drag.y = e.clientY
      hit()
      end(true)
    } else if (hold?.pid === e.pointerId) end()
  })
  for (const type of ['pointercancel', 'lostpointercapture'])
    on(board, type, (e) => {
      if (drag?.pid === e.pointerId || hold?.pid === e.pointerId) end()
    })
  on(window, 'blur', () => end())
  function undo() {
    end()
    if (job) {
      const id = savingId
      abort()
      draw()
      focus(id)
      tell(t('Cancelled. Order restored.', '已取消，顺序已还原。'))
    }
  }
  on(window, 'keydown', (e) => {
    if (e.key === 'Escape' && (drag || hold || (job && ctx.root.activeElement))) undo()
  })
  on(board, 'keydown', (e) => {
    if (!e.key.startsWith('Arrow') || job || drag || !e.target.matches('button')) return
    e.preventDefault()
    const id = e.target.parentElement.dataset.id,
      r = rows.find((r) => r.id === id),
      j = lane(r),
      others = rows.filter((r) => lane(r) === j),
      i = others.indexOf(r)
    const to = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? 0 : j
    if (to === 1 && v.layout === 'list') return
    const pos = i + (e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0)
    if (to === j && (pos === i || pos < 0 || pos >= others.length)) return
    commit(propose(id, to, pos), id, rects())
  })
  on(cancel, 'click', undo)
  on(fail, 'click', () => {
    failNext = !failNext
    fail.ariaPressed = String(failNext)
  })
  return {
    pause(off) {
      if (off) end()
    },
    update() {
      undo()
      board.style.position = 'relative'
      board.style.setProperty('--gap', v.gap + 'px')
      $('.scene').style.setProperty('--size', v.size + 'px')
      draw()
      message()
    },
    snapshot: () =>
      ctx.props.value === undefined && !ctx.props.commit
        ? { order: rows.map(({ id, lane }) => ({ id, lane })), failNext }
        : undefined,
    receive(p, prev) {
      fail.hidden = !!p.commit
      if (p.value !== prev.value && p.value !== undefined) {
        if (
          !Array.isArray(p.value) ||
          !p.value.every(
            (r) =>
              r &&
              typeof r.id === 'string' &&
              r.id &&
              typeof r.title === 'string' &&
              [0, 1].includes(r.lane),
          ) ||
          new Set(p.value.map((r) => r.id)).size !== p.value.length
        ) {
          tell(t('Check unique IDs and lanes', '请检查唯一 ID 和分列'))
          return
        }
        undo()
        rows = p.value.map((r) => ({ ...r }))
        draw()
      }
    },
    reset() {
      if (ctx.props.value === undefined) rows = seed()
      failNext = false
      fail.ariaPressed = 'false'
    },
    cleanup() {
      abort()
      clearTimeout(timer)
      cancelAnimationFrame(scroll)
      drag?.ghost.remove()
    },
  }
}
function scene46(ctx, resume) {
  const { $, all, on, t, v, setup, tell, change, tween, time, signal } = ctx
  let lines = ''
  for (let i = 0; i < 52; i++)
    lines += `<path d="M-40 ${240 + i * 3}C230 ${60 + i * 7} 272 ${475 - i * 7} 570 ${140 + i * 5}S790 ${185 + i * 3} 1040 ${60 - i * 3}"/>`
  setup(
    `
 .hero{position:relative;isolation:isolate;background:#0c191e;color:#eff9f5;overflow:hidden;padding:clamp(22px,6cqi,54px);min-height:340px}
 .field{position:absolute;inset:0;z-index:-1;pointer-events:none;mask-image:linear-gradient(110deg,transparent 10%,black 90%)}
 .field svg{width:100%;height:100%}
 .hero .mono{color:#a5eacd}.hero h2{font-size:clamp(33px,7.8cqi,77px);line-height:1.12;letter-spacing:-.05em;font-weight:540;max-width:14ch;margin:32px 0 16px;text-wrap:balance;word-break:normal}
 .hero h2:lang(zh-CN){letter-spacing:-.035em;max-width:9em}
 .hero p{font-size:clamp(14px,2cqi,17px);color:#d7e4e4;max-width:34ch;line-height:1.65}
 .hero button{border-radius:28px;padding-inline:20px;background:#b4f5dd;color:#10211f;font-weight:640;margin:22px 0 0}
 .hero button:focus-visible{outline-color:white}.unit{display:inline-block;max-width:100%;white-space:pre-wrap;overflow-wrap:anywhere}
 .story{margin-top:14px}
 `,
    `<article class="hero"><div class="field" aria-hidden="true"><svg viewBox="0 0 920 400" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#94edd7" stroke-width="1">${lines}</svg></div><div class="mono">PRISM　 /　 FIELD NOTES　 06</div><h2></h2><p class="intro">${t('A field guide to the rhythms of light, water and wind.', '一本关于光、水和风的田野观察手册。')}</p><button id="read" aria-expanded="false">${t('Read the story', '开始阅读')}　↗</button><p class="story" hidden>${t('06:20 · The first light reaches the ridge. Ripples carry it across the lake.', '06:20 · 晨光越过山脊，涟漪把它带向湖心。')}</p></article><div class="tools"><button id="replay">${t('Replay', '重播')}</button><button id="pause"></button><button id="stillBtn">${t('No motion', '无动画')}</button></div>`,
    {
      headline: [t('Heading', '标题'), t('The shape of silence.', '听见风的形状。')],
      split: [
        t('Group by', '分组'),
        'word',
        [
          ['char', t('Character', '逐字')],
          ['word', t('Word', '逐词')],
          ['line', t('Line', '逐行')],
        ],
      ],
      direction: [
        t('Enter from', '入场方向'),
        'bottom',
        [
          ['bottom', t('Below', '下')],
          ['left', t('Left', '左')],
          ['top', t('Above', '上')],
        ],
      ],
      delay: [t('Stagger', '间隔'), 55, 0, 140, 5, 'ms'],
      blur: [t('Blur', '模糊'), 3, 0, 8, 1, 'px'],
      speed: [t('Duration', '时长'), time.story, 200, 1300, 20, 'ms'],
      intensity: [t('Ambient light', '背景强度'), 54, 0, 100, 1, '%'],
      loop: [
        t('Loop', '循环'),
        'off',
        [
          ['off', t('Off', '关闭')],
          ['on', t('On', '开启')],
        ],
      ],
      motionMode: [
        t('Motion', '动效'),
        'on',
        [
          ['off', t('Off', '关闭')],
          ['on', t('On', '开启')],
        ],
      ],
    },
  )
  if (resume?.open) {
    $('.story').hidden = false
    $('#read').ariaExpanded = 'true'
  }
  let stopped = resume?.stopped ?? false,
    animations = [],
    ambient,
    timer,
    width = 0
  const title = $('h2'),
    bg = $('.field')
  function stop() {
    clearTimeout(timer)
    animations.forEach((a) => a.cancel())
    animations = []
    ambient?.cancel()
    ambient = null
  }
  function visible() {
    clearTimeout(timer)
    const paused = stopped || !ctx.active
    for (const a of [...animations, ambient])
      if (a && a.playState !== 'finished') paused ? a.pause() : a.play()
    if (!paused && v.loop === 'on' && ctx.motion() && v.motionMode === 'on') timer = setTimeout(play, 4500)
    $('#pause').textContent = stopped ? t('Resume', '继续') : t('Pause', '暂停')
  }
  function play() {
    stop()
    const text = ctx.props.label || v.headline,
      still = !ctx.motion() || v.motionMode === 'off'
    bg.style.opacity = v.intensity / 100
    title.textContent = text
    title.removeAttribute('aria-label')
    $('#pause').disabled = still
    $('#stillBtn').ariaPressed = String(v.motionMode === 'off')
    tell(
      still
        ? t('Static view', '静态展示')
        : t('The story opens even during the entrance.', '入场期间也能直接打开正文。'),
    )
    if (still) return
    if (v.intensity)
      ambient = bg.animate(
        [{ transform: 'scale(1.1) translate(-3%,1%)' }, { transform: 'scale(1.12) translate(3%,-2%)' }],
        { duration: 18000, easing: 'ease-in-out', direction: 'alternate', iterations: Infinity },
      )
    const chunks = []
    const segments = Intl.Segmenter
      ? [
          ...new Intl.Segmenter(undefined, {
            granularity: v.split === 'char' ? 'grapheme' : 'word',
          }).segment(text),
        ].map((a) => a.segment)
      : Array.from(text)
    for (const part of segments) {
      if (chunks.length && /^[\s.,，。！；？!?:、…）”]+$/u.test(part)) chunks[chunks.length - 1] += part
      else chunks.push(part)
    }
    title.setAttribute('aria-label', text)
    title.replaceChildren()
    const spans = chunks.map((part) => {
      const s = document.createElement('span')
      s.className = 'unit'
      s.ariaHidden = 'true'
      s.textContent = part
      title.append(s)
      return s
    })
    const lines = [...new Set(spans.map((s) => s.offsetTop))]
    const order = spans.map((s, i) => (v.split === 'line' ? lines.indexOf(s.offsetTop) : i))
    const delta = v.direction === 'left' ? '-16px,0' : v.direction === 'top' ? '0,-16px' : '0,18px'
    const gap = Math.min(v.delay, 500 / Math.max(1, order.at(-1) || 0))
    function enter(el, delay, amount = 1) {
      const a = tween(
        el,
        [
          {
            opacity: amount === 1 ? 0.35 : 0.88,
            transform: 'translate(' + delta + ')',
            filter: amount === 1 && v.blur && spans.length <= 40 ? 'blur(' + v.blur + 'px)' : 'none',
          },
          { opacity: 1, transform: 'none', filter: 'none' },
        ],
        v.speed * amount,
        { delay, fill: 'backwards' },
      )
      if (a) animations.push(a)
    }
    spans.forEach((s, i) => enter(s, order[i] * gap))
    enter($('.intro'), 140, 0.8)
    enter($('#read'), 220, 0.65)
    visible()
  }
  on($('#read'), 'click', () => {
    const s = $('.story')
    s.hidden = !s.hidden
    $('#read').ariaExpanded = String(!s.hidden)
    ctx.props.onValueChange?.(!s.hidden)
  })
  on($('#replay'), 'click', () => {
    stopped = false
    play()
  })
  on($('#pause'), 'click', () => {
    stopped = !stopped
    visible()
  })
  on($('#stillBtn'), 'click', () => change({ motionMode: v.motionMode === 'on' ? 'off' : 'on' }))
  const ro = new ResizeObserver(([e]) => {
    if (width && width !== e.contentRect.width && v.split === 'line') play()
    width = e.contentRect.width
  })
  ro.observe(title)
  return {
    snapshot: () => ({ open: !$('.story').hidden, stopped }),
    update: play,
    pause: visible,
    receive(p, prev) {
      if (p.label !== prev.label) play()
    },
    reset() {
      stopped = false
      $('.story').hidden = true
      $('#read').ariaExpanded = 'false'
    },
    cleanup() {
      stop()
      ro.disconnect()
    },
  }
}
function scene47(ctx) {
  const { $, all, on, t, setup, v, change, tell, spring, tween, clamp, copy } = ctx
  const presets = {
    ease: [0.25, 0.1, 0.25, 1],
    'ease-out': [0, 0, 0.58, 1],
    'ease-in-out': [0.42, 0, 0.58, 1],
  }
  const fields = {}
  for (const key of ['x1', 'y1', 'x2', 'y2'])
    fields[key] = [
      key.toUpperCase(),
      { x1: 0.2, y1: 0.7, x2: 0.44, y2: 1 }[key],
      key[0] === 'x' ? 0 : -0.5,
      key[0] === 'x' ? 1 : 1.5,
      0.01,
      'input',
    ]
  setup(
    `
 .compare{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:var(--pad);align-items:center}
 .plot{position:relative;aspect-ratio:1.16;margin:8px auto;width:100%;max-width:360px}
 .plot svg{width:100%;height:100%;display:block;overflow:visible}
 .handle{position:absolute;touch-action:none;min-width:44px;padding:0;border:0;border-radius:50%;transform:translate(-50%,-50%);cursor:grab}
 .handle span{border:2px solid var(--paper);background:var(--mint);color:var(--paper);width:24px;height:24px;display:grid;place-items:center;border-radius:50%;font-weight:700}
 .handle:last-child span{background:var(--copper)}
 .compare{--copper:#f7bd88}:host([data-tone=light]) .compare{--copper:#94430c}
 .track{margin:18px 0 24px;border-bottom:1px dashed var(--wire);padding:0 16% 5px;position:relative}
 .track:before,.track:after{content:"";position:absolute;height:30px;border-right:1px solid var(--wire);left:16%;bottom:0}.track:after{left:66%}
 .sled{height:28px;width:28px;background:var(--mint);border-radius:8px;margin-left:-14px}.physical{border-radius:100%;background:var(--copper)}
 .settings{display:block;font:12px/1.6 monospace;color:var(--dim);margin:8px 0;white-space:pre-wrap}
 .controls{grid-template-columns:repeat(4,minmax(0,1fr))}.controls label:nth-child(n+5){grid-column:span 2}
 @container(max-width:580px){.compare{grid-template-columns:1fr}.plot{max-width:290px}}
 @container(max-width:400px){.controls{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `,
    `<div class="compare inset"><div class="plot"><svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true" stroke-width=".5"><path stroke="var(--wire)" d="M12 30H88M12 40H88M12 50H88M12 60H88M12 70H88M12 30V70M31 30V70M50 30V70M69 30V70M88 30V70M12 70L88 30"/><path id="wire" stroke="var(--dim)" stroke-dasharray="1 1"/><path id="curve" stroke="var(--mint)" stroke-width="1.1"/><g fill="var(--dim)" font-size="4"><text x="3" y="72">0</text><text x="3" y="32">1</text><text x="87" y="77">1</text></g></svg>
 ${[1, 2].map((i) => `<button class="handle" aria-label="${t('Control point ', '控制点 ')}${i}"><span>${i}</span></button>`).join('')}</div>
 <div><div class="mono">01　CSS BEZIER</div><code class="settings" id="css"></code><div class="track"><div class="sled"></div></div>
 <div class="mono">02　SPRING / m = 1</div><code class="settings" id="physical"></code><div class="track"><div class="sled physical"></div></div></div></div>
 <div class="tools"><button class="primary" id="run">${t('Play / replay', '播放 / 重播')}</button><button id="stop">${t('Stop', '停止')}</button><button id="cssCopy">${t('Copy CSS', '复制 CSS')}</button><button id="springCopy">${t('Copy spring', '复制弹簧')}</button></div>`,
    {
      ...fields,
      preset: [
        t('Preset', '预设'),
        'custom',
        [...Object.keys(presets).map((k) => [k, k]), ['custom', t('Custom', '自定义')]],
      ],
      duration: [t('CSS duration', '曲线时长'), 580, 100, 2000, 20, 'ms'],
      stiffness: [t('Stiffness', '刚度'), 245, 80, 480, 5],
      damping: [t('Damping', '阻尼'), 24, 6, 48],
      velocity: [t('Velocity (range/s)', '初速（行程/秒）'), 0, -4, 4, 0.1],
      loop: [
        t('Repeat', '循环'),
        'off',
        [
          ['off', t('Off', '关')],
          ['on', t('On', '开')],
        ],
      ],
    },
  )
  let drag,
    css,
    delay,
    frame,
    playing = false,
    physics
  function stop() {
    clearTimeout(delay)
    cancelAnimationFrame(frame)
    playing = false
    for (const el of all('.sled')) {
      el.getAnimations().forEach((a) => a.cancel())
      el.style.transform = 'none'
    }
  }
  function play() {
    stop()
    const p = spring(v.stiffness, v.damping, v.velocity)
    all('.sled').forEach((el, i) => {
      const dist = el.parentElement.clientWidth * 0.5,
        transform = (x) => 'translateX(' + x * dist + 'px)'
      el.style.transform = transform(1)
      tween(
        el,
        (i ? p.frames : [0, 1]).map((x) => ({ transform: transform(x) })),
        i ? p.ms : v.duration,
        { easing: i ? 'linear' : css },
      )
    })
    playing = true
    if (ctx.active && v.loop === 'on' && ctx.motion())
      delay = setTimeout(play, Math.max(v.duration, p.ms) + 450)
  }
  function update(key) {
    const keys = Object.keys(fields)
    if (key === 'preset' && presets[v.preset])
      return change(Object.fromEntries(keys.map((k, i) => [k, presets[v.preset][i]])), 'chosen')
    if ((keys.includes(key) || key === 'drag') && v.preset !== 'custom')
      return change({ preset: 'custom' }, 'chosen')
    const points = keys.map((k) => v[k])
    css = 'cubic-bezier(' + points.join(', ') + ')'
    physics = { type: 'spring', mass: 1, stiffness: v.stiffness, damping: v.damping, velocity: v.velocity }
    $('#css').textContent = css + ' · ' + v.duration + 'ms'
    $('#physical').textContent = 'k ' + v.stiffness + '   c ' + v.damping + '   v₀ ' + v.velocity
    const xy = all('.handle').map((b, i) => {
      const x = 12 + 76 * points[2 * i],
        y = 70 - 40 * points[2 * i + 1]
      b.style.left = x + '%'
      b.style.top = y + '%'
      b.setAttribute('aria-description', 'X ' + points[2 * i] + ', Y ' + points[2 * i + 1])
      return x + ' ' + y
    })
    $('#wire').setAttribute('d', 'M12 70L' + xy[0] + 'M88 30L' + xy[1])
    $('#curve').setAttribute('d', 'M12 70C' + xy.join(' ') + ' 88 30')
    tell(
      t(
        'Drag points or use arrows. The spring settles independently.',
        '拖动控制点或按方向键。弹簧独立计算回稳时间。',
      ),
    )
    stop()
    if (key !== 'reset') frame = requestAnimationFrame(play)
  }
  function move(i, x, y) {
    const round = (n) => Math.round(n * 100) / 100
    change({ ['x' + i]: round(clamp(x, 0, 1)), ['y' + i]: round(clamp(y, -0.5, 1.5)) }, 'drag')
  }
  all('.handle').forEach((b, j) => {
    const i = j + 1
    on(b, 'pointerdown', (e) => {
      if (!e.isPrimary || e.button || drag) return
      b.setPointerCapture(e.pointerId)
      drag = { id: e.pointerId, old: { ...v } }
    })
    on(b, 'pointermove', (e) => {
      if (e.pointerId !== drag?.id) return
      const r = $('.plot').getBoundingClientRect()
      move(i, ((e.clientX - r.left) / r.width - 0.12) / 0.76, (0.7 - (e.clientY - r.top) / r.height) / 0.4)
    })
    on(b, 'pointerup', (e) => {
      if (drag?.id === e.pointerId) drag = null
    })
    on(b, 'lostpointercapture', () => {
      if (drag) {
        change(drag.old)
        drag = null
      }
    })
    on(b, 'keydown', (e) => {
      if (e.key === 'Escape' && drag) {
        change(drag.old)
        drag = null
        return
      }
      if (!e.key.startsWith('Arrow')) return
      e.preventDefault()
      const step = e.shiftKey ? 0.1 : 0.01
      move(
        i,
        v['x' + i] + (e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0),
        v['y' + i] + (e.key === 'ArrowDown' ? -step : e.key === 'ArrowUp' ? step : 0),
      )
    })
  })
  on($('#run'), 'click', play)
  on($('#stop'), 'click', stop)
  on($('#cssCopy'), 'click', () => copy('transition: transform ' + v.duration + 'ms ' + css + ';'))
  on($('#springCopy'), 'click', () => copy(JSON.stringify(physics, null, 2)))
  on(window, 'blur', () => {
    if (drag) {
      change(drag.old)
      drag = null
    }
  })
  const ro = new ResizeObserver(() => {
    if (playing) play()
  })
  ro.observe($('.track'))
  return {
    update,
    pause(off) {
      clearTimeout(delay)
      for (const el of all('.sled'))
        for (const a of el.getAnimations()) if (a.playState !== 'finished') off ? a.pause() : a.play()
      if (!off && playing && v.loop === 'on') play()
    },
    cleanup() {
      stop()
      ro.disconnect()
    },
  }
}
