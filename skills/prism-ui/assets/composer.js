'use strict'
const $ = (id) => document.getElementById(id),
  all = (s) => Array.from(document.querySelectorAll(s))
const query = new URLSearchParams(location.search)
let lang =
  query.get('lang') === 'zh' || (!query.has('lang') && navigator.language.startsWith('zh')) ? 'zh' : 'en'
const t = (en, zh) => (lang === 'zh' ? zh : en),
  tr = (s) => t(...s.split('|'))
const colors = [
  ['#10144f', '#4544d9', '#909eff', '#ffb7e0'],
  ['#0d2830', '#096361', '#55c79f', '#ebff90'],
  ['#3d1e31', '#ac411c', '#ff9964', '#fff0a9'],
  ['#380953', '#ab1760', '#ff65a4', '#ffe1c3'],
  ['#15171e', '#363a42', '#9ea5ae', '#f3f6fa'],
  ['#06172e', '#103c75', '#4489bd', '#acdeff'],
]
// 时间轴保留基础色板索引，把精确品牌色放在强调色槽。旧项目继续使用原来的色板。
function studioColors(state) {
  const base = colors[state.palette]
  const value = state.brandHex || state.exactColors?.primary
  return value ? [base[0], value, base[2], base[3]] : base
}
const titles = [
  'Orbit pass|空间通行证',
  'Magnetic dock|磁吸导航',
  'Liquid save|流体收藏',
  'Shared gallery|共享画廊',
  'Swipe stack|滑动卡堆',
]
const hints = [
  'Tilt with your pointer · Tap to flip|移动指针倾斜 · 点击翻面',
  'Hover or tap a destination|移动指针或轻触切换',
  'Tap the heart to save|点击爱心收藏',
  'Tap to expand · Esc to return|点击展开 · Esc 返回',
  'Swipe or use the arrows|左右滑动或点击箭头',
]
const tones = ['Iris|鸢尾', 'Forest|青苔', 'Amber|琥珀', 'Berry|莓果', 'Ink|黑白', 'Navy|深蓝']
const easing = [
  'cubic-bezier(.2,.75,.25,1)',
  'cubic-bezier(.37,0,.63,1)',
  'cubic-bezier(.34,1.48,.64,1)',
  'linear',
]
const keys = {
  x: ['X offset|水平', -100, 100],
  y: ['Y offset|垂直', -100, 100],
  scale: ['Scale|缩放', 40, 140],
  rotate: ['Rotation|旋转', -45, 45],
  opacity: ['Opacity|透明度', 5, 100],
}
const icons = {
  spark: 'M10 3Q10 12 2 12Q10 12 10 21Q10 12 18 12Q10 12 10 3ZM19 2v6m-3-3h6',
  code: 'm7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  undo: 'M8 4 3 9l5 5M3 9h11a6 6 0 0 1 0 12',
  redo: 'm16 4 5 5-5 5m5-5H10a6 6 0 0 0 0 12',
  reset: 'M3 10a9 9 0 1 1 1 7M3 4v6h6',
  full: 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  copy: 'M8 8h13v13H8zM3 15V3h12',
  add: 'M12 2l10 10-10 10L2 12zM8 12h8m-4-4v8',
  loop: 'm16 2 4 4-4 4M4 11V9q0-3 3-3h13M8 22l-4-4 4-4m12-1v2q0 3-3 3H4',
  trash: 'M3 6h18m-13 0V3h8v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  play: 'M6 3v18l14-9z',
  pause: 'M8 5v14m8-14v14',
  close: 'M5 5l14 14M19 5 5 19',
  load: 'M12 17V3m-6 6 6-6 6 6M3 15v6h18v-6',
  save: 'M12 3v13m-6-6 6 6 6-6M3 16v5h18v-5',
  0: 'M2 8l17-4 3 13-17 4zM6 11l11-3',
  1: 'M2 8q0-2 2-2h16q2 0 2 2v8q0 2-2 2H4q-2 0-2-2zM7 11v2m5-2v2m5-2v2',
  2: 'M12 21C9 18 2 14 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 6-7 10-10 13Z',
  3: 'M3 4h18v16H3zM12 4v16m0-8h9',
  4: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
}
function icon(k) {
  return (
    '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="' +
    (k === 'play' ? 'currentColor' : 'none') +
    '" stroke-linecap="round" stroke-linejoin="round" stroke-width="' +
    (k === 'pause' ? 4 : 1.7) +
    '"><path d="' +
    icons[k] +
    '"/></svg>'
  )
}
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
function initial(component = 0) {
  const [x, y, r] = [
    [0, 54, -14],
    [-50, 0, 0],
    [0, 22, 0],
    [0, 35, 5],
    [60, 12, 16],
  ][component]
  return {
    version: 1,
    component,
    palette: [0, 1, 3, 2, 0][component],
    duration: [900, 540, 460, 700, 750][component],
    ease: 0,
    still: false,
    frames: [
      { at: 0, x, y, rotate: r, scale: 74, opacity: 10 },
      { at: 42, x: 0, y: -12, rotate: 4, scale: 105, opacity: 100 },
      { at: 72, x: 0, y: 3, rotate: -1, scale: 98, opacity: 100 },
      { at: 100, x: 0, y: 0, rotate: 0, scale: 100, opacity: 100 },
    ],
  }
}
function validate(obj) {
  const num = (x, min, max) => Number.isInteger(x) && x >= min && x <= max
  if (
    !obj ||
    obj.version !== 1 ||
    !num(obj.component, 0, 4) ||
    !num(obj.palette, 0, colors.length - 1) ||
    !num(obj.duration, 1, 4000) ||
    !num(obj.ease, 0, 3) ||
    typeof obj.still !== 'boolean' ||
    !Array.isArray(obj.frames) ||
    !num(obj.frames.length, 2, 12)
  )
    throw Error('project')
  const frames = obj.frames.map((f, i) => {
    if (
      !num(f.at, 0, 100) ||
      (i === 0 ? f.at !== 0 : f.at - obj.frames[i - 1].at < 3) ||
      (i === obj.frames.length - 1 && f.at !== 100)
    )
      throw Error('offset')
    const out = { at: f.at }
    for (const [k, [, lo, hi]] of Object.entries(keys)) {
      if (!num(f[k], lo, hi)) throw Error(k)
      out[k] = f[k]
    }
    return out
  })
  const { component, palette, duration, ease, still } = obj
  if (
    obj.brandHex !== undefined &&
    (typeof obj.brandHex !== 'string' || !/^#[a-f0-9]{6}$/i.test(obj.brandHex))
  )
    throw Error('Invalid brand')
  return {
    version: 1,
    component,
    palette,
    duration,
    ease,
    still,
    frames,
    ...(obj.brandHex ? { brandHex: obj.brandHex } : {}),
  }
}
let model = initial(/^[0-4]$/.test(query.get('component')) ? +query.get('component') : 0)
let progress = 100,
  selected = 3,
  layer = 'y',
  player,
  raf = 0,
  repeat = false,
  past = [],
  future = [],
  format = 0,
  historyStart,
  toastTimer
let brief = t('Music festival ticket', '音乐节门票'),
  priority = 'auto'
const config = () => ({ ...model, lang, colors: studioColors(model), ease: easing[model.ease] })
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
  snap = () => JSON.stringify({ ...model, selection: selected, brief, priority })
// 只存经过同一格式校验的工程数据，原始需求和撤销历史不进入浏览器存储。
const draftKey = 'prism-ui.motion-studio.v1'
let stored = null,
  draftState = 'ready'
function showDraft() {
  const status = {
    ready: t('Autosave on · this browser', '自动保存已开启 · 仅限此浏览器'),
    saved: t('Saved locally', '已在本机保存'),
    restored: t('Draft restored', '已恢复上次工程'),
    invalid: t('Invalid draft · ignored', '上次草稿无效，已跳过'),
    blocked: t('Storage unavailable · export JSON', '存储不可用，请导出 JSON'),
    conflict: t(
      'Another tab changed the draft. Export JSON before reloading.',
      '其他标签页已更改草稿，请先导出 JSON 再刷新。',
    ),
  }
  $('draft').textContent = status[draftState]
  $('draft').dataset.state = draftState
}
function loadDraft() {
  try {
    stored = localStorage.getItem(draftKey)
  } catch {
    draftState = 'blocked'
    return
  }
  if (!stored || query.has('component')) return
  try {
    if (stored.length > 16000) throw Error('size')
    model = validate(JSON.parse(stored))
    selected = model.frames.length - 1
    brief = ''
    draftState = 'restored'
  } catch {
    draftState = 'invalid'
  }
}
function saveDraft() {
  const next = JSON.stringify(model)
  if (stored === next) return
  try {
    if (localStorage.getItem(draftKey) !== stored) draftState = 'conflict'
    else {
      localStorage.setItem(draftKey, next)
      stored = next
      draftState = 'saved'
    }
  } catch {
    draftState = 'blocked'
  }
  showDraft()
}
window.addEventListener('storage', (e) => {
  if ((e.key === draftKey || e.key === null) && e.newValue !== stored) {
    draftState = 'conflict'
    showDraft()
  }
})

function tip(s) {
  $('toast').textContent = s
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => ($('toast').textContent = ''), 2800)
}
function remember(before) {
  if (before !== snap()) {
    past.push(before)
    if (past.length > 60) past.shift()
    future = []
    saveDraft()
  }
  buttons()
}
function change(fn, rebuild = false) {
  stop()
  const before = snap()
  fn()
  remember(before)
  sync(rebuild)
}
function restore(from, to) {
  if (!from.length) return
  stop()
  to.push(snap())
  const saved = JSON.parse(from.pop())
  model = validate(saved)
  saveDraft()
  selected = saved.selection
  brief = saved.brief
  priority = saved.priority
  progress = model.frames[selected].at
  describe()
  sync(true)
}
function controls() {
  $('play').innerHTML = icon(raf ? 'pause' : 'play')
  $('play').title = $('play').ariaLabel = raf ? t('Pause', '暂停') : t('Play', '播放')
  $('loop').setAttribute('aria-pressed', repeat)
}
function buttons() {
  $('undo').disabled = !past.length
  $('redo').disabled = !future.length
  $('add').disabled =
    model.frames.length >= 12 || model.frames.some((f) => Math.abs(f.at - Math.round(progress)) < 3)
  $('remove').disabled = selected === 0 || selected === model.frames.length - 1
  $('play').disabled = $('loop').disabled = $('scrub').disabled = reduce.matches || model.still
}
function seek(v) {
  progress = clamp(v, 0, 100)
  player.seek(progress)
  $('head').style.left = progress + '%'
  $('scrub').value = progress
  $('clock').textContent = Math.round((progress * model.duration) / 100) + ' / ' + model.duration + ' ms'
  buttons()
}
function stop() {
  cancelAnimationFrame(raf)
  raf = 0
  controls()
}
function play() {
  if (raf) {
    stop()
    return
  }
  if (reduce.matches || model.still) return
  const start = performance.now() - ((progress === 100 ? 0 : progress) * model.duration) / 100
  const tick = (now) => {
    const elapsed = Math.max(0, now - start) / model.duration
    if (elapsed >= 1 && !repeat) {
      seek(100)
      stop()
      return
    }
    seek((elapsed % 1) * 100)
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
  controls()
}
function curve(x) {
  if (model.ease === 3) return x
  const [a, b, c, d] = easing[model.ease].slice(13, -1).split(',').map(Number)
  const cubic = (u, v, w) => 3 * u * (1 - u) ** 2 * v + 3 * u * u * (1 - u) * w + u ** 3
  let l = 0,
    h = 1
  for (let j = 0; j < 14; j++) {
    const m = (l + h) / 2
    if (cubic(m, a, c) < x) l = m
    else h = m
  }
  return cubic((l + h) / 2, b, d)
}
function sample(at, k) {
  const frames = model.frames,
    i = frames.findIndex((f) => f.at >= at)
  if (i <= 0) return frames[0][k]
  const a = frames[i - 1],
    b = frames[i]
  return a[k] + (b[k] - a[k]) * curve((at - a.at) / (b.at - a.at))
}
function graph(keep = false) {
  const fs = model.frames
  const lo = Math.min(...fs.map((f) => f[layer])),
    hi = Math.max(...fs.map((f) => f[layer]))
  const y = (v) => (hi === lo ? 42 : 65 - (46 * (v - lo)) / (hi - lo))
  let path = ''
  for (let u = 0; u <= 200; u++) path += (u ? 'L' : 'M') + u * 3 + ' ' + y(sample(u / 2, layer)).toFixed(2)
  $('line').setAttribute('d', path)
  $('area').setAttribute('d', path + 'L600 84H0Z')
  if (!keep) {
    $('markers').replaceChildren()
    fs.forEach((f, i) => {
      const btn = document.createElement('button')
      btn.onclick = () => pick(i)
      btn.onkeydown = (e) => {
        if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return
        e.preventDefault()
        if (!i || i === fs.length - 1) return
        stop()
        const old = snap()
        selected = i
        move(i, f.at + (e.key === 'ArrowRight' ? 1 : -1))
        remember(old)
      }
      btn.onpointerdown = (e) => {
        if (e.button || !e.isPrimary) return
        stop()
        selected = i
        seek(f.at)
        fields()
        graph(true)
        if (!i || i === fs.length - 1) return
        const old = snap(),
          r = $('graph').getBoundingClientRect()
        btn.setPointerCapture(e.pointerId)
        btn.onpointermove = (ev) => {
          if (ev.pointerId === e.pointerId) move(i, Math.round(((ev.clientX - r.left) / r.width) * 100))
        }
        btn.onlostpointercapture = () => {
          btn.onpointermove = null
          remember(old)
        }
        btn.onpointercancel = () => {
          move(i, JSON.parse(old).frames[i].at)
        }
      }
      $('markers').append(btn)
    })
  }
  all('#markers button').forEach((btn, i) => {
    const f = fs[i]
    btn.style.left = f.at + '%'
    btn.style.top = (y(f[layer]) / 84) * 100 + '%'
    btn.title = btn.ariaLabel = t('Frame ', '关键帧 ') + (i + 1) + ' · ' + f.at + '%'
    btn.setAttribute('aria-pressed', selected === i)
  })
  $('ruler').innerHTML = Array.from(
    { length: 5 },
    (_, i) => '<span>' + Math.round((i * model.duration) / 4) + ' ms</span>',
  ).join('')
  $('frameCount').textContent = tr(keys[layer][0]) + ' · ' + fs.length
}
function move(i, at) {
  const fs = model.frames
  fs[i].at = clamp(at, fs[i - 1].at + 3, fs[i + 1].at - 3)
  player.update(config())
  seek(fs[i].at)
  graph(true)
  fields()
}
function fields() {
  const f = model.frames[selected]
  $('when').value = f.at
  $('when').disabled = selected === 0 || selected === model.frames.length - 1
  $('selected').textContent = t('Keyframe ', '关键帧 ') + String(selected + 1).padStart(2, '0')
  $('percent').textContent = f.at + '%'
  for (const k of Object.keys(keys)) {
    $(k).value = $(k + 'Num').value = f[k]
    $(k).parentElement.classList.toggle('active', k === layer)
  }
}
function pick(i) {
  stop()
  selected = i
  seek(model.frames[i].at)
  graph(true)
  fields()
}
function buildFields() {
  $('fields').replaceChildren()
  for (const [k, [label, min, max]] of Object.entries(keys)) {
    const group = document.createElement('div'),
      title = tr(label)
    group.innerHTML = '<span>' + title + '</span>'
    for (const type of ['number', 'range']) {
      const el = document.createElement('input')
      Object.assign(el, { id: k + (type === 'number' ? 'Num' : ''), min, max, type, ariaLabel: title })
      group.querySelector('span').onclick = () => $(k).focus()
      el.onfocus = () => {
        layer = k
        graph(true)
        group.parentElement.querySelectorAll('div').forEach((l) => l.classList.toggle('active', l === group))
      }
      const edit = () => {
        stop()
        layer = k
        const f = model.frames[selected]
        f[k] = el.value === '' ? f[k] : clamp(Math.round(Number(el.value)), min, max)
        player.update(config())
        seek(f.at)
        fields()
        graph(true)
      }
      if (type === 'range')
        el.oninput = () => {
          historyStart ??= snap()
          edit()
        }
      el.onchange = () => {
        const before = historyStart ?? snap()
        edit()
        remember(before)
        historyStart = null
      }
      group.append(el)
    }
    $('fields').append(group)
  }
}
function sync(rebuild = false) {
  if (rebuild) {
    const saved = player?.snapshot()
    player?.destroy()
    player = mountPrism($('host'), config(), undefined, saved)
  } else player.update(config())
  $('duration').value = model.duration
  $('ease').value = model.ease
  $('still').checked = model.still || reduce.matches
  $('still').disabled = reduce.matches
  $('name').textContent = tr(titles[model.component])
  $('hint').textContent = tr(hints[model.component])
  showDraft()
  $('mode').textContent =
    reduce.matches || model.still
      ? t('Motion off. Interactions stay available.', '动效已关闭，仍可操作组件。')
      : t('Select a diamond to edit its values.', '选择时间轴上的菱形来编辑该帧。')
  all('#list button').forEach((e, i) => e.setAttribute('aria-pressed', i === model.component))
  all('#palette button').forEach((e, i) => e.setAttribute('aria-pressed', i === model.palette))
  $('tokens').innerHTML = studioColors(model)
    .map((c) => '<i title="' + c + '" style="background:' + c + '"></i>')
    .join('')
  graph()
  fields()
  seek(progress)
  controls()
}
function preset(i, plan) {
  change(() => {
    model = initial(i)
    if (!plan) {
      brief = ''
      priority = 'auto'
      describe()
    }
    if (plan) {
      brief = $('input').value
      priority = $('priority').value
      describe()
      model.duration = plan.duration || 300
      model.palette = plan.palette
      if (plan.exactColors?.primary) model.brandHex = plan.exactColors.primary
      model.still = plan.still
    }
    selected = 3
    progress = 100
    layer = 'y'
  }, true)
  play()
}
$('when').onchange = () => {
  if (!$('when').disabled) {
    stop()
    const before = snap()
    move(selected, Math.round(+$('when').value))
    remember(before)
  }
}
$('add').onclick = () =>
  change(() => {
    const f = { at: Math.round(progress) }
    for (const [k, [, lo, hi]] of Object.entries(keys)) f[k] = clamp(Math.round(sample(f.at, k)), lo, hi)
    selected = model.frames.findIndex((p) => p.at > f.at)
    model.frames.splice(selected, 0, f)
    progress = f.at
  })
$('remove').onclick = () =>
  change(() => {
    model.frames.splice(selected, 1)
    progress = model.frames[--selected].at
  })
$('undo').onclick = () => restore(past, future)
$('redo').onclick = () => restore(future, past)
$('duration').onchange = (e) =>
  change(() => {
    model.duration = clamp(Math.round(+e.target.value || model.duration), 1, 4000)
  })
$('ease').onchange = (e) =>
  change(() => {
    model.ease = +e.target.value
  })
$('still').onchange = (e) =>
  change(() => {
    model.still = e.target.checked
    progress = 100
  })
$('play').onclick = play
$('loop').onclick = () => {
  repeat = !repeat
  controls()
}
$('scrub').oninput = (e) => {
  stop()
  seek(+e.target.value)
}
$('full').onclick = () => {
  $('full').setAttribute('aria-pressed', document.body.classList.toggle('focus'))
}
$('reset').onclick = () => preset(model.component)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop()
})
reduce.addEventListener('change', () => {
  stop()
  progress = 100
  sync()
})
document.addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]') || e.target.matches('input,textarea,select')) return
  if (e.key === 'Escape' && document.body.classList.contains('focus')) $('full').click()
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault()
    $(e.shiftKey ? 'redo' : 'undo').click()
  }
})
function planText(p) {
  return [
    p.name + ' · ' + p.system,
    p.reason,
    p.constraint,
    (p.control === 'date' ? p.componentName : tr(titles[p.component])) + ' · ' + p.duration + ' ms',
    studioColors(p).join(' / '),
    t('Reference #', '参考示例 #') + p.demo,
  ].join('\n')
}
function describe() {
  if (!brief) {
    $('profile').textContent = t('Your project', '当前工程')
    $('reason').textContent = t(
      'Edit the animation or open Design brief for a new direction.',
      '继续编辑动效，或打开智能推荐选择新方向。',
    )
    return
  }
  const p = prismPlan(brief, lang, priority)
  $('profile').textContent = p.system
  $('reason').textContent = p.reason + ' ' + p.constraint
}
function recommend() {
  const p = prismPlan($('input').value, lang, $('priority').value)
  const result = $('result')
  result.replaceChildren()
  const line = (tag, text) => {
    const el = document.createElement(tag)
    el.textContent = text
    result.append(el)
    return el
  }
  line('h3', p.name + ' · ' + p.system)
  if (p.conflict) {
    line(
      'p',
      p.constraint +
        ' ' +
        p.trace
          .filter((r) => r.hard)
          .map((r) => r.source)
          .join(' · '),
    )
    return
  }
  const exclusions = [
    ...p.excluded.components.map((i) => tr(titles[i])),
    ...p.excluded.palettes.map((i) => tr(tones[i])),
  ]
  if (exclusions.length) line('small', t('Excluded · ', '已排除 · ') + exclusions.join(' / ') + ' · ')
  if (p.hits.length) line('small', t('Matched ', '匹配词 ') + p.hits.join(' · '))
  line('p', p.reason + ' ' + p.constraint)
  line(
    'p',
    p.intent +
      ' · ' +
      (p.control === 'date' ? p.componentName : tr(titles[p.component])) +
      ' / ' +
      (p.exactColors?.primary || tr(tones[p.palette])) +
      ' / ' +
      (p.still ? t('Static', '静态') : p.duration + ' ms'),
  )
  const sw = line('div', '')
  sw.className = 'swatches'
  for (const color of studioColors(p)) {
    const chip = document.createElement('i')
    chip.style.background = color
    chip.title = color
    sw.append(chip)
  }
  if (p.alternative && p.alternative !== p.system) line('p', t('Also consider ', '备选 ') + p.alternative)
  if (p.control === 'date') {
    const date = line('input', '')
    date.type = 'date'
    date.setAttribute('aria-label', p.componentName)
    const page = line('a', t('Open booking designs', '打开预订方案'))
    page.href = 'design.html?lang=' + lang + '&scene=stay'
    return
  }
  const apply = line('button', t('Apply & preview', '应用并预览'))
  apply.className = 'primary'
  apply.type = 'button'
  apply.id = 'apply'
  apply.onclick = () => {
    $('brief').close()
    preset(p.component, p)
  }
  const cp = line('button', t('Copy plan', '复制方案'))
  cp.type = 'button'
  cp.onclick = async () => {
    if (await copy(planText(p))) cp.textContent = t('Copied', '已复制')
    else line('p', planText(p))
  }
  const link = line('a', t('Demo #', '示例 #') + p.demo + ' ↗')
  link.href = 'https://yezhilei.github.io/prism-ui-skill/#demo-' + p.demo
  link.target = '_blank'
  link.rel = 'noopener'
}
$('briefOpen').onclick = () => {
  stop()
  $('input').value = brief || t('Music festival ticket', '音乐节门票')
  $('priority').value = priority
  recommend()
  $('brief').showModal()
}
$('recommend').onsubmit = (e) => {
  e.preventDefault()
  recommend()
}
$('input').oninput = () => $('result').replaceChildren()
$('priority').onchange = recommend
async function copy(s) {
  try {
    await navigator.clipboard.writeText(s)
    return true
  } catch {
    return false
  }
}
$('spec').onclick = async () => {
  const spec = brief
    ? planText({
        ...prismPlan(brief, lang, priority),
        component: model.component,
        palette: model.palette,
        duration: model.still ? 0 : model.duration,
      })
    : [
        tr(titles[model.component]),
        studioColors(model).join(' / '),
        (model.still ? 0 : model.duration) + ' ms',
      ].join(' · ')
  if (await copy(spec)) tip(t('Design brief copied', '已复制设计方案'))
  else $('briefOpen').click()
}
const notice =
  'MIT License\n\nCopyright (c) 2026 yezhilei\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and\nassociated documentation files (the "Software"), to deal in the Software without restriction, including\nwithout limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the\nfollowing conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial\nportions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT\nLIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO\nEVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER\nIN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE\nUSE OR OTHER DEALINGS IN THE SOFTWARE.\n'
function fileText(i) {
  const data = JSON.stringify(config()),
    fn = mountPrism.toString(),
    license = 'Prism UI v1.9.2 · https://github.com/yezhilei/prism-ui-skill\n/* ' + notice + ' */'
  if (i === 0)
    return (
      '<!doctype html><html lang="' +
      lang +
      '"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Prism UI</title><style>body{margin:0;min-height:100svh;display:grid;place-items:center;background:#e6e7f5}#prism{width:min(100%,800px);overflow:hidden}</style><div id="prism"></div><script>\n// ' +
      license +
      '\n' +
      fn +
      '\nmountPrism(document.getElementById("prism"),' +
      data +
      ')\n</script></html>'
    )
  if (i === 1)
    return (
      '"use client"\n// ' +
      license +
      '\nimport React,{useEffect,useRef} from "react"\n' +
      fn +
      '\nexport default function PrismMotion({onAction}){\n const host=useRef(null),callback=useRef(onAction)\n useEffect(()=>{callback.current=onAction},[onAction])\n useEffect(()=>{const instance=mountPrism(host.current,' +
      data +
      ',event=>callback.current?.(event));return ()=>instance.destroy()},[])\n return <div ref={host}/>\n}'
    )
  if (i === 2)
    return (
      '<script setup>\n// ' +
      license +
      '\nimport {ref,onMounted,onBeforeUnmount} from "vue"\nconst emit=defineEmits(["action"]),host=ref(null)\n' +
      fn +
      '\nlet instance\nonMounted(()=>{instance=mountPrism(host.value,' +
      data +
      ',event=>emit("action",event))})\nonBeforeUnmount(()=>instance?.destroy())\n</script>\n<template><div ref="host"></div></template>'
    )
  if (i === 3)
    return (
      '.prism-enter { animation: prism-enter ' +
      model.duration +
      'ms ' +
      easing[model.ease] +
      ' both; }\n@keyframes prism-enter {\n' +
      model.frames
        .map(
          (f) =>
            '  ' +
            f.at +
            '% { transform: translate(' +
            f.x +
            'px,' +
            f.y +
            'px) rotate(' +
            f.rotate +
            'deg) scale(' +
            f.scale / 100 +
            '); opacity: ' +
            f.opacity / 100 +
            '; }',
        )
        .join('\n') +
      '\n}\n' +
      (model.still
        ? '.prism-enter { animation: none; }'
        : '@media (prefers-reduced-motion: reduce) { .prism-enter { animation: none; } }')
    )
  return JSON.stringify(model, null, 2)
}
function showFile(i) {
  format = i
  $('source').value = fileText(i)
  $('feedback').textContent = ''
  all('.formats button').forEach((b, j) => b.setAttribute('aria-pressed', i === j))
}
$('export').onclick = () => {
  stop()
  showFile(format)
  $('out').showModal()
}
$('copy').onclick = async () => {
  if (await copy($('source').value)) $('feedback').textContent = t('Copied', '已复制')
  else {
    $('source').select()
    $('feedback').textContent = t('Select Copy in the system menu.', '请用系统菜单复制选中的代码。')
  }
}
$('download').onclick = () => {
  const a = document.createElement('a'),
    url = URL.createObjectURL(new Blob([fileText(format)], { type: 'text/plain;charset=utf-8' }))
  a.href = url
  a.download = 'PrismMotion.' + ['html', 'jsx', 'vue', 'css', 'json'][format]
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}
$('import').onclick = () => $('file').click()
$('file').onchange = async (e) => {
  const file = e.target.files[0]
  if (!file) return
  e.target.value = ''
  let next
  try {
    if (file.size > 16000) throw Error('size')
    next = validate(JSON.parse(await file.text()))
  } catch {
    $('feedback').textContent = t(
      'Invalid project. Choose a Prism JSON file under 16 KB.',
      '项目无效，请载入 16 KB 以内的 Prism JSON。',
    )
    return
  }
  change(() => {
    model = next
    brief = ''
    priority = 'auto'
    describe()
    progress = 100
    selected = model.frames.length - 1
  }, true)
  $('out').close()
  tip(t('Project loaded', '已载入项目'))
}
function button(el, html, fn, title) {
  const b = document.createElement('button')
  b.type = 'button'
  b.innerHTML = html
  b.onclick = fn
  if (title) b.title = b.ariaLabel = title
  el.append(b)
}
function render() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  $('lang').textContent = t('中文', 'EN')
  all('[data-t]').forEach((el) => (el.textContent = tr(el.dataset.t)))
  all('[data-tip]').forEach((el) => (el.title = el.ariaLabel = tr(el.dataset.tip)))
  all('[data-i]').forEach((el) => {
    el.querySelector('svg')?.remove()
    el.insertAdjacentHTML('afterbegin', icon(el.dataset.i))
  })
  all('[data-close]').forEach((el) => (el.onclick = () => el.closest('dialog').close()))
  $('list').replaceChildren()
  $('palette').replaceChildren()
  $('examples').replaceChildren()
  titles.forEach((title, i) => button($('list'), icon(i) + tr(title), () => preset(i)))
  colors.forEach((c, i) =>
    button(
      $('palette'),
      '<i style="background:linear-gradient(140deg,' + c[3] + ',' + c[1] + ' 65%)"></i>',
      () =>
        change(() => {
          model.palette = i
          delete model.brandHex
        }, true),
      tr(tones[i]),
    ),
  )
  for (const s of [
    'Mobile travel booking|手机旅行预订',
    'Finance dashboard|金融数据仪表盘',
    'Art gallery|艺术画廊',
    'Retail favorites|电商收藏',
  ]) {
    button($('examples'), tr(s), () => {
      $('input').value = tr(s)
      recommend()
    })
  }
  $('ease').replaceChildren()
  $('priority').replaceChildren()
  ;['Glide|顺滑', 'In & out|缓入缓出', 'Spring|回弹', 'Linear|线性'].forEach((n, i) =>
    $('ease').add(new Option(tr(n), i)),
  )
  ;['Auto|自动', 'Quiet|克制', 'Bold|大胆'].forEach((n, i) =>
    $('priority').add(new Option(tr(n), ['auto', 'quiet', 'bold'][i])),
  )
  $('scrub').ariaLabel = t('Timeline', '时间轴')
  buildFields()
  describe()
  sync(true)
}
$('lang').onclick = () => {
  stop()
  lang = t('zh', 'en')
  render()
}
;['HTML', 'React', 'Vue', 'CSS', 'JSON'].forEach((s, i) =>
  button(document.querySelector('.formats'), s, () => showFile(i)),
)
loadDraft()
if (query.has('component') && query.has('ms')) {
  const ms = Number(query.get('ms')),
    ink = Number(query.get('ink'))
  if (Number.isInteger(ms) && ms >= 0 && ms <= 4000) {
    model.still = ms === 0
    model.duration = ms || 300
  }
  if (Number.isInteger(ink) && colors[ink]) model.palette = ink
  const brand = prismPlan.parseColor(query.get('brand') || '')
  if (brand) model.brandHex = brand
  else delete model.brandHex
}
render()
if (query.get('brief') === '1') {
  // 官网入口只打开一次推荐窗口，刷新后可直接继续编辑草稿。
  if (location.protocol === 'https:' || location.protocol === 'http:') {
    const url = new URL(location.href)
    url.searchParams.delete('brief')
    history.replaceState(history.state, '', url)
  }
  $('briefOpen').click()
} else if (draftState !== 'restored') play()
