// 导出文件和预览共用此函数，不依赖编辑器或远程资源。
function mountPrism(host, config, onAction = () => {}, saved) {
  const root = host.shadowRoot || host.attachShadow({ mode: 'open' })
  const aborter = new AbortController(),
    media = matchMedia('(prefers-reduced-motion: reduce)')
  const on = (el, key, fn) => el.addEventListener(key, fn, { signal: aborter.signal })
  const $ = (s) => root.querySelector(s),
    all = (s) => [...root.querySelectorAll(s)]
  const t = (en, cn) => (config.lang === 'zh' ? cn : en)
  const fixed = () => config.still || media.matches
  const [ink, a, b, c] = config.colors
  const ease = 'cubic-bezier(.2,.8,.2,1)'
  const glyph = (d, size = 23) =>
    '<svg aria-hidden="true" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="' +
    d +
    '"/></svg>'
  const arrow = glyph('M4 12h16m-6-6 6 6-6 6')
  const star = 'M12 2v20M2 12h20M5 5l14 14M19 5 5 19'
  const heart = 'M12 21C9 18 2 14 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 6-7 10-10 13Z'
  // 用连续截面绘制一条扭转的带面。各组件复用同一套配色。
  function art(id) {
    let paths = ''
    for (let i = 0; i < 86; i++) {
      const u = i / 85,
        z = u * Math.PI,
        x = Math.sin(z) * 64
      const d =
        id === 0
          ? 'M-30 ' +
            (276 - 115 * u) +
            ' C' +
            (148 + x) +
            ' ' +
            (348 - 70 * u) +
            ' ' +
            (165 - x) +
            ' ' +
            (-106 + 360 * u) +
            ' 430 ' +
            (39 + 145 * u)
          : id === 1
            ? 'M-20 ' + (45 + u * 100) + ' Q' + (155 + 80 * u) + ' ' + (428 - 340 * u) + ' 425 ' + 185 * u
            : 'M-30 ' + (243 - 83 * u) + ' Q220 ' + (-125 + 320 * u) + ' 440 ' + (168 - 137 * u)
      paths +=
        '<path d="' +
        d +
        '" stroke="url(#foil' +
        id +
        ')" opacity="' +
        (0.46 + 0.54 * Math.sin(z)) +
        '"/>'
    }
    return (
      '<svg class="art" aria-hidden="true" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="foil' +
      id +
      '" x2="1" y2=".32"><stop stop-color="' +
      c +
      '"/><stop offset=".27" stop-color="#fff"/><stop offset=".5" stop-color="' +
      b +
      '"/><stop offset=".71" stop-color="#fff"/><stop offset="1" stop-color="' +
      a +
      '"/></linearGradient></defs><g fill="none" stroke-width="1.35">' +
      paths +
      '</g></svg>'
    )
  }
  const names = [
    t('Orbit pass', '轨道通行证'),
    t('Magnetic dock', '磁吸导航'),
    t('Liquid save', '流体收藏'),
    t('Shared gallery', '共享元素画廊'),
    t('Swipe stack', '滑动卡堆'),
  ]
  const kind = config.component
  const labels = [t('Home', '主页'), t('Explore', '发现'), t('Saved', '收藏'), t('Settings', '设置')]
  const images = [t('Tidal shift', '潮汐'), t('Solar arc', '日弧'), t('Low orbit', '近地')]
  const dock = [
    'M3 10l9-8 9 8v11h-7v-7h-4v7H3z',
    'M12 2a10 10 0 1 0 .01 0M16 8l-3 5-5 3 3-5Z',
    heart,
    'M3 7h5m4 0h9M3 17h10m4 0h4M8 4v6m8 4v6',
  ]
  const css = `
 :host{display:block;width:100%;font:14px/1.3 "Segoe UI",Arial,sans-serif;color:white;--ink:${ink};--a:${a};--b:${b};--c:${c}}
 *{box-sizing:border-box}button{display:inline-flex;align-items:center;justify-content:center;font:inherit;cursor:pointer;border:0;min-height:44px;min-width:44px;background:transparent;color:inherit;padding:0;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
 button:focus-visible{outline:3px solid #fff;box-shadow:0 0 0 6px #202349;outline-offset:2px}button:active{filter:brightness(.94)}
 .room{width:100%;position:relative;display:grid;place-items:center;min-height:302px;container-type:inline-size;perspective:1050px;isolation:isolate}
 .motion{width:min(80%,390px);position:relative;transform-style:preserve-3d;text-align:center}
 .art{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
 .surface{position:relative;overflow:hidden;background:radial-gradient(ellipse 74% 140% at 105% 35%,var(--c),transparent 66%),radial-gradient(ellipse at 10% 108%,var(--a),transparent 68%),linear-gradient(123deg,var(--ink),var(--a) 72%,var(--b));box-shadow:inset 0 1px 1px #fff7,inset 0 -1px 2px #08123022,0 28px 38px -18px #14172f73,0 6px 12px -6px #17183747;border-radius:20px}
 .pass{width:100%;aspect-ratio:1.63;text-align:left;display:block;border-radius:clamp(12px,4cqw,21px);font-size:clamp(9px,2.25cqw,13px);transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) rotateZ(-6deg);transition:transform .17s ease-out}
 .pass:after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 40% 80% at var(--px,72%) var(--py,8%),#fff5,transparent);pointer-events:none}
 .pass .art{transform:scale(1.2) translate(-2%,2%)}
 .identity{position:absolute;inset:10% 7%;display:flex;flex-direction:column;align-items:start;justify-content:space-between;text-shadow:0 1px 5px #13184666}
 .identity b{display:flex;align-items:center;gap:.4em;font-size:1.3em;letter-spacing:-.04em}
 .identity strong{font-size:clamp(26px,7cqw,50px);line-height:1;letter-spacing:-.065em;font-weight:500;margin-top:auto;margin-bottom:.23em}
 .identity small,.serial{font: .85em/1.4 monospace;letter-spacing:.13em}
 .serial{position:absolute;right:7%;top:11%;background:#0d123e70;border-radius:5px;padding:4px 7px}.code{background:repeating-linear-gradient(90deg,#fff 0 2px,transparent 2px 4px,#fff 4px 5px,transparent 5px 8px,#fff 8px 12px,transparent 12px 13px);width:19%;height:15%;position:absolute;bottom:10%;right:7%}
 .rail{background:var(--ink);box-shadow:0 17px 30px -13px #16182f91;display:flex;justify-content:space-around;position:relative;padding:8px;border-radius:25px;max-width:310px;margin:auto}
 .rail button{z-index:1;flex:1;min-height:56px}
 .rail svg{pointer-events:none;transition:transform .22s}
 .bubble{position:absolute;inset:8px auto 8px 8px;width:calc(25% - 4px);border-radius:18px;background:var(--a);transition:transform .4s ${ease}}
 .desc{font-weight:600;color:var(--ink);margin-top:16px}
 .love{position:relative;background:var(--ink);padding:0 28px;min-height:72px;border-radius:40px;gap:12px;font-size:19px;box-shadow:0 15px 25px -12px #1117;isolation:isolate}
 .love:before{content:'';position:absolute;inset:0;background:var(--a);border-radius:inherit;clip-path:circle(0% at 26% 50%);transition:clip-path .5s ${ease};z-index:-1}
 .love[aria-pressed=true]:before{clip-path:circle(120% at 26% 50%)}
 .love[aria-pressed=true] svg{fill:white}
 .drop{position:absolute;width:12px;height:12px;border-radius:50%;background:var(--a);pointer-events:none;top:42%;left:25%;z-index:-2}
 .pictures{display:grid;grid-template-columns:1fr 1fr;gap:10px;height:clamp(165px,50cqw,252px)}
 .pictures button{border-radius:15px}.pictures button:first-child{grid-row:span 2}
 .pictures button:nth-child(2),.deck .surface:nth-child(2){background:linear-gradient(150deg,var(--b),var(--a) 70%,var(--ink))}
 .pictures button:nth-child(3),.deck .surface:nth-child(3){background:linear-gradient(10deg,var(--ink),var(--b))}
 .pictures b,.deck b{position:absolute;left:12px;bottom:10px;text-shadow:0 1px 4px #111;padding:3px 7px;background:#1116;border-radius:6px}
 .pictures.expanded button:not(.full){display:none}.pictures .full{grid-area:1/1/3/3}
 .deck{position:relative;height:clamp(135px,40cqw,196px);margin:0 8%;touch-action:pan-y;user-select:none}
 .deck .surface{position:absolute;inset:0;width:100%;cursor:grab;transition:transform .46s ${ease}}
 .arrows{display:flex;justify-content:center;align-items:center;gap:16px;margin-top:18px;color:var(--ink);font:13px monospace}.arrows button{background:#fff9;border-radius:50%}.arrows button:first-child svg{transform:rotate(180deg)}
 .quiet *,.quiet *:before{transition:none!important}
 @media(prefers-reduced-motion:reduce){*,*:before{transition:none!important}}
 @media(forced-colors:active){button{border:1px solid ButtonText}button[aria-pressed=true]{outline:3px solid Highlight}}
 `
  const picture = (label, i) =>
    '<button type="button" class="surface">' + art(i) + '<b>' + label + '</b></button>'
  const content = [
    '<button type="button" class="surface pass" aria-pressed="false">' +
      art(0) +
      '<span class="identity"><b>' +
      glyph(star) +
      ' Orbit</b><strong>' +
      t('All access', '全场通行') +
      '</strong><small>STUDIO 04 / ' +
      t('NIGHT', '夜场') +
      '</small></span><span class="serial">N° 0086</span><span class="code"></span></button>',
    '<div class="rail" role="group"><i class="bubble"></i>' +
      dock
        .map((d, i) => '<button type="button" aria-label="' + labels[i] + '">' + glyph(d) + '</button>')
        .join('') +
      '</div><div class="desc" aria-live="polite"></div>',
    '<button class="love" type="button" aria-pressed="false">' +
      glyph(heart, 28) +
      '<span>' +
      t('Save', '收藏') +
      '</span></button>',
    '<div class="pictures">' + images.map(picture).join('') + '</div>',
    '<div class="deck">' +
      images.map(picture).join('') +
      '</div><div class="arrows"><button type="button" aria-label="' +
      t('Previous', '上一张') +
      '">' +
      arrow +
      '</button><span aria-live="polite"></span><button type="button" aria-label="' +
      t('Next', '下一张') +
      '">' +
      arrow +
      '</button></div>',
  ][kind]
  root.innerHTML =
    '<style>' +
    css.replace(/(\d*\.\d+)s\b/g, (_, s) => Math.min(Number(s) * 1000, config.duration) + 'ms') +
    '</style><div class="room" role="group" aria-label="' +
    names[kind] +
    '"><div class="motion">' +
    content +
    '</div></div>'
  const room = $('.room'),
    motion = $('.motion')
  const animate = (el, frames, ms = 420) =>
    restore || fixed()
      ? null
      : el.animate(frames, { duration: Math.min(ms, config.duration), easing: ease })
  function emit(value) {
    if (restore) return
    const detail = { component: kind, value }
    host.dispatchEvent(new CustomEvent('prism-action', { detail, bubbles: true, composed: true }))
    onAction(detail)
  }
  let index = 0,
    drag,
    anim,
    restore = true
  if (saved?.kind === kind) index = saved.index
  if (kind === 0) {
    const pass = $('.pass')
    on(pass, 'pointermove', (e) => {
      if (fixed() || e.pointerType === 'touch') return
      const r = motion.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width,
        y = (e.clientY - r.top) / r.height
      pass.style.cssText =
        '--ry:' +
        (x - 0.5) * 24 +
        'deg;--rx:' +
        (0.5 - y) * 24 +
        'deg;--px:' +
        x * 100 +
        '%;--py:' +
        y * 100 +
        '%'
    })
    on(pass, 'pointerleave', () => (pass.style.cssText = ''))
    on(pass, 'click', () => {
      index = 1 - index
      pass.setAttribute('aria-pressed', !!index)
      $('.identity strong').textContent = index ? t('Gate 03', '入口 03') : t('All access', '全场通行')
      $('.identity small').textContent = index ? '19:30 / A–18' : 'STUDIO 04 / ' + t('NIGHT', '夜场')
      animate(pass, [
        { transform: 'rotate(-6deg) rotateY(-82deg)' },
        { transform: 'rotate(-6deg) rotateY(0deg)' },
      ])
      emit(!!index)
    })
  }
  if (kind === 1) {
    const buttons = all('.rail button')
    function pick(i) {
      index = i
      $('.bubble').style.transform = 'translateX(' + i * 100 + '%)'
      $('.desc').textContent = labels[i]
      buttons.forEach((btn, j) => btn.setAttribute('aria-pressed', i === j))
    }
    pick(index)
    buttons.forEach((btn, i) => {
      on(btn, 'click', () => {
        pick(i)
        emit(i)
      })
      on(btn, 'keydown', (e) => {
        if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
          e.preventDefault()
          const j = (i + (e.key === 'ArrowRight' ? 1 : 3)) % 4
          buttons[j].focus()
          buttons[j].click()
        }
      })
      on(btn, 'pointermove', (e) => {
        if (fixed() || e.pointerType === 'touch') return
        const r = btn.getBoundingClientRect()
        btn.firstElementChild.style.transform =
          'translate(' + (e.clientX - r.left - r.width / 2) * 0.32 + 'px,-5px) scale(1.2)'
      })
      on(btn, 'pointerleave', () => (btn.firstElementChild.style.transform = ''))
    })
  }
  if (kind === 2) {
    const btn = $('.love')
    on(btn, 'click', () => {
      index = 1 - index
      btn.setAttribute('aria-pressed', !!index)
      $('.love span').textContent = index ? t('Saved', '已收藏') : t('Save', '收藏')
      animate($('.love svg'), [
        { transform: 'scale(.6)' },
        { transform: 'scale(1.35)' },
        { transform: 'scale(1)' },
      ])
      if (index && !restore && !fixed())
        for (let i = 0; i < 10; i++) {
          const drop = document.createElement('i')
          drop.className = 'drop'
          btn.append(drop)
          const angle = (i * Math.PI) / 5
          const a = animate(
            drop,
            [
              { transform: 'scale(1)' },
              {
                transform:
                  'translate(' + Math.cos(angle) * 87 + 'px,' + Math.sin(angle) * 86 + 'px) scale(0)',
              },
            ],
            560,
          )
          a.onfinish = a.oncancel = () => drop.remove()
        }
      emit(!!index)
    })
  }
  if (kind === 3) {
    const group = $('.pictures')
    all('.pictures button').forEach((el, i) => {
      el.setAttribute('aria-expanded', 'false')
      on(el, 'click', () => {
        el.getAnimations().forEach((a) => a.cancel())
        const r = el.getBoundingClientRect(),
          open = el.classList.toggle('full')
        group.classList.toggle('expanded', open)
        el.setAttribute('aria-expanded', open)
        const d = el.getBoundingClientRect()
        animate(
          el,
          [
            {
              transformOrigin: '0 0',
              transform:
                'translate(' +
                (r.left - d.left) +
                'px,' +
                (r.top - d.top) +
                'px) scale(' +
                r.width / d.width +
                ',' +
                r.height / d.height +
                ')',
            },
            { transformOrigin: '0 0', transform: 'none' },
          ],
          480,
        )
        emit(open ? i : null)
      })
      on(el, 'keydown', (e) => {
        if (e.key === 'Escape' && el.classList.contains('full')) el.click()
      })
    })
  }
  if (kind === 4) {
    const cards = all('.deck button'),
      deck = $('.deck')
    function show(delta) {
      const focus = cards.includes(root.activeElement)
      index = (index + delta + 3) % 3
      cards.forEach((el, i) => {
        const z = (i - index + 3) % 3
        el.style.zIndex = 3 - z
        el.inert = !!z
        el.style.transition = ''
        el.style.transform =
          'translateY(' +
          -8 * z +
          'px) rotate(' +
          (z === 2 ? -8 : z * 7) +
          'deg) scale(' +
          (1 - 0.05 * z) +
          ')'
      })
      $('.arrows span').textContent = '0' + (index + 1) + ' / 03'
      if (focus) cards[index].focus({ preventScroll: true })
      if (delta) emit(index)
    }
    show(0)
    const [prev, next] = all('.arrows button')
    on(prev, 'click', () => show(-1))
    on(next, 'click', () => show(1))
    on(deck, 'keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        show(e.key === 'ArrowRight' ? 1 : -1)
      }
    })
    cards.forEach((el) =>
      on(el, 'click', (e) => {
        if (e.detail === 0 && !drag) show(1)
      }),
    )
    on(deck, 'pointerdown', (e) => {
      if (e.button || !e.isPrimary) return
      drag = { id: e.pointerId, x: e.clientX }
      deck.setPointerCapture(e.pointerId)
    })
    on(deck, 'pointermove', (e) => {
      if (e.pointerId !== drag?.id || fixed()) return
      const dx = Math.max(-90, Math.min(90, e.clientX - drag.x))
      cards[index].style.transition = 'none'
      cards[index].style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 9 + 'deg)'
    })
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture'])
      on(deck, event, (e) => {
        if (e.pointerId !== drag?.id) return
        const dx = e.clientX - drag.x
        drag = null
        show(event !== 'pointerup' ? 0 : dx > 35 ? -1 : dx < -35 || Math.abs(dx) < 6 ? 1 : 0)
      })
  }
  function update(cfg) {
    config = cfg
    anim?.cancel()
    anim = null
    room.classList.toggle('quiet', fixed())
    if (fixed()) {
      for (const el of all('*')) el.getAnimations().forEach((a) => a.cancel())
      $('.pass')?.removeAttribute('style')
      return
    }
    anim = motion.animate(
      config.frames.map((f) => ({
        offset: f.at / 100,
        opacity: f.opacity / 100,
        transform:
          'translate(' +
          f.x +
          'px,' +
          f.y +
          'px) rotate(' +
          f.rotate +
          'deg) scale(' +
          f.scale / 100 +
          ')',
        easing: config.ease,
      })),
      { duration: config.duration, fill: 'both' },
    )
  }
  if (saved?.kind === kind) {
    if (index && (kind === 0 || kind === 2)) {
      index = 0
      $('button').click()
    }
    if (kind === 3 && saved.open >= 0) all('.pictures button')[saved.open].click()
  }
  restore = false
  update(config)
  on(media, 'change', () => update(config))
  return {
    update,
    snapshot: () => ({ kind, index, open: all('.pictures button').indexOf($('.full')) }),
    seek(p) {
      if (!fixed() && anim) {
        anim.pause()
        anim.currentTime = (config.duration * p) / 100
      }
    },
    destroy() {
      aborter.abort()
      anim?.cancel()
      for (const el of all('*')) el.getAnimations().forEach((a) => a.cancel())
      root.replaceChildren()
    },
  }
}
