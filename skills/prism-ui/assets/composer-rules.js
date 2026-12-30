// 同一套规则供离线编辑器和命令行使用。排序只依赖本次输入。
function prismPlan(brief, lang = 'en', priority = 'auto') {
  const t = (en, cn) => (lang === 'zh' ? cn : en)
  const text = String(brief).normalize('NFKC').toLowerCase().slice(0, 500)
  const profiles = [
    [
      'Collection',
      '作品集',
      'Apple HIG',
      'portfolio|gallery|photo|museum|artwork|artist|design studio|作品|摄影|艺术|展览|画廊|设计师',
      3,
      46,
      720,
      0,
      'Open the selected image in place. Return focus to its thumbnail.',
      '在原位展开图片，关闭后将焦点还给缩略图。',
    ],
    [
      'Travel',
      '旅行预订',
      'Material Design 3',
      'travel|trip|hotel|flight|tourism|booking|旅游|旅行|机票|酒店|预订|民宿',
      4,
      7,
      480,
      2,
      'Lead with one destination per card. Keep price and booking reachable without swiping.',
      '每张卡展示一个目的地，价格和预订入口无需滑动即可访问。',
    ],
    [
      'Retail',
      '电商零售',
      'Material Design 3',
      'shop|ecommerce|commerce|store|retail|cart|product|checkout|电商|商品|零售|商城|购物|商店|产品',
      2,
      25,
      360,
      3,
      'Keep the product dominant. Put save feedback beside the price and announce failures.',
      '突出商品，在价格旁提供收藏反馈，失败时恢复原状态并提示。',
    ],
    [
      'Finance',
      '金融数据',
      'IBM Carbon',
      'finance|financial|bank|metric|analytics|dashboard|report|数据|金融|证券|银行|财务|报表|仪表|大屏',
      1,
      44,
      240,
      1,
      'Use tabular numbers and stable columns. Keep filters visible above the table.',
      '数字等宽、列宽稳定，在表格上方保留筛选器。',
    ],
    [
      'Workspace',
      '协作平台',
      'Atlassian',
      'team|project management|kanban|task|collab|sprint|协作|任务|看板|团队|项目管理',
      4,
      45,
      320,
      1,
      'Group work by status. Include keyboard movement, undo and conflict recovery.',
      '按状态分组，提供键盘移动、撤销和冲突恢复。',
    ],
    [
      'Administration',
      '后台表单',
      'Ant Design',
      'admin|form|settings|crm|erp|backend|后台|录入|管理系统|表单|审批|设置',
      1,
      11,
      200,
      1,
      'Group fields by task and preserve drafts. Jump to the first invalid field.',
      '按任务分组，保留草稿，提交失败后定位首个错误字段。',
    ],
    [
      'Healthcare',
      '医疗服务',
      'Material Design 3',
      'health|clinic|care|medical|hospital|医疗|医院|健康|问诊|挂号',
      1,
      9,
      200,
      1,
      'Show one decision at a time. Keep help and error recovery visible.',
      '每步只要求一次决策，始终保留帮助和错误恢复入口。',
    ],
    [
      'Creative tools',
      '创作工具',
      'Microsoft Fluent 2',
      'saas|editor|tool|ide |software|toolkit|工具|编辑器|软件|工作台|创作',
      1,
      47,
      280,
      0,
      'Keep commands next to the canvas. Provide shortcuts and undo.',
      '把常用命令放在画布旁，支持快捷键与撤销。',
    ],
    [
      'Events',
      '品牌活动',
      'Apple HIG',
      'event|brand|music|concert|ticket|festival|launch|landing|品牌|活动|门票|发布会|音乐|演唱|节日',
      0,
      43,
      840,
      0,
      'Give the headline and a single action priority. Offer the same details on tap and keyboard.',
      '突出标题和一个主行动，轻触和键盘都能查看完整信息。',
    ],
    [
      'Learning',
      '在线教育',
      'Material Design 3',
      'student|learning|course|education|school|learn|教学|教育|课程|学生|学习|校园',
      4,
      10,
      420,
      2,
      'Show one lesson per step with a visible progress indicator and resume action.',
      '每步展示一课，清晰显示进度并可继续学习。',
    ],
    [
      'Editorial',
      '编辑出版',
      'Apple HIG',
      'news|editorial|blog|magazine|journal|新闻|出版|博客|杂志|长文',
      3,
      46,
      360,
      4,
      'Keep the article readable. Open illustrations without losing reading position.',
      '正文优先，图片在原位展开并保留阅读位置。',
    ],
    [
      'Professional services',
      '专业服务',
      'Microsoft Fluent 2',
      'law firm|legal services|consultancy|lawyer|attorney|律师|律所|法律|事务所|咨询公司',
      1,
      9,
      240,
      5,
      'Lead with expertise and a clear appointment path. Keep contact options visible.',
      '先解释专业方向，保留清晰的预约和联系入口。',
    ],
    [
      'Knowledge base',
      '知识库',
      'Microsoft Fluent 2',
      'knowledge base|documentation|wiki|知识库|帮助中心|开发文档',
      1,
      11,
      200,
      4,
      'Keep search and the current chapter in view. Preserve the reading position.',
      '优先显示搜索和当前章节，保留阅读位置。',
    ],
    [
      'Reading',
      '阅读学习',
      'Material Design 3',
      'storybook|picture book|reading app|儿童阅读|阅读应用|绘本|阅读进度',
      4,
      10,
      400,
      2,
      'Show chapter progress. Provide next and previous actions alongside swipes.',
      '突出章节进度，提供前后翻页按钮。',
    ],
    [
      'Dining',
      '餐饮点单',
      'Material Design 3',
      'restaurant|cafe|dining|餐厅|点餐|餐饮|咖啡馆|外卖',
      2,
      14,
      260,
      2,
      'Group dishes by category. Display options and total before submission.',
      '按品类组织菜品，确认前清晰展示规格和总价。',
    ],
    [
      'Appointments',
      '预约服务',
      'Material Design 3',
      'appointment|salon|预约服务|美发|美容院|日历预约',
      1,
      9,
      220,
      1,
      'Show available dates and let people confirm a time slot.',
      '按日期展示可选时段，保留确认操作。',
    ],
  ]
  // 拆开否定、转折和重新指定的范围。先收集排除项，再选允许的首选方案。
  // 语义角色与数值范围分开提取，不把营业时间和倒计时当成入场动效。
  const trace = [],
    conflicts = [],
    denyColors = new Set(),
    extra = new Set()
  let primary,
    successPalette,
    floor = 0,
    ceiling = Infinity,
    exact,
    calendar = false,
    forceStill = false,
    background,
    layout
  const record = (kind, source, value, hard = true) => trace.push({ kind, source, value, hard })
  const splitText = text
    .replace(/\b(no|avoid|without|exclude|never use|do not use)\s+([^.;!?\n，]+)/g, (all, neg, list) => {
      let carry = true
      return (
        neg +
        ' ' +
        list
          .split(/,\s*/)
          .map((part, i) => {
            if (!i) return part
            if (/success|primary|button|with |for |instead|only/.test(part)) carry = false
            if (
              !/^(?:(?:and|or)\s+)?(?:3d|swipe|carousel|autoplay|slides?|animation|purple|blue|pink|navy|orange|green|motion|gallery|navigation|favorites?|mint|black|white|teal)(?:\b|$)/.test(
                part,
              )
            )
              carry = false
            return carry ? 'no ' + part.replace(/^(and|or)\s+/, '') : part
          })
          .join(', ')
      )
    })
    .replace(/not only|不仅仅?/g, '')
    .replace(
      /(?:系统|os|system|prefers)[^,，。;]{0,12}(?:减少动态效果|reduced[- ]motion)[^,，。;]*/gi,
      '',
    )
  const blocks = splitText
    .replace(/(?<=紫|色|绿|粉)用(?=粉|青|蓝|紫|绿|黑|深|薄荷|橙|暖)/g, ',')
    .split(
      /[,;。!?！？\n]|\.(?!\d)|(?:但是|但|而是|改成|改为|改用|换成|换为|转为)|\b(?:but|instead use|switch to|change to|then use|rather than use)\b/,
    )
    .map((x) => x.trim())
    .filter(Boolean)
  let forceBlack = false,
    banBlack = false
  const reject =
    /不要|不是|别用|禁用|禁止|避免|不用|不含|不允许|排除|不使用|无需|去掉|拒绝|无须|不需要|不想|没有|\b(?:no|do not|don't|don’t|never|avoid|not|without|exclude|disable|remove|forbid)\b/
  const tonePatterns = [
    /紫色|紫系|蓝紫|紫罗兰|鸢尾|purple|indigo|violet|lavender/,
    /绿(?:色|系)|墨绿|薄荷|青绿|green|mint|teal|emerald|forest/,
    /琥珀|橙色|暖色|orange|amber|warm/,
    /粉色|粉红|莓果|玫红|pink|rose|berry/,
    /黑白|单色|灰阶|monochrome|black and white|grayscale/,
    /深蓝|藏蓝|海军蓝|蓝色|蓝系|\bblue\b|navy/,
  ]
  const roles = /成功|success|positive state|confirmation/
  const source = String(brief).slice(0, 500)
  const actions =
    /动画|动效|时长|反馈|过渡|缓动|淡入|淡出|motion|animate|animation|transition|fade|duration|easing/
  const bounds =
    /不超过|不能超过|不要超过|不高于|至多|最多|上限|以内|以下|少于|小于|at most|up to|no more than|under|below|maximum|max\b|cap|within|not exceed|[≤<]/
  const mins = /不少于|至少|最少|下限|以上|不低于|at least|minimum|min\b|no less than|[≥>]/
  for (const s of blocks) {
    const negative = reject.test(s) && !bounds.test(s) && !mins.test(s)
    if (/背景|background/.test(s) && /黑色?|black/.test(s)) {
      if (negative) banBlack = true
      else {
        forceBlack = true
        background = 'black'
      }
      record('background', s, negative ? '!black' : 'black')
    }
    if (!negative && /米白|奶油色|ivory|cream/.test(s)) {
      background = 'ivory'
      record('background', s, background)
    }
    if (
      !negative &&
      /日历|入住日期|type=date|日期选择|选日期|选择日期|check.in date|calendar|date ?picker|pick dates/.test(
        s,
      )
    ) {
      calendar = true
      record('control', s, 'date')
    }
    if (negative && /autoplay|auto.play|自动播放/.test(s)) {
      extra.add('autoplay')
      record('exclude', s, 'autoplay')
    }
    if (!negative && /单列|single.column|两栏|双栏|two.column/.test(s)) {
      layout = /单列|single/.test(s) ? 'single' : 'split'
      record('layout', s, layout)
    }
    if (
      /^(?:无动画|无动效|静态|disable motion|static only)|(?:关闭|禁用|不要|禁止|避免|不需要|无需|取消|no |without |disable |turn off )(?:页面|所有|任何|全局|全部|all |any |the )?(?:动画|动效|动态效果|过渡|animations?\b|motion\b|transitions?\b)/.test(
        s,
      )
    )
      forceStill = true
    const colorParts = s.split(
      /\band\b(?=[^,]{0,22}success)|(?<=色|pink|green|blue|navy|purple|orange)\s*(?:并且|同时|且|，|and )(?=成功|主色|success|primary)/,
    )
    for (const c of colorParts) {
      const cut = c.search(reject),
        role = roles.test(c) ? 'success' : 'primary'
      const found = tonePatterns
        .flatMap((p, i) => {
          const m = c.match(p)
          return m ? [{ i, at: m.index }] : []
        })
        .sort((a, b) => a.at - b.at)
      for (const { i, at } of found) {
        const ban = (cut >= 0 && at >= cut) || /禁用$|禁止$|不要$|[- ]free$/.test(c)
        if (ban) {
          if (role === 'primary') {
            denyColors.add(i)
            if (i === 5 && !/navy|深蓝|藏蓝|海军蓝/.test(c)) denyColors.add(0)
          }
          record(role, c, '!' + i)
        } else if (role === 'success') {
          successPalette = i
          record('success', c, i)
        } else {
          primary = i
          record('primary', c, i, /必须|只能|指定|must|required|only/.test(c))
        }
      }
    }
    for (const m of s.matchAll(
      /(\d+(?:\.\d+)?|\.\d+)\s*(milliseconds?|ms|毫秒|seconds?|secs?|s\b|秒)/g,
    )) {
      const prefix = s.slice(0, m.index),
        suffix = s.slice(m.index + m[0].length)
      const n = Math.round(+m[1] * (/^(?:m|毫)/.test(m[2]) ? 1 : 1000))
      const local = prefix.slice(-22) + ' ' + suffix.slice(0, 15)
      if (
        /倒计时|开售|刷新|剩余|课时|时长为期|定时|刷新|超时|等待|视频|countdown|sale starts|refresh|expires|timeout|video|remaining|retry after|wait /.test(
          local,
        ) &&
        !actions.test(prefix.slice(-7))
      )
        continue
      const limit = bounds.test(local),
        minimum = mins.test(local)
      if (
        !limit &&
        !minimum &&
        !actions.test(s) &&
        !(exact != null && /^\s*\d/.test(s)) &&
        !/^(?:ms|毫秒)/.test(m[2])
      )
        continue
      if (limit || minimum) {
        const lower = minimum && (!limit || prefix.search(mins) > prefix.search(bounds))
        if (lower) floor = Math.max(floor, n)
        else ceiling = Math.min(ceiling, n)
        record(lower ? 'minMs' : 'maxMs', s, n)
      } else if (!negative) {
        exact = n
        record('ms', s, n)
      }
    }
  }
  if (forceBlack && banBlack)
    conflicts.push(t('Allow black or change the required background.', '取消黑色禁令或更换必选背景。'))
  if (
    primary !== undefined &&
    denyColors.has(primary) &&
    trace.some((r) => r.kind === 'primary' && r.value === primary && r.hard)
  )
    conflicts.push(
      t('Change the required color or remove its exclusion.', '请更改必选颜色或取消对应禁令。'),
    )
  if (
    floor > ceiling ||
    floor > 4000 ||
    (exact !== undefined && (exact < floor || exact > ceiling || exact > 4000))
  )
    conflicts.push(t('Adjust the motion interval or fixed duration.', '调整动效上下限或指定时长。'))
  const clauses = splitText
    .replace(/\b(do not|don['’]t|never|not|avoid)\s+(?:use|keep|prefer)\b/g, '$1')
    .replace(/\bnot only\b/g, '')
    .replace(/不只是|不仅仅|不仅/g, '')
    .replace(
      /(?:也|且|并)?(?=不要|不用|避免|禁用|禁止|不需要|不使用|\b(?:no|avoid|never|without|do not|don['’]t)\b)/g,
      ',',
    )
    .split(
      /[,;!?。！？；，\n]|\.(?!\d)|(?:但是|但|改用|改成|而是|保留|只用|只使用|换成|优先用)|\b(?:but|instead use|keep|prefer|use)\b/g,
    )
  const wanted = [],
    avoided = []
  const neg =
    /不做|不考虑|无(?=3d|轮播|导航|收藏|画廊)|不要|不用|不想要?|不能用?|无需|无须|禁止|禁用|拒绝|别用|避免|排除|去掉|移除|关闭|不使用|不需要|不允许|不含|不加|不采用|没有|\b(?:no|not|avoid|without|never|exclude|disable|remove|turn off|don['’]t|do not)\b/
  for (const part of clauses) {
    const m = neg.exec(part)
    if (!m) {
      wanted.push(part)
      continue
    }
    wanted.push(part.slice(0, m.index))
    const tail = part
      .slice(m.index + m[0].length)
      .replace(/^\s*(?:使用|添加|任何|所有|启用|采用|用|all\b|any\b|use\b|using\b)\s*/, '')
    const split = tail.split(
      /(?:希望|想要|需要|请用|并使用|使用|采用|选择|更喜欢|换为|搭配|要用|用(?=粉|青|蓝|紫|绿|黑|深|薄荷|橙|暖))|\b(?:with|using|and add)\b/,
    )
    avoided.push(...split.shift().split(/、|和|以及|或|\b(?:or|and)\b(?!\s+white)/))
    wanted.push(...split)
  }
  const positive = wanted.join(' '),
    negative = avoided.join(' ; ')
  function hits(source, terms) {
    return terms
      .split('|')
      .filter((k) =>
        /[一-龥]/.test(k)
          ? source.includes(k)
          : new RegExp('\\b' + k.trim() + '(?:s|es)?\\b', 'i').test(source),
      )
  }
  const matches = (s) => hits(positive, s)
  const ranked = profiles
    .map(([en, cn, system, terms, component, demo, duration, palette, reason, why]) => {
      const hits = matches(terms)
      return {
        key: en,
        name: t(en, cn),
        system,
        hits,
        component,
        demo,
        duration,
        palette,
        reason: t(reason, why),
        score: hits.reduce(
          (a, k) => a + Math.min(k.length, 5) + (positive.trimStart().startsWith(k) ? 1 : 0),
          0,
        ),
      }
    })
    .sort((a, b) => b.score - a.score)
  const plan = { ...ranked[0] }
  if (!plan.score)
    Object.assign(plan, {
      name: t('General layout', '通用布局'),
      system: 'Microsoft Fluent 2',
      component: 1,
      demo: 11,
      duration: 320,
      palette: 0,
      reason: t(
        'No industry match. Start with one main task and visible navigation.',
        '没有明确行业匹配，先突出单一任务和可见导航。',
      ),
    })
  const interactions = [
    '3d|3-d|ticket|event pass|票根|空间卡|门票|立体|翻面|倾斜|通行证',
    'navigation|menu|dock|tab|导航|菜单|工具栏|选项卡',
    'favorite|favourite|like button|save button|收藏|点赞',
    'gallery|expand|lightbox|放大|展开|画廊',
    'swipe|carousel|stack|slider|轮播|滑动|卡堆|横滑|滑卡',
  ]
  const palettes = [
    'purple|violet|indigo|紫色|蓝紫|鸢尾',
    'mint|green|teal|绿色|薄荷|青绿|绿系',
    'amber|orange|warm|琥珀|橙色|暖色',
    'berry|pink|rose|粉色|玫红|莓果',
    'monochrome|black and white|grayscale|黑白|灰阶|单色',
    'navy|dark blue|深蓝|藏蓝|蓝色',
  ]
  const pick = (options, preferred, defaults) => {
    const excluded = options.map((terms) => hits(negative, terms).length > 0)
    const explicit = options.findIndex((terms, i) => !excluded[i] && matches(terms).length)
    const chosen = [explicit, preferred, ...defaults].find((i) => i >= 0 && !excluded[i])
    return { explicit, chosen, blocked: excluded.flatMap((flag, i) => (flag ? [i] : [])) }
  }
  const tone =
    priority !== 'auto'
      ? priority
      : /简约|专业|克制|minimal|restrained|formal/.test(positive)
        ? 'quiet'
        : /活泼|鲜艳|大胆|bold|playful/.test(positive)
          ? 'bold'
          : 'auto'
  if (tone === 'quiet') {
    plan.palette = 1
    plan.duration = Math.min(plan.duration, 300)
  }
  if (tone === 'bold') {
    plan.palette = 3
    plan.duration = Math.max(plan.duration, 540)
  }
  // 餐厅的“菜单”指内容，显式导航仍可覆盖。
  if (plan.demo === 14) interactions[1] = interactions[1].replace('menu|', '').replace('菜单|', '')
  const behavior = pick(interactions, plan.component, [1, 3, 2, 4, 0])
  for (const block of blocks) {
    if (reject.test(block)) continue
    const specific = interactions.findIndex(
      (terms, i) => !behavior.blocked.includes(i) && hits(block, terms).length,
    )
    if (specific >= 0) behavior.chosen = behavior.explicit = specific
  }
  const color = {
    blocked: [...denyColors],
    chosen: [primary, plan.palette, 0, 1, 2, 3, 4, 5].find((i) => i != null && !denyColors.has(i)),
  }
  plan.successPalette = successPalette
  plan.primary = primary
  plan.background = background
  plan.banBlack = banBlack
  plan.trace = trace
  plan.problems = conflicts
  plan.control = calendar ? 'date' : 'component'
  plan.layout = layout
  plan.motion = { min: floor, max: Number.isFinite(ceiling) ? ceiling : 4000, exact }
  plan.topTasks = ranked
    .filter((r) => r.score)
    .slice(0, 3)
    .map((r) => r.key)
  if (!plan.topTasks.length) plan.topTasks = ['General layout']
  plan.avoid = [...extra]
  for (const i of behavior.blocked)
    record(
      'exclude',
      blocks.find((s) => hits(s, interactions[i]).length && reject.test(s)) || negative,
      i,
    )
  plan.audience = source.match(
    /老人|老年|儿童|学生|成人|企业|家庭|团队|顾客|seniors?|children|students?|adults?|family|team|business/i,
  )?.[0]
  plan.brand = source.match(/(?:品牌名|brand name)\s*[为=:：]?\s*([\w一-龥 -]{1,35})/i)?.[1]
  plan.locale = /中英|bilingual/.test(text) ? 'both' : lang
  plan.tone = tone
  plan.device = /desktop|桌面/.test(text)
    ? 'desktop'
    : /mobile|手机|移动/.test(text)
      ? 'mobile'
      : 'responsive'
  plan.access = /对比度|障碍|a11y|contrast|accessible/.test(text) || /减少动态|reduced.motion/.test(text)
  plan.dense = /表格|密集|紧凑|dense|compact|table/.test(text)
  for (const [key, re] of Object.entries({
    task: null,
    audience: null,
    device: /手机|移动|桌面|desktop|mobile/,
    access: /无障碍|对比度|减少动态|reduced.motion/,
    brand: null,
    style: /简约|克制|专业|活泼|大胆|playful|bold|minimal|formal/,
    language: /中英|bilingual/,
  })) {
    const fragment = re ? text.match(re)?.[0] : key === 'task' ? plan.hits[0] : plan[key]
    if (fragment) record(key, fragment, fragment, false)
  }
  plan.conflict = !!conflicts.length || behavior.chosen === undefined || color.chosen === undefined
  plan.component = behavior.chosen ?? null
  plan.palette = color.chosen ?? null
  plan.excluded = { components: behavior.blocked, palettes: color.blocked }
  plan.still =
    /无动效|无动画|减少动画|减少动效|减少动态|静态|低动态|reduced?[- ]motion|static only|motion[- ]free|animations? off/.test(
      positive,
    ) ||
    avoided.some((x) =>
      /^\s*(?:一切|全部|所有|任何|页面)?(?:动画|动效|动态效果|过渡效果|animations?\b|motion\b|transitions?\b)/.test(
        x,
      ),
    )
  plan.still = plan.still || forceStill || exact === 0 || ceiling === 0
  plan.duration = Math.max(floor, Math.min(ceiling, exact ?? plan.duration))
  if (plan.still) record('motion', blocks.find((x) => actions.test(x)) || 'static', 0)
  if (plan.still && floor > 0) {
    plan.conflict = true
    conflicts.push(
      t('Remove the minimum duration or the static requirement.', '移除最小时长或静态要求。'),
    )
  }
  const intent = behavior.explicit
  plan.componentName = ['Orbit pass', 'Magnetic dock', 'Liquid save', 'Shared gallery', 'Swipe stack'][
    plan.component
  ]
  plan.paletteName = ['Iris', 'Forest', 'Amber', 'Berry', 'Ink', 'Navy'][plan.palette]
  plan.intent =
    intent >= 0
      ? t('Explicit interaction request', '按指定交互优先选择')
      : t('Based on layout task', '依据布局任务选择')
  if (plan.still) plan.duration = 0
  plan.mobile = /移动|手机|mobile|touch|小屏/.test(positive)
  plan.constraint = plan.mobile
    ? t('Single column. Add visible controls for gestures.', '单列优先，为手势提供明确按钮。')
    : t('Use responsive columns and a visible focus ring.', '按内容宽度分栏，保留明显的焦点环。')
  plan.alternative = ranked[1].score ? ranked[1].system : null
  if (plan.conflict)
    plan.constraint = t(
      'All available options in a category were excluded. Relax a constraint to continue.',
      '有一类选项已全部排除，请调整条件后重试。',
    )
  if (calendar) {
    plan.componentName = t('Native date picker', '原生日期选择器')
    plan.intent = t(
      'Use native dates outside the motion library.',
      '工作室没有日历组件，使用原生日期控件。',
    )
    plan.reason = t(
      'Choose the dates and validate availability before confirming.',
      '选择日期，先验证房态再确认。',
    )
  }
  if (conflicts.length) plan.constraint = conflicts.join(' ')
  return plan
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = prismPlan
  if (require.main === module) {
    const brief = process.argv.slice(2).join(' ')
    console.log(JSON.stringify(prismPlan(brief, /[一-龥]/.test(brief) ? 'zh' : 'en'), null, 2))
  }
}
