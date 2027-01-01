'use strict'
;(() => {
  const $ = (s) => document.getElementById(s),
    d = PrismData,
    api = DI,
    E = api.escape,
    qs = new URLSearchParams(location.search)
  let lang = qs.get('lang') === 'en' ? 1 : 0,
    sel = 0,
    chosen = -1,
    result,
    shift = [0, 0, 0],
    seq = 0,
    stored = null,
    issue = '',
    cache = null
  const t = (a, b) => (Array.isArray(a) ? a[lang] : lang ? b : a)
  const key = 'prism.design.v1',
    presets = { stay: api.sample },
    demos = {
      morning: [
        '周六想去牙科诊所洗牙，不要下午，只约上午。',
        'Book a Saturday dental cleaning. Morning only, no afternoon appointments.',
      ],
      transparent: [
        '把 PNG 图片压到 150 KB，保留透明背景。',
        'Compress a PNG image to 150 KB. Keep transparency.',
      ],
      party: [
        '做一个精品民宿预订页，三名成人，住四晚。',
        'Design a cabin booking for three adults and four nights.',
      ],
      roster: [
        '给医院做护士排班，按资质分配夜班，不能连续两晚值班。',
        'Plan nurse shifts by qualification with no consecutive nights.',
      ],
      dental: [
        '牙科诊所想让顾客在手机上挑个周六洗牙的时段。',
        'Let visitors book a dental cleaning on Saturday from their phones.',
      ],
      image: [
        '做一个把照片压到 200KB 以内的小工具，能对比压缩前后。',
        'Compress a photo to 200 KB and compare before and after.',
      ],
      concert: [
        '做一个演唱会选座页面，主色必须是 #C2410C。',
        'Build a concert seat picker. Primary color must be #C2410C.',
      ],
    }
  const settings = () => ({
    scene: $('task').value,
    ink: $('ink').value,
    brand: $('brand').value.trim(),
    layout: $('layout').value,
    sty: $('sty').value,
    font: $('font').value,
    speed: $('speed').value === '' ? null : +$('speed').value,
    shift,
    lang,
  })
  function options(list, now = '') {
    return list
      .map(
        ([v, title]) =>
          '<option value="' + E(v) + '" ' + (v === now ? 'selected' : '') + '>' + E(title) + '</option>',
      )
      .join('')
  }
  function controls(o = {}) {
    document.documentElement.lang = lang ? 'en' : 'zh-CN'
    $('headline').innerHTML = t('一个需求，<em>三种设计。</em>', 'One brief. <em>Three designs.</em>')
    $('intro').textContent = t(
      '从示例试用限定时段、透明图片压缩、多人住宿或夜班排班。核对参数后导出整页。',
      'Try shift planning, transparent images, stays or appointments. Check the details, then export.',
    )
    $('review').textContent = t('六组设计对照 ↗', 'Six comparisons ↗')
    $('review').href = 'design-review.html?lang=' + t('zh', 'en')
    $('lang').textContent = t('EN', '中文')
    $('edit').textContent = t('约束与锁定', 'Edit constraints')
    $('go').textContent = t('生成方案　 ↗', 'Generate ↗')
    $('input').setAttribute('aria-label', t('需求', 'Design brief'))
    $('library').textContent = t('设计库', 'Library')
    $('studio').textContent = t('动效工作室 ↗', 'Motion ↗')
    $('studio').href = 'composer.html?lang=' + t('zh', 'en')
    $('sample').setAttribute('aria-label', t('示例', 'Example'))
    $('sample').innerHTML = options([
      ['', t('选择示例场景', 'Try example')],
      ['try-morning', t('只约上午 · 周六', 'Saturday mornings only')],
      ['try-transparent', t('保留透明 · 150 KB', 'Keep alpha · 150 KB')],
      ['try-party', t('民宿 · 3 人 4 晚', 'Cabin · 3 adults, 4 nights')],
      ['try-roster', t('夜班 · 资格与冲突', 'Night shift planner')],
      ['try-dental', t('试用 · 周六洗牙', 'Try · Saturday cleaning')],
      ['try-image', t('试用 · 压到 200 KB', 'Try · 200 KB photo')],
      ['try-concert', t('试用 · #C2410C 选座', 'Try · #C2410C seats')],
      ...d.tasks.map((s) => [s.id, t(s.name)]),
    ])
    const menu = (id, title, list) =>
      '<label>' +
      title +
      '<select id="' +
      id +
      '">' +
      options([['', t('自动', 'Auto')], ...list], o[id]) +
      '</select></label>'
    const of = (k) => (k === 'scenes' ? d.tasks : d[k]).map((s) => [s.id, t(s.name)])
    $('locks').innerHTML =
      menu('task', t('纠正场景', 'Task override'), of('scenes')) +
      '<label>' +
      t('精确主色', 'Exact brand color') +
      '<input id="brand" maxlength="48" placeholder="#C2410C / rgb(…)" autocomplete="off"></label>' +
      menu('ink', t('锁定配色', 'Lock palette'), of('palettes')) +
      menu('layout', t('锁定布局', 'Lock grid'), [
        ['single', t('单列', 'Single')],
        ['split', t('两栏', 'Split')],
        ['ledger', t('侧栏', 'Sidebar')],
      ]) +
      menu('sty', t('视觉风格', 'Style'), of('styles')) +
      menu('font', t('字体', 'Type'), of('fonts')) +
      '<label>' +
      t('动效时长', 'Motion') +
      ' (ms)<input id="speed" type="number" min="0" max="4000" placeholder="Auto"></label>'
    $('brand').value = o.brand ?? ''
    $('speed').value = o.speed ?? ''
    $('task').value = o.scene || ''
  }
  function save() {
    if (!result?.options.length) return
    try {
      if (localStorage.getItem(key) !== stored) {
        issue = t(
          '另一标签页已修改草稿，请导出后刷新。',
          'Draft changed elsewhere. Export before refreshing.',
        )
        $('notice').textContent = issue
        return
      }
      const raw = JSON.stringify({ options: result.options, sel, chosen, shift, params: settings() })
      localStorage.setItem(key, raw)
      stored = raw
    } catch {
      issue = t('本地存储不可用，请下载工程。', 'Storage unavailable. Export your project.')
      $('notice').textContent = issue
    }
  }
  function ensure(type) {
    if (!['stay', 'brew'].includes(type) || globalThis.prismArt?.[type]) return Promise.resolve()
    return new Promise((resolve) => {
      const s = document.createElement('script')
      s.src = 'art-' + type + '.js'
      s.onload = s.onerror = resolve
      document.head.append(s)
    })
  }
  async function generate(one = -1) {
    if (one < 0) shift = [0, 0, 0]
    else shift[one]++
    const op = settings(),
      brief = $('input').value
    if (!brief.trim() && result?.options.length) {
      const slots = one < 0 ? [0, 1, 2] : [one]
      const out = result.options.slice()
      for (const i of slots) {
        const prior = out[i],
          ms = op.speed ?? prior.ms
        if (
          ms < prior.bounds.min ||
          ms > prior.bounds.max ||
          (prior.bounds.exact != null && prior.bounds.exact !== ms) ||
          (!prior.ms && ms)
        ) {
          $('notice').textContent = t(
            '原草稿有时长限制，请重新输入需求。',
            'Re-enter the brief to change timing limits.',
          )
          return
        }
        const item = op.scene || prior.scene
        const palette = d.palettes.find((s) => s.id === (op.ink || prior.ink))
        if (prior.avoid.includes(['iris', 'green', 'orange', 'pink', 'mono', 'navy'][palette.family])) {
          $('notice').textContent = t('该颜色已禁用', 'Color excluded')
          return
        }
        const proposal = api.generate('', {
          ...op,
          brand: '',
          scene: item,
          ink: palette.id,
          layout: op.layout || prior.structure,
          speed: ms,
        }).options[i]
        if (!proposal) {
          $('notice').textContent = t('请检查精确主色或时长。', 'Check the brand color or timing.')
          return
        }
        if (prior.intent && item === prior.scene) proposal.intent = prior.intent
        if (prior.blocked) proposal.blocked = prior.blocked
        const saved = { ...prior.colors }
        if (op.brand) saved.primary = prismPlan.parseColor(op.brand)
        else delete saved.primary
        if (Object.keys(saved).length) proposal.colors = saved
        else delete proposal.colors
        proposal.bounds = prior.bounds
        proposal.avoid = prior.avoid
        proposal.component = prior.component
        proposal.success = prior.success
        if (!api.resolveRoles(proposal.tokens, palette, prior.avoid, prior.success)) {
          $('notice').textContent = t(
            '色板中的角色与禁用项冲突，请换一套。',
            'A color role conflicts with exclusions. Choose another palette.',
          )
          return
        }
        if (!api.customize(proposal.tokens, proposal)) {
          $('notice').textContent = t('精确色值与禁用项冲突。', 'An exact color is excluded.')
          return
        }
        out[i] = proposal
      }
      const id = out[0].scene
      await ensure(id)
      result = { options: out, item: d.tasks.find((s) => s.id === id) || d.fallback }
      chosen = -1
      $('delivery').hidden = true
      show(one)
      save()
      return
    }
    const next = api.generate(brief, op),
      token = ++seq
    await ensure(next.item.id)
    if (token !== seq) return
    const prev = result
    if (cache !== null && cache !== brief) one = -1
    if (!next.options.length || !prev?.options.length || next.item.id !== prev.item.id) one = -1
    if (one >= 0 && next.options.length && prev?.options.length && next.item.id === prev.item.id) {
      next.options = prev.options.map((s, j) => (j === one ? next.options[j] : s))
    }
    result = next
    chosen = -1
    cache = brief
    $('delivery').hidden = true
    show(one)
    save()
  }
  const names = () =>
    result.item.id === 'stay'
      ? [t('房态优先', 'Availability'), t('空间优先', 'The space'), t('价格优先', 'Total first')]
      : [t('直接操作', 'Direct'), t('探索比较', 'Compare'), t('先看摘要', 'Review')]
  function show(one = -1) {
    const { p, item, options: opts } = result
    $('notice').textContent = result.issue || result.scope || issue
    $('facts').innerHTML =
      '<b>' +
      E(t(item.name)) +
      '</b><span>' +
      E((result.hits || []).slice(0, 3).join(' · ')) +
      '</span>' +
      (opts.length
        ? '<span>' +
          (opts[0].colors?.primary
            ? '<i style="display:inline-block;vertical-align:middle;width:13px;height:13px;border:1px solid #888;border-radius:50%;background:' +
              opts[0].tokens.primary +
              '"></i> ' +
              E(opts[0].tokens.primary.toUpperCase()) +
              '　'
            : '') +
          opts[0].ms +
          ' ms</span><span>' +
          t('已排除 ', 'Excluded ') +
          E(
            opts[0].avoid
              .map((x) =>
                lang
                  ? x
                  : {
                      autoplay: '自动播放',
                      swipe: '轮播',
                      iris: '蓝紫',
                      green: '绿色',
                      navy: '深蓝',
                      pink: '粉色',
                      orange: '橙色',
                      mono: '黑白',
                      favorite: '收藏',
                      dock: '导航',
                      gallery: '画廊',
                    }[x] || x,
              )
              .join(' / ') || '—',
          ) +
          '</span>'
        : '')
    const intent = opts[0]?.intent
    if (intent) {
      const values = []
      if (intent.adults)
        values.push(intent.adults + t(' 位成人', ' adults') + ' · ' + intent.nights + t(' 晚', ' nights'))
      if (intent.nightly) values.push('¥' + intent.nightly + t(' / 晚', ' / night'))
      if (intent.kb)
        values.push(
          intent.kb +
            ' KB · ' +
            (intent.format || 'jpeg').toUpperCase() +
            (intent.alpha ? t(' · 保留透明', ' · Keep alpha') : ''),
        )
      if (intent.weekday != null)
        values.push(
          t(
            '周' + '日一二三四五六'[intent.weekday],
            ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][intent.weekday],
          ),
        )
      if (intent.slot != null) values.push(['09:30', '11:00', '14:30'][intent.slot])
      if (intent.period) values.push(intent.period === 'am' ? t('仅上午', 'AM only') : t('仅下午', 'PM only'))
      if (values.length) {
        const detail = document.createElement('span')
        detail.textContent = values.join(' · ')
        $('facts').append(detail)
      }
    }
    $('evidence').textContent = p
      ? p.trace.map((x) => x.kind + '「' + x.source + '」' + (x.hard ? ' ◆' : '')).join('  ·  ') +
        ' · ' +
        p.constraint +
        ' ' +
        JSON.stringify(result.top) +
        (result.excludedRoles?.length
          ? t(' · 排除色值示例 ', ' · Excluded roles ') + result.excludedRoles.join(' / ')
          : '') +
        ' · ' +
        t('任务 / 设备 / 密度 / 偏好 / 成本 / 品牌', 'Task / device / density / preference / cost / brand') +
        ' ' +
        (result.weights || [])
          .map(
            (w) =>
              'S' + w.id + ' = ' + [w.task, w.device, w.density, w.preference, w.cost, w.brand].join('+'),
          )
          .join(' · ')
      : t('已恢复参数，需求原文未保存。', 'Settings restored. The brief was not stored.')
    if (result.issue) $('constraints').open = true
    if (p && result.issue && p.trace.length)
      $('notice').textContent +=
        ' ' +
        p.trace
          .filter((r) => r.hard)
          .map((r) => r.source)
          .join(' · ')
    $('switcher').replaceChildren()
    if (one < 0 || !opts.length) $('board').replaceChildren()
    opts.forEach((c, i) => {
      const n = names()[i],
        id = 'ABC'[i],
        b = document.createElement('button')
      b.textContent = id + ' ' + n
      b.onclick = () => switchTo(i)
      $('switcher').append(b)
      if (one >= 0 && i !== one) return
      const card = document.createElement('article')
      const why =
        item.id === 'stay'
          ? [
              t(
                '先查可订日期，适合行程已定的旅客。房型放在日期下方。',
                'For fixed dates. Room choice comes second.',
              ),
              t(
                '先比较房型和环境，查看费用需要多滚动一次。',
                'For discovery. Pricing sits below the larger image.',
              ),
              t(
                '优先核对费用与退订规则，缩小空间照片。',
                'For budget checks. Compact imagery leaves room for fees.',
              ),
            ]
          : [
              t('熟悉流程的用户可直接操作，背景信息较少。', 'Fast repeat tasks, less context.'),
              t('先看选项差异，再做选择，多一步确认。', 'Compare choices before acting. One more step.'),
              t(
                '先核对结果再调整，控件位于摘要之后。',
                'Review the outcome first. Controls follow the summary.',
              ),
            ]
      card.innerHTML =
        '<div class="bar"><h2><span class="idx">' +
        id +
        '</span>' +
        n +
        '</h2><div><button class="again" aria-label="' +
        t('换一版', 'Regenerate') +
        id +
        '">↻</button><button class="expand" aria-label="' +
        t('放大', 'Expand') +
        id +
        '">↗</button></div></div><iframe sandbox="allow-scripts" title="' +
        n +
        '"></iframe><p>' +
        why[i] +
        '</p><div class="actions"><button class="pick cta">' +
        t('选定并导出', 'Select') +
        '</button><button class="download">HTML ↓</button></div>'
      const q = (s) => card.querySelector(s)
      if (i !== sel && matchMedia('(max-width:1020px)').matches) q('iframe').loading = 'lazy'
      if (c.scene === 'image') q('iframe').sandbox.add('allow-downloads')
      q('iframe').srcdoc = api.bundle(c)
      q('.expand').onclick = () => {
        const frame = q('iframe')
        $('heading').textContent = n
        card.classList.add('full')
        const prev = document.activeElement
        document.body.style.overflow = 'hidden'
        const exit = document.createElement('button')
        exit.textContent = t('退出放大 ×', 'Close ×')
        exit.className = 'exit'
        card.append(exit)
        exit.focus()
        for (const el of document.querySelectorAll(
          'body>header,.hero,.meta,#switcher,#board article:not(.full),#delivery,footer',
        ))
          el.inert = true
        exit.onclick = () => {
          document.querySelectorAll('[inert]').forEach((el) => (el.inert = false))
          exit.remove()
          card.classList.remove('full')
          document.body.style.overflow = ''
          prev.focus()
        }
      }
      q('.again').onclick = () => {
        if (cache !== null && cache !== $('input').value) {
          $('notice').textContent = t(
            '需求有变化，请先生成完整方案。',
            'Regenerate all after editing the brief.',
          )
          return
        }
        generate(i)
      }
      q('.download').onclick = () => download(c.scene + '-' + id + '.html', api.bundle(c))
      q('.pick').onclick = () => select(i)
      if (one >= 0) $('board').children[i].replaceWith(card)
      else $('board').append(card)
    })
    switchTo(sel, false)
  }
  function switchTo(i, persist = true) {
    sel = i
    ;[...$('board').children].forEach((a, j) => {
      a.classList.toggle('off', i !== j)
      if (i === j) a.querySelector('iframe').loading = 'eager'
      $('switcher').children[j].setAttribute('aria-pressed', i === j)
    })
    if (persist) save()
  }
  function download(name, text) {
    const a = document.createElement('a'),
      u = URL.createObjectURL(new Blob([text], { type: 'application/octet-stream' }))
    a.href = u
    a.download = name
    a.click()
    setTimeout(() => URL.revokeObjectURL(u), 2000)
  }
  function select(i, scroll = true) {
    chosen = i
    switchTo(i)
    const c = result.options[i],
      box = $('delivery')
    ;[...$('board').children].forEach((a, j) => a.classList.toggle('selected', i === j))
    box.hidden = false
    box.querySelector('h2').textContent = 'ABC'[i] + '  /  ' + names()[i]
    box.querySelector('p').textContent = t(
      '使用本地示例数据，已移除需求原文。HTML 为整页。React、Vue 等由工作室导出单个组件。',
      'Sample data only. No raw brief. HTML exports the page. Motion Studio exports individual components.',
    )
    const files = {
      'DESIGN.md': api.md(c),
      'tokens.css': api.css(c),
      'project.json': JSON.stringify(c, null, 2),
      'index.html': api.bundle(c),
    }
    $('doc').textContent = files['DESIGN.md']
    $('files').replaceChildren()
    for (const [k, v] of Object.entries(files)) {
      const b = document.createElement('button')
      b.textContent = k + ' ↓'
      b.onclick = () => download(k, v)
      $('files').append(b)
    }
    const a = document.createElement('a')
    a.textContent =
      c.component == null
        ? t('原生日期 · 另开工作室', 'Native dates · Studio')
        : t('编辑组件动效 ↗', 'Tune motion ↗')
    a.href =
      $('studio').href +
      (c.component == null
        ? ''
        : '&component=' +
          c.component +
          '&ms=' +
          c.ms +
          '&ink=' +
          d.palettes.find((p) => p.id === c.ink).family +
          (c.colors?.primary ? '&brand=' + encodeURIComponent(c.colors.primary) : ''))
    a.target = '_blank'
    a.rel = 'noopener'
    $('files').append(a)
    if (scroll) box.scrollIntoView({ block: 'start' })
  }
  $('lang').onclick = () => {
    const o = settings(),
      prev = chosen
    lang = 1 - lang
    controls(o)
    if (result) {
      result.options.forEach((c) => (c.lang = lang))
      show()
      if (prev >= 0) select(prev, false)
    }
  }
  $('sample').onchange = () => {
    issue = ''
    const id = $('sample').value
    if (!id) return
    const item = d.tasks.find((x) => x.id === id)
    controls()
    $('input').value = t(item ? presets[id] || item.name : demos[id.slice(4)])
    $('task').value = item ? id : ''
    sel = 0
    generate()
  }
  document.querySelector('form').onsubmit = (e) => {
    e.preventDefault()
    generate()
  }
  $('input').oninput = () => {
    issue = ''
    $('task').value = ''
    $('delivery').hidden = true
    chosen = -1
  }
  $('locks').onchange = () => generate()
  $('close').onclick = () => $('modal').close()
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelector('.exit')?.click()
  })
  const uploader = document.createElement('input')
  uploader.type = 'file'
  uploader.accept = '.json'
  uploader.hidden = true
  document.body.append(uploader)
  const openFile = document.createElement('button')
  openFile.type = 'button'
  openFile.textContent = 'JSON ↑'
  openFile.onclick = () => uploader.click()
  $('locks').append(openFile)
  $('constraints').append(openFile)
  uploader.onchange = async () => {
    const file = uploader.files[0]
    if (!file) return
    uploader.value = ''
    try {
      if (file.size > 65536) throw Error()
      const c = api.validate(JSON.parse(await file.text()))
      lang = c.lang
      controls({
        scene: c.scene,
        layout: c.structure,
        ink: c.ink,
        brand: c.colors?.primary,
        sty: c.style,
        font: c.font,
        speed: c.ms,
      })
      $('input').value = ''
      $('input').placeholder = t(
        '工程已载入。输入新需求重新生成。',
        'Project loaded. Enter a fresh brief to regenerate.',
      )
      shift = [0, 0, 0]
      shift[c.variant] = c.rev
      const item = d.tasks.find((s) => s.id === c.scene) || d.fallback
      await ensure(item.id)
      result = { item, options: [0, 1, 2].map((variant) => ({ ...c, variant })) }
      issue = t('已导入，另外两套沿用该工程的参数。', 'Imported. Other views use the same settings.')
      show()
      select(c.variant)
    } catch {
      $('notice').textContent = t('文件无效，原工程已保留。', 'Invalid project. Current design retained.')
    }
  }
  $('library').onclick = () => openLibrary()
  function openLibrary() {
    $('heading').textContent = t('设计库 · 共 311 项', 'Library · 311 entries')
    $('content').innerHTML =
      '<div id="search"><select aria-label="Catalog" id="kind">' +
      options([
        ['scenes', t('行业场景', 'Tasks')],
        ['styles', t('视觉风格', 'Visual styles')],
        ['palettes', t('配色', 'Palettes')],
        ['fonts', t('字体', 'Type')],
      ]) +
      '</select><input type="search" id="find" placeholder="' +
      t('输入名称或 ID', 'Search by name or ID') +
      '"><span id="found"></span></div><section class="catalog" id="results"></section>'
    const refresh = () => {
      const k = $('kind').value,
        term = $('find').value.trim().toLowerCase(),
        arr = (k === 'scenes' ? d.tasks : d[k]).filter((s) =>
          [s.id, ...s.name, ...s.aliases, ...(s.use || [])].some((x) => x.toLowerCase().includes(term)),
        )
      $('found').textContent = arr.length + ' / ' + (k === 'scenes' ? d.tasks : d[k]).length
      $('results').replaceChildren()
      for (const s of arr) {
        const card = document.createElement('article')
        const block = (tag, text) => {
          let n = document.createElement(tag)
          n.textContent = text
          card.append(n)
          return n
        }
        block('small', s.id + '　 ·　' + (s.use ? t(s.use) : t(s.domain)))
        block('h3', t(s.name))
        if (k === 'scenes') {
          block('p', t(s.audience) + ' → ' + t(s.action))
          block('p', t(s.fields))
          block('p', t(s.reason))
          block('p', t(s.mobile))
          block('p', t(s.empty) + ' → ' + t(s.recovery) + ' · ' + t(s.avoid))
          block('small', s.styles.map((i) => t(d.styles[i].name)).join(' / '))
        } else {
          const m = block('div', '')
          m.className = 'mock'
          if (k === 'styles') {
            m.style.cssText =
              'padding:' +
              s.gap +
              'px;background:' +
              ['#f7f3ed', '#e3ecec', '#eeeefa'][s.family % 3] +
              ';border-radius:' +
              s.radius +
              'px;display:grid;gap:8px;grid-template-columns:' +
              ['1fr', '3fr 2fr', '2fr 3fr', '1fr 3fr', '1fr', '1fr'][s.family]
            m.innerHTML =
              '<b style="font:' +
              s.weight +
              ' ' +
              s.scale +
              'px/1.2 ' +
              (s.detail % 2 ? 'sans-serif' : 'Georgia,serif') +
              '">' +
              t(s.hierarchy) +
              '</b><span style="border-' +
              ['top', 'left', 'bottom', 'right'][s.detail % 4] +
              ':3px solid;padding:6px">' +
              t(s.example) +
              '</span>'
            block(
              'p',
              [s.grid, s.control, s.image, s.colors, s.accent, s.interaction].map(t).join(' · ') +
                ' · ' +
                s.motion +
                'ms',
            )
          } else if (k === 'palettes') {
            m.style.background = s.bg
            m.style.color = s.text
            for (const a of ['text', 'primary', 'muted', 'line', 'success', 'warning', 'danger']) {
              const i = document.createElement('i')
              i.style.background = s[a]
              i.title = a + ' ' + s[a]
              m.append(i)
            }
            m.append(document.createElement('br'), s.primary + ' / ' + s.bg)
            const checks = d.audit(s)
            block(
              'p',
              s.mode +
                ' · ' +
                checks.filter((x) => x.pass).length +
                '/' +
                checks.length +
                ' ' +
                t('对比度配对达标', 'contrast pairs passed'),
            )
          } else {
            m.style.cssText =
              'font-family:' + s.body + ';line-height:' + s.leading + ';overflow-wrap:anywhere;'
            m.innerHTML =
              '<b style="font-family:var(--head);font-size:26px">山谷 Valley</b><br>十二月的第一场冬雪<br>InterdisciplinaryResearch<br><strong style="font-family:var(--num);font-variant-numeric:tabular-nums">12/31 · ¥1,720.60</strong>'
            m.style.setProperty('--head', s.title)
            m.style.setProperty('--num', s.num)
            block('p', s.sizes.join('/') + 'px · ' + s.weights.join('/') + ' · ' + s.leading)
            block('p', t(s.source))
          }
          block('p', t(s.reason) + ' · ' + t('慎用 ', 'Avoid for ') + t(s.exclude))
        }
        block('button', t('应用', 'Apply')).onclick = () => {
          $('modal').close()
          if (k === 'scenes') {
            $('sample').value = s.id
            $('sample').onchange()
          } else {
            $({ styles: 'sty', fonts: 'font', palettes: 'ink' }[k]).value = s.id
            $('constraints').open = true
            generate()
          }
        }
        $('results').append(card)
      }
    }
    $('kind').onchange = () => {
      $('find').value = ''
      refresh()
    }
    $('find').oninput = refresh
    refresh()
    $('modal').showModal()
  }
  async function init() {
    controls()
    try {
      stored = localStorage.getItem(key)
      if (stored && !qs.has('scene')) {
        const x = JSON.parse(stored)
        if (!x.options || x.options.length !== 3 || !Number.isInteger(x.sel) || x.sel < 0 || x.sel > 2)
          throw Error()
        const item = [...d.tasks, d.fallback].find((s) => s?.id === x.options[0].scene)
        if (!item) throw Error()
        if (!qs.has('lang') && [0, 1].includes(x.options[0]?.lang)) lang = x.options[0].lang
        const opts = x.options.map((c, i) => restore(c, i, item))
        result = { item, options: opts }
        sel = x.sel
        shift = opts.map((c) => c.rev)
        controls({ ...x.params, brand: x.params?.brand || opts[0].colors?.primary })
        $('input').value = ''
        await ensure(item.id)
        $('input').placeholder = t(
          '已恢复草稿。输入新需求即可重新生成。',
          'Restored. Enter a new brief to regenerate.',
        )
        issue = t('已恢复 · 未保存需求原文', 'Restored · Original brief omitted')
        show()
        if (x.chosen >= 0 && x.chosen <= 2) select(x.chosen, false)
        return
      }
    } catch {
      issue = t('草稿无效或存储不可用。', 'Invalid draft or storage unavailable.')
    }
    $('input').value = t(api.sample)
    await generate()
  }
  function restore(c, i, item) {
    if (c.variant !== i || c.scene !== item.id) throw Error()
    return { ...api.validate(c), lang }
  }

  init()
})()
