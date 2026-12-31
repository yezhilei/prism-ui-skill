'use strict'
;(() => {
  const D = globalThis.PrismData,
    plan = typeof require === 'function' ? require('./composer-rules.js') : prismPlan
  const sample = [
    '做一个手机端精品民宿预订页。两位成人住两晚，首页就能改日期、看总价和取消条款。用米白和墨绿，不用紫色、轮播、3D 和自动播放。动效不超过 200ms，系统要求减少动态效果时直接显示最终状态。中英文都要能用。',
    'Design a mobile boutique cabin booking for two adults, two nights. Show dates, total and cancellation terms up front. Ivory and forest green. No purple, carousel, 3D or autoplay. Motion at most 200ms. Respect system reduced motion. Bilingual.',
  ]
  const tr = (v, l) => (Array.isArray(v) ? v[l] : v)
  // 用分句识别任务。先剔除排除项，再让明确目标、改口与动作组合优先。
  const sceneIndex = D.scenes.map((item) => ({
    item,
    words: [...new Set([...item.name, ...item.aliases])].map((raw) => {
      const word = raw.toLowerCase()
      const broad =
        /^(?:booking|book|stay|build|event|studio|quality|image|photo|hours|light|type|match|motion|map|trip|support|release|leave|team|park|course|sound|video|store|shop|appointment|guide|print|manual|desk|brand|seat|design|price|learning|asset|stock|check|issue|report|plan|read|rate|travel|repair|room|cloud|bug)$/.test(
          word,
        )
      const regex = /^[\w -]+$/.test(word) ? new RegExp('\\b' + word + 's?\\b') : null
      return { raw, word, regex, broad }
    }),
  }))
  const combinations = {
    desk: /\b(?:coworking|co-working|hot desk|desk (?:reservation|booking)|(?:book|reserve|rent).{0,12}desk)\b|共享工位|办公桌预订/,
    invoice:
      /(核对|复核|核验|检查|勾选|审核|查验).{0,6}发票|发票.{0,6}(核对|审核|查验)|(?:verify|check|review|match).{0,12}invoices?/,
    ads: /ad(?:vertising)? (?:spend|budget|campaign)|投放预算|广告费|渠道投放/,
    hire: /面试|候选人.{0,6}(?:排期|安排|日程)|interview (?:slot|schedul)/,
    team: /kanban|团队看板|任务看板|跨列拖动/,
    park: /parking (?:spot|space|lot|reservation)|reserve.{0,8}parking|预约停车|停车位|预订车位/,
    guide: /知识库|操作手册|knowledge base|documentation search/,
    dental:
      /(?:dental (?:visit|appointment|booking)|洗牙|洁牙|清洁牙齿|口腔清洁|牙齿清洁|牙结石|dental clean|teeth.{0,12}clean|clean.{0,12}teeth|scaling and polishing|dentist.{0,16}(?:appointment|visit|book))/,
    image:
      /(?:(?:图[片像]?|照片|相片|头像|证件照|上传照|照⽚|photo|image|picture|png|jpe?g|webp).{0,32}(?:压[到成缩小至]|瘦身|减小|体积|缩[到小至]|小于|控制在|不超过|减肥|compress|shrink|smaller|reduc|under|\d\s*[mk]i?b)|(?:压缩|缩小|精简|减小|compress|shrink|smaller|reduce|resize).{0,28}(?:图|照片|相片|头像|photo|image|picture|png|jpe?g|webp))/,
    concert: /(?:演唱会|音乐会|演出|concert|gig).{0,18}(?:座|票|seat|ticket)|(?:seat|ticket).{0,12}concert/,
    stay: /(?:酒店|住两晚|民宿|旅店|客栈|入住|hotel|cabin|guest ?house|airbnb|bed and breakfast)/,
    clinic: /(?:预约|挂号|挂个).{0,10}(?:门诊|科室|医生|大夫|医院)|doctor.{0,10}appointment/,
    expense: /报销|reimburse|expense.{0,16}(?:claim|review|approv)/,
    photo: /摄影.{0,10}(?:作品|画廊)|photograph.{0,14}(?:portfolio|gallery)/,
    metro: /地铁.{0,12}(?:站|换乘|转车|路线)|(?:metro|subway).{0,10}(?:line|route|transfer)/,
    support: /工单(?:提交|处理|指派)|售后.{0,10}(?:工单|报修|维修)|support.{0,10}ticket/,
    law: /律师事务所|律所|law firm|legal practice/,
  }
  function scoreScenes(text, scene) {
    const input = text.slice(0, 2000).toLowerCase().normalize('NFKC').trim()
    const clauses = input
      .replace(
        /(?:as (?:a )?(?:visual )?(?:reference|inspiration) for |以.{1,14}为参考[来做]*|作为参考来做)/g,
        ',focus on ',
      )
      .replace(/(?:^|[,:;。])\s*(?:correction|update)([^:。]*):/g, ',previously $1,actually ')
      .replace(/(想给|准备给|我给)(.{1,28}?)(?:加一个|新增|添加|加个|增加)/g, '已有$2,只做')
      .replace(/(?:not only|不只是|不但|不仅)/g, '')
      .replace(
        /(不要|禁止|避免|不用|不做|没有|别用|别做|排除|无需|no |avoid |without |exclude )([^,.;!?。！？\n]{1,38}?)(?=改做|改用|换成|而是|只做|只要|但是|改成|我要|帮我|做个|做一个|请做|想做|but |instead |build |create |design |use )/g,
        '$1$2,',
      )
      .split(
        /[,;。!?！？\n]|\.(?!\d)|\bbut\b|(?=而是|只做|改做|换成|改为|改成|不是|不要|不做|别做|而非|不需要|只保留|(?:\binstead of\b|\brather than\b|\bnot a\b|\bnot an\b))/,
      )
      .map((part) => part.trim())
      .filter(Boolean)
    if (
      /照片|相片|图片|头像|photo|image|jpeg|png/.test(input) &&
      clauses.some((s) =>
        /^(?!.*(?:不要|不做|避免|without|avoid)).*(?:缩到|压到|压缩|压至|shrink|compress|reduce).{0,16}\d+\s*[km](?!s)/.test(
          s,
        ),
      )
    )
      clauses.push('图片压缩')
    const scores = sceneIndex.map(({ item, words }) => {
      let best = 0,
        hits = [],
        reject = false
      for (const [index, part] of clauses.entries()) {
        const correction =
          /^(?:换成|改做|改成|改为|最终|实际|还是|最后|现在|而是|只想|要做|只做|只要|只保留|实际需要|actually|instead(?! of)|switch to|now |finally|rather build|change (?:it )?to|i meant|make it)/.test(
            part,
          )
        const negative =
          /^(?:(?:我|我们|请|这个|这次|其实|页面|项目|暂时|i |we )\s*)?(?:先不|别做|不是|不做|不要|不需要|不用|不想|不再|而非|忽略|取消|排除|去掉|并非|拒绝|ignore |discard |no |not |do not |don't |avoid |exclude |skip |without |instead of |rather than |forget |never )/.test(
            part,
          )
        const matches = words.filter(
          ({ word, regex, broad }) =>
            (!broad || input === word) && (regex ? regex.test(part) : part.includes(word)),
        )
        const combined = part.match(combinations[item.id] || /a^/)?.[0]
        if (!matches.length && !combined) continue
        if (
          negative ||
          /(?:不做了|不用改|取消了|不需要了|不要了|算了|is out|is no longer needed)$/.test(part)
        ) {
          reject = true
          best = 0
          hits = []
          continue
        }
        if (reject && !correction) continue
        reject = false
        const historical =
          /^(?:之前|原来|原先|本来|最初|先前|previously|originally|we planned|at first|our existing|our old|the previous|原有|已有|过去|原本)/.test(
            part,
          ) || /做好了|已经上线|已完成|旧系统|之前的需求/.test(part)
        const secondary =
          /^(?:附带|顺带|附加|仅作|其次|保留|次要|另外|顺便|optional|secondary|also |keep )|仅作参考|仅供参考|for reference/.test(
            part,
          )
        const focus =
          /只(?:画|做|设计|需要|想|用于|要|保留|实现)|重点|优先|核心|最重要|主要|主任务|请设计|帮(?:我|我们)(?:搭|做|设计)|^(?:build|create|design|implement|develop) (?:a |an |the )?|focus on|primarily|priority|main task|only (?:need|for|build|design|want)|new page|new task|instead$/.test(
            part,
          )
        const score =
          Math.max(1, ...matches.map((x) => Math.min(26, x.word.length * (x.regex ? 1 : 2)))) +
          (combined ? 24 : 0) +
          (focus ? 55 : 0) +
          (correction ? 72 + index : 0)
        const weight = historical || secondary ? 0.1 : 1
        if (score * weight >= best) {
          best = score * weight
          hits = [...new Set([...matches.map((x) => x.raw), ...(combined ? [combined] : [])])]
        }
      }
      const exact = item.name.some((w) => w.toLowerCase() === input) || input === item.id
      return { item, hits, score: scene === item.id ? 1000 : exact ? 500 : Math.round(best * 100) / 100 }
    })
    return scores.sort((a, b) => b.score - a.score || a.item.id.localeCompare(b.item.id))
  }
  function readIntent(text, item) {
    const out = {}
    const q = text.normalize('NFKC').toLowerCase()
    if (item.type === 'slot') {
      const days = ['日', '一', '二', '三', '四', '五', '六']
      const en = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
      for (const m of q.matchAll(
        /(?:周|星期|礼拜)([一二三四五六日天])|\b(sun|mon|tue|wed|thu|fri|sat)(?:day|sday|nesday|rsday|urday)?s?\b/g,
      )) {
        if (
          /避开|别选|不要|except |not |avoid /.test(
            q
              .slice(0, m.index)
              .split(/[,;。.!?\n]/)
              .at(-1)
              .slice(-7),
          )
        )
          continue
        out.weekday = m[1] ? days.indexOf(m[1].replace('天', '日')) : en.indexOf(m[2])
      }
      if (/下午|afternoon/.test(q)) out.slot = 2
    }
    if (item.id === 'image') {
      const sizes = [...q.matchAll(/(\d+(?:\.\d+)?)\s*(k(?:i?b)?|m(?:i?b)?|兆)(?![a-z])/g)]
      let best = -1
      for (const m of sizes) {
        const prefix = q
          .slice(0, m.index)
          .split(/[,;。!?\n]/)
          .at(-1)
          .slice(-24)
        const suffix = q.slice(m.index + m[0].length, m.index + m[0].length + 10)
        const target =
          /(?:为|到|至|目标|上限|控制在|小于|不超过|改成|不高于|to|limit|target|under|below|within|at most|<=|≤)\s*$/.test(
            prefix,
          ) || /^\s*(?:以内|以下|封顶|or less|max)/.test(suffix)
        if (
          !target &&
          /(?:原图|源文件|上传前|输入大小|original|input|source|from|instead of|不要|不是|not )/.test(prefix)
        )
          continue
        const score = target ? 2 : 1
        if (score < best) continue
        const n = Math.floor(+m[1] * (m[2][0] === 'k' ? 1 : 1024))
        if (n > 0 && n <= 8192) {
          out.kb = n
          best = score
        }
      }
    }
    return out
  }

  const escape = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';')
  const vars = (c) =>
    Object.entries(c.tokens)
      .map(([k, v]) => '--' + k + ':' + v + ';')
      .join('\n')
  const css = (c) => ':root{\n' + vars(c) + '\n}'
  // 色系标签之外还要检查真实角色。低彩度中性色不按其近似色相误杀。
  const families = ['iris', 'green', 'orange', 'pink', 'mono', 'navy']
  function hueFamily(hex) {
    const [r, g, b] = hex
      .slice(1)
      .match(/../g)
      .map((x) => parseInt(x, 16))
    const high = Math.max(r, g, b),
      range = high - Math.min(r, g, b)
    if (range < 13) return -1
    const h =
      ((high === r ? (g - b) / range : high === g ? 2 + (b - r) / range : 4 + (r - g) / range) * 60 + 360) %
      360
    if (h >= 183 && h < 255) return 5
    if (h >= 255 && h < 303) return 0
    if (h >= 303 && h < 350) return 3
    if (h >= 12 && h < 55) return 2
    if (h >= 65 && h < 183) return 1
    return -1
  }
  const colorRoles = [
    'primary',
    'bg',
    'surface',
    'text',
    'muted',
    'focus',
    'hover',
    'active',
    'line',
    'on',
    'danger',
  ]
  const roleMap = new Map(D.palettes.map((z) => [z.id, colorRoles.map((k) => hueFamily(z[k]))]))
  function allowed(z, banned) {
    return !banned.includes(z.family) && !roleMap.get(z.id).some((i) => banned.includes(i))
  }
  function resolveRoles(tokens, palette, avoid, success) {
    const bans = families.flatMap((f, i) => (avoid.includes(f) ? [i] : []))
    if (!allowed(palette, bans) || bans.includes(success)) return false
    if (success !== undefined) tokens.success = D.successColor(success, palette)
    for (const k of ['success', 'warning']) {
      if (bans.includes(hueFamily(tokens[k]))) tokens[k] = palette.text
    }
    return true
  }
  function blend(hex, target, amount) {
    const rgb = (v) =>
      v
        .slice(1)
        .match(/../g)
        .map((x) => parseInt(x, 16))
    const b = rgb(target)
    return (
      '#' +
      rgb(hex)
        .map((x, i) =>
          Math.round(x + (b[i] - x) * amount)
            .toString(16)
            .padStart(2, '0'),
        )
        .join('')
    )
  }
  function readable(color, bgs, limit = 4.5) {
    for (let i = 0; i <= 100; i++)
      for (const to of ['#000000', '#ffffff']) {
        const ink = blend(color, to, i / 100)
        if (bgs.every((bg) => D.contrast(ink, bg) >= limit)) return ink
      }
    return null
  }
  const roles = ['primary', 'bg', 'success', 'warning', 'danger', 'text']
  const hexRE = /^#[\da-f]{6}$/
  function matchesSpec(s) {
    return (
      s &&
      typeof s === 'object' &&
      !Array.isArray(s) &&
      Object.entries(s).every(([k, x]) => roles.includes(k) && typeof x === 'string' && hexRE.test(x))
    )
  }
  function customize(tokens, options) {
    const { colors = {}, blocked = [], avoid = [] } = options
    if (
      !matchesSpec(colors) ||
      !Array.isArray(blocked) ||
      !blocked.every((x) => typeof x === 'string' && hexRE.test(x))
    )
      return false
    const banned = (v) => blocked.includes(v) || avoid.includes(families[hueFamily(v)])
    if (Object.values(colors).some(banned)) return false
    if (!Object.keys(colors).length)
      return !Object.values(tokens).some((v) => hexRE.test(v) && blocked.includes(v))
    const primary = colors.primary || tokens.primary
    const bg = colors.bg || tokens.bg
    // 浅色品牌保留原值作为实色填充，正文、状态轮廓分别求可读色。
    const dark = D.contrast('#ffffff', bg) > D.contrast('#000000', bg)
    const surface = colors.bg ? blend(bg, dark ? '#000000' : '#ffffff', 0.28) : tokens.surface
    const bgs = [bg, surface]
    const on = D.contrast('#000000', primary) >= D.contrast('#ffffff', primary) ? '#000000' : '#ffffff'
    const toward = on === '#000000' ? '#ffffff' : '#000000'
    const other = toward === '#ffffff' ? '#000000' : '#ffffff'
    const state = (t) =>
      blend(primary, primary === toward || D.contrast(primary, toward) < 1.13 ? other : toward, t)
    Object.assign(tokens, {
      primary,
      on,
      bg,
      surface,
      hover: state(0.09),
      active: state(0.18),
      accent: readable(primary, bgs),
      focus: readable(primary, bgs),
      line: readable(tokens.line, bgs, 3),
    })
    if (colors.bg || colors.text) for (const k of ['text', 'muted']) tokens[k] = readable(tokens[k], bgs)
    if (colors.text) tokens.text = colors.text
    for (const k of ['success', 'warning', 'danger']) {
      if (colors[k]) tokens[k] = colors[k]
      const value = readable(tokens[k], bgs)
      if (value !== tokens[k]) tokens[k + 'Text'] = value
    }
    if (Object.values(tokens).some((x) => x === null || (hexRE.test(x) && blocked.includes(x)))) return false
    return D.audit(tokens).every((x) => x.pass)
  }
  function validIntent(x, item) {
    return (
      x &&
      typeof x === 'object' &&
      !Array.isArray(x) &&
      Object.entries(x).every(
        ([k, v]) =>
          Number.isInteger(v) &&
          ((item.type === 'slot' &&
            ((k === 'weekday' && v >= 0 && v <= 6) || (k === 'slot' && v >= 0 && v <= 2))) ||
            (item.id === 'image' && k === 'kb' && v >= 1 && v <= 8192)),
      )
    )
  }

  function generate(
    input,
    {
      lang = 0,
      scene = '',
      ink = '',
      layout = '',
      shift = [0, 0, 0],
      speed,
      sty = '',
      font = '',
      brand = '',
    } = {},
  ) {
    const p = plan(input, lang ? 'en' : 'zh'),
      rank = scoreScenes(input, scene),
      match = rank[0],
      t = (v) => tr(v, lang)
    const item = match.score ? match.item : D.fallback || D.scenes[0]
    const colorsExact = { ...p.exactColors },
      blockedHex = p.excludedHex
    const locked = brand ? plan.parseColor(brand) : null
    let invalidColor = !!brand && (!locked || (colorsExact.primary && colorsExact.primary !== locked))
    if (locked) colorsExact.primary = locked
    if (p.background === 'white' && !colorsExact.bg) colorsExact.bg = '#ffffff'
    if (
      colorsExact.bg &&
      p.mode &&
      D.contrast(colorsExact.bg, '#000000') < D.contrast(colorsExact.bg, '#ffffff') !== (p.mode === 'dark')
    )
      invalidColor = true
    const intent = readIntent(input, item)
    const exclusions = p.excluded.palettes
    if (
      (colorsExact.bg && p.background === 'white' && colorsExact.bg !== '#ffffff') ||
      (colorsExact.bg === '#000000' && p.banBlack) ||
      (colorsExact.bg && p.background === 'black' && colorsExact.bg !== '#000000')
    )
      invalidColor = true
    if (Object.values(colorsExact).some((v) => exclusions.includes(hueFamily(v)) || blockedHex.includes(v)))
      invalidColor = true
    if (
      colorsExact.primary &&
      p.primary != null &&
      p.trace.some((r) => r.kind === 'primary' && r.hard && r.value === p.primary) &&
      hueFamily(colorsExact.primary) !== p.primary
    )
      invalidColor = true
    if (invalidColor) {
      p.conflict = true
      p.constraint = t([
        '品牌色无效或与锁定、禁用条件冲突。请核对原文和锁定值。',
        'Invalid or conflicting color. Check the brief, lock and exclusions.',
      ])
    }
    const sets = D.palettes.filter(
      (z) =>
        (!ink || z.id === ink) &&
        (!p.mode || z.mode === p.mode) &&
        (colorsExact.bg ||
          !colorsExact.text ||
          (D.contrast(colorsExact.text, z.bg) >= 4.5 && D.contrast(colorsExact.text, z.surface) >= 4.5)) &&
        !Object.entries(z).some(([k, x]) => !colorsExact[k] && blockedHex.includes(x)) &&
        allowed(z, exclusions) &&
        !exclusions.includes(p.successPalette) &&
        (!p.banBlack || z.bg !== '#000000') &&
        (p.background !== 'black' || z.bg === '#000000') &&
        (p.background !== 'ivory' || z.bg === '#f8f5ed') &&
        (!p.trace.some((r) => r.kind === 'primary' && r.hard && r.value === p.primary) ||
          p.primary === z.family),
    )
    const max = p.motion.max,
      ms = p.still ? 0 : speed == null ? p.duration : Math.round(speed)
    const limits =
      ms < p.motion.min || ms > max || (p.motion.exact != null && ms !== p.motion.exact && !p.still)
    const blocked = p.conflict || limits || !sets.length || (layout && p.layout && layout !== p.layout)
    const output = {
      p,
      item,
      top: rank
        .filter((m) => m.score)
        .slice(0, 3)
        .map((m) => [m.item.id, m.score]),
      hits: match.hits,
      excludedRoles: exclusions.length
        ? D.palettes
            .flatMap((z) => {
              const i = roleMap.get(z.id).findIndex((f) => exclusions.includes(f))
              if (i < 0) return []
              const k = colorRoles[i]
              return [z.id + ' ' + k + ' ' + z[k]]
            })
            .slice(0, 6)
        : [],
      options: [],
      issue: blocked
        ? p.conflict
          ? p.constraint
          : limits
            ? t(['动效超出限值，清空手动时长。', 'Clear the invalid time override.'])
            : t([
                '没有符合限制的组合，请检查色板、布局锁与禁用项。',
                'Check palette and layout locks against exclusions.',
              ])
        : '',
    }
    if (blocked) return output
    if (item.id === 'general') output.issue = t(item.avoid)

    for (let i = 0; i < 3; i++) {
      let rev = shift[i] || 0,
        variant = i
      let structure = layout || p.layout || ['single', 'split', 'ledger'][i]
      const pref = p.primary ?? (item.id === 'stay' ? 1 : p.palette)
      const colors = sets
        .slice()
        .sort(
          (a, b) =>
            Number(b.family === pref) - Number(a.family === pref) ||
            Number(b.id === 'P0') - Number(a.id === 'P0'),
        )
      const shortlist = colors.filter((c) => c.family === pref)
      const count = shortlist.length || colors.length
      const palette = (shortlist.length ? shortlist : colors)[
        (rev + (item.id === 'stay' || p.primary !== undefined ? 0 : item.index || 0)) % count
      ]
      const weighted = item.styles
        .map((id, index) => {
          const s = D.styles[id],
            task = 12 - index * 2,
            device = Number(p.mobile && s.gap < 20) * 2,
            density = Number(p.dense && s.gap < 17) * 4,
            preference = Number(p.tone === 'quiet' && s.weight < 600) * 2,
            cost = Number(s.motion <= max),
            brand = Number(!!ink)
          return {
            id,
            task,
            device,
            density,
            preference,
            cost,
            brand,
            total: task + device + density + preference + cost + brand,
          }
        })
        .sort((a, b) => b.total - a.total || a.id - b.id)
      output.weights = weighted
      const at = weighted[(i + rev) % weighted.length].id
      const style = D.styles.find((s) => s.id === sty) || D.styles[at] || D.styles[0]
      if (!layout && !p.layout && sty) structure = ['single', 'split', 'ledger'][style.family % 3]
      const type = D.fonts.find((f) => f.id === font) || D.fonts[(at + rev) % D.fonts.length]
      const { id, family, name, aliases, use, exclude, reason, example, ...base } = palette
      const tokens = {
        ...base,
        leading: type.leading,
        ms: ms + 'ms',
        radius: style.radius + 'px',
        gap: style.gap + 'px',
        size: style.scale + 'px',
        weight: style.weight,
        display: type.title,
        body: type.body,
        number: type.num,
      }

      const c = {
        v: 1,
        ...(Object.keys(colorsExact).length ? { colors: colorsExact } : {}),
        ...(blockedHex.length ? { blocked: blockedHex } : {}),
        ...(Object.keys(intent).length ? { intent } : {}),
        success: p.successPalette,
        scene: item.id,
        style: style.id,
        font: type.id,
        ink: palette.id,
        variant,
        rev,
        structure,
        lang,
        tokens,
        ms,
        component: p.control === 'date' || item.type === 'stay' ? null : p.component,
        avoid: [
          ...p.avoid,
          ...p.excluded.components.map((i) => ['3D', 'dock', 'favorite', 'gallery', 'swipe'][i]),
          ...exclusions.map((i) => ['iris', 'green', 'orange', 'pink', 'mono', 'navy'][i]),
        ],
        bounds: p.motion,
      }
      if (resolveRoles(tokens, palette, c.avoid, c.success) && customize(tokens, c)) output.options.push(c)
    }
    if (!output.options.length)
      output.issue = t([
        '找不到符合禁用与对比度要求的色板，请修改颜色。',
        'No safe palette for these exclusions. Review the colors.',
      ])
    return output
  }
  function bundle(c) {
    const item = D.scenes.find((s) => s.id === c.scene) || D.fallback
    const art = globalThis.prismArt?.[item.id] || ''
    const payload = JSON.stringify({ c, item, art }).replaceAll('<', '\\u003c')
    const license = globalThis.prismLicense || ''
    return (
      '<!doctype html><html lang="' +
      (c.lang ? 'en' : 'zh-CN') +
      '"><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>' +
      escape(tr(item.name, c.lang)) +
      ' · Prism UI</title><!-- ' +
      license +
      ' --><style>' +
      css(c) +
      globalThis.diCSS +
      '</style></head><body><main></main><script>(' +
      globalThis.renderIdea.toString() +
      ')(' +
      payload +
      ')</' +
      'script></body></html>'
    )
  }
  function md(c, checks = '') {
    const s = D.scenes.find((x) => x.id === c.scene) || D.fallback,
      t = (v) => tr(v, c.lang)
    const direction = [
      ['任务在前，优先直接操作', 'Direct action first'],
      ['比较选项后选择', 'Compare options before deciding'],
      ['结果优先，先核对再调整', 'Inspect the outcome first'],
    ][c.variant]
    const contrast = D.audit
      ? D.audit(c.tokens)
          .map((x) => x.pair + ' ' + x.ratio.toFixed(3))
          .join(' · ')
      : ''
    return [
      '<!-- prism:start -->',
      '# ' + t(s.name) + ' / ' + c.scene,
      '',
      '- ' + t(s.audience) + ' → ' + t(s.action),
      '- ' + t(s.fields),
      '- ' + t(s.avoid),
      '- ' + t(direction),
      '- ' + t(s.recovery),
      '- ' + t(s.mobile),
      '- ' + [c.structure, 'A B C'.split(' ')[c.variant], c.ink, c.style, c.font].join(' · '),
      '- < 720px / ≥ 720px · ' +
        t([
          '窄屏单列，宽屏按所选结构分栏。',
          'Stack narrow screens. Follow the chosen grid on wide screens.',
        ]),
      '- ' + t(['排除', 'Excluded']) + ' ' + c.avoid.join(', '),
      ...(c.colors
        ? [
            '- ' + t(['精确色值', 'Exact colors']) + ' ' + JSON.stringify(c.colors),
            '- ' +
              t([
                '主色实填，强调文字与状态边界用可读派生色。',
                'Use the exact fill and derived text and border colors.',
              ]),
          ]
        : []),
      ...(c.blocked ? ['- ' + t(['禁用色', 'Excluded colors']) + ' ' + c.blocked.join(' ')] : []),
      ...(c.intent
        ? [
            '- ' +
              t(['任务设置 · 周日为 0，大小以 KB 计', 'Task settings · Sunday = 0, size in KB']) +
              ' ' +
              JSON.stringify(c.intent),
          ]
        : []),
      '- ' + JSON.stringify(c.bounds),
      '- ' +
        c.ms +
        ' ms · ' +
        t([
          '用户操作触发，可打断。系统减少动态时立即完成。',
          'Interruptible user feedback. Reduced motion finishes immediately.',
        ]),
      '- ' +
        t([
          '默认、悬停、按下、键盘焦点、错误提示与修复、完成后可撤回。',
          'Default, hover, pressed, focus, error, recovery and reset.',
        ]),
      '- ' +
        t(['验证', 'Checks']) +
        ' ' +
        (checks ||
          t([
            '此导出尚未验证，需检查真机、键盘与屏幕阅读器。',
            'Untested export. Check devices, keyboard and screen readers.',
          ])),
      '',
      contrast,
      '',
      '~~~css',
      css(c),
      '~~~',
      '<!-- prism:end -->',
    ].join('\n')
  }
  function validate(c) {
    function valid(ok) {
      if (!ok) throw Error('Invalid Prism project')
    }
    valid(
      c &&
        c.v === 1 &&
        [0, 1, 2].includes(c.variant) &&
        [0, 1].includes(c.lang) &&
        Number.isInteger(c.rev) &&
        c.rev >= 0 &&
        c.rev < 100000 &&
        Number.isInteger(c.ms) &&
        c.ms >= 0 &&
        c.ms <= 4000 &&
        ['single', 'split', 'ledger'].includes(c.structure),
    )
    valid(
      [0, 1, 2, 3, 4, null].includes(c.component) &&
        (c.success === undefined || [0, 1, 2, 3, 4, 5].includes(c.success)),
    )
    const item = [...D.scenes, D.fallback].find((s) => s.id === c.scene)
    valid(
      item &&
        Array.isArray(c.avoid) &&
        c.avoid.length <= 16 &&
        c.avoid.every((x) =>
          [
            'iris',
            'green',
            'orange',
            'pink',
            'mono',
            'navy',
            'autoplay',
            '3D',
            'dock',
            'favorite',
            'gallery',
            'swipe',
          ].includes(x),
        ),
    )
    valid(
      c.bounds &&
        Number.isInteger(c.bounds.min) &&
        Number.isInteger(c.bounds.max) &&
        c.bounds.min >= 0 &&
        c.bounds.max <= 4000 &&
        c.ms <= c.bounds.max &&
        c.ms >= c.bounds.min,
    )
    valid(
      c.bounds.exact === undefined ||
        (Number.isInteger(c.bounds.exact) && (!c.ms || c.ms === c.bounds.exact)),
    )
    const copy = generate('', {
      lang: c.lang,
      scene: item.id,
      ink: c.ink,
      layout: c.structure,
      sty: c.style,
      font: c.font,
      speed: c.ms,
    }).options[c.variant]
    valid(copy && ['scene', 'style', 'font', 'ink'].every((k) => copy[k] === c[k]))
    const palette = D.palettes.find((p) => p.id === copy.ink)
    valid(
      !c.avoid.includes(['iris', 'green', 'orange', 'pink', 'mono', 'navy'][palette.family]) &&
        !c.avoid.includes(['3D', 'dock', 'favorite', 'gallery', 'swipe'][c.component]),
    )
    valid(resolveRoles(copy.tokens, palette, c.avoid, c.success))
    valid(customize(copy.tokens, c))
    if (c.colors !== undefined) copy.colors = { ...c.colors }
    if (c.blocked !== undefined) copy.blocked = c.blocked.slice()
    if (c.intent !== undefined) {
      valid(validIntent(c.intent, item))
      copy.intent = { ...c.intent }
    }
    // 兼容初版 F20–F29 的数字栈，只迁移明确已知的旧值。其余导入值仍逐一核对。
    if (/^F2[0-9]$/.test(copy.font) && c.tokens?.number === '"Arial",monospace') {
      c = { ...c, tokens: { ...c.tokens, number: copy.tokens.number } }
    }
    valid(
      c.tokens &&
        Object.keys(c.tokens).length === Object.keys(copy.tokens).length &&
        Object.keys(copy.tokens).every((k) => copy.tokens[k] === c.tokens[k]),
    )
    return {
      ...copy,
      success: c.success,
      bounds: { min: c.bounds.min, max: c.bounds.max, exact: c.bounds.exact },
      avoid: c.avoid,
      component: c.component,
      rev: c.rev,
    }
  }
  globalThis.DI = {
    customize,
    resolveRoles,
    validate,
    sample,
    generate,
    css,
    vars,
    md,
    bundle,
    escape,
    scoreScenes,
  }
  if (typeof module !== 'undefined') module.exports = DI
})()
