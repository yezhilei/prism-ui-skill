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
  const clauses = text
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
    /无(?=3d|轮播|导航|收藏|画廊)|不要|不用|不想要?|不能用?|无需|无须|禁止|禁用|拒绝|别用|避免|排除|去掉|移除|关闭|不使用|不需要|不允许|不含|不加|不采用|没有|\b(?:no|not|avoid|without|never|exclude|disable|remove|turn off|don['’]t|do not)\b/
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
        name: t(en, cn),
        system,
        hits,
        component,
        demo,
        duration,
        palette,
        reason: t(reason, why),
        score: hits.reduce((a, k) => a + Math.min(k.length, 5), 0),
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
  const color = pick(palettes, plan.palette, [0, 1, 2, 3, 4, 5])
  plan.conflict = behavior.chosen === undefined || color.chosen === undefined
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
  const duration = positive.match(/(\d+(?:\.\d+)?)\s*(ms\b|s\b|毫秒|秒)/)
  if (duration) {
    const ms = Number(duration[1]) * (/^(s|秒)$/.test(duration[2]) ? 1000 : 1)
    if (ms === 0) plan.still = true
    else plan.duration = Math.max(100, Math.min(4000, Math.round(ms)))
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
  return plan
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = prismPlan
  if (require.main === module) {
    const brief = process.argv.slice(2).join(' ')
    console.log(JSON.stringify(prismPlan(brief, /[一-龥]/.test(brief) ? 'zh' : 'en'), null, 2))
  }
}
