'use strict'
;(() => {
  const D = globalThis.PrismData,
    plan = typeof require === 'function' ? require('./composer-rules.js') : prismPlan
  const sample = [
    '做一个手机端精品民宿预订页。两位成人住两晚，首页就能改日期、看总价和取消条款。用米白和墨绿，不用紫色、轮播、3D 和自动播放。动效不超过 200ms，系统要求减少动态效果时直接显示最终状态。中英文都要能用。',
    'Design a mobile boutique cabin booking for two adults, two nights. Show dates, total and cancellation terms up front. Ivory and forest green. No purple, carousel, 3D or autoplay. Motion at most 200ms. Respect system reduced motion. Bilingual.',
  ]
  const tr = (v, l) => (Array.isArray(v) ? v[l] : v)
  function scoreScenes(text, scene) {
    const q = text
      .toLowerCase()
      .normalize('NFKC')
      .replace(/(?:不做|不要|排除|without |no |avoid )[^，,。;；.]+/g, ' ')
    return D.scenes
      .map((item) => {
        const hits = [...new Set([...item.name, ...item.aliases])].filter((x) =>
          /^[a-z0-9 ]+$/i.test(x)
            ? new RegExp('\\b' + x.toLowerCase() + 's?\\b').test(q)
            : q.includes(x.toLowerCase()),
        )
        const score =
          scene === item.id
            ? 500
            : Math.max(0, ...hits.map((w) => w.length + (/[^\x00-\x7f]/.test(w) ? w.length : 0))) +
              (q === item.id ? 100 : 0)
        return { item, hits, score }
      })
      .sort((a, b) => b.score - a.score || a.item.id.localeCompare(b.item.id))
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
  function generate(
    input,
    { lang = 0, scene = '', ink = '', layout = '', shift = [0, 0, 0], speed, sty = '', font = '' } = {},
  ) {
    const p = plan(input, lang ? 'en' : 'zh'),
      rank = scoreScenes(input, scene),
      match = rank[0],
      t = (v) => tr(v, lang)
    const item = match.score ? match.item : D.fallback || D.scenes[0]
    const exclusions = p.excluded.palettes
    const sets = D.palettes.filter(
      (z) =>
        (!ink || z.id === ink) &&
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
      if (resolveRoles(tokens, palette, c.avoid, c.success)) output.options.push(c)
    }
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
  globalThis.DI = { resolveRoles, validate, sample, generate, css, vars, md, bundle, escape, scoreScenes }
  if (typeof module !== 'undefined') module.exports = DI
})()
