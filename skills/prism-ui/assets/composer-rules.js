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
      'shop|commerce|store|retail|cart|product|checkout|电商|商品|零售|商城|购物|商店|产品',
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
      'financ|bank|metric|analytics|dashboard|report|数据|金融|证券|银行|财务|报表|仪表|大屏',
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
  ]
  const matches = (s) => s.split('|').filter((k) => text.includes(k))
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
  const intent = [
    '3d|ticket|event pass|票根|空间卡|门票',
    'navigation|menu|dock|导航|菜单|工具栏',
    'favorite|like button|收藏|点赞',
    'gallery|expand|lightbox|放大|展开|画廊',
    'swipe|carousel|stack|轮播|滑动|卡堆',
  ].findIndex((k) => matches(k).length)
  if (intent >= 0) plan.component = intent
  const tone =
    priority === 'auto'
      ? /简约|专业|克制|minimal|restrained|formal/.test(text)
        ? 'quiet'
        : /活泼|鲜艳|大胆|bold|playful/.test(text)
          ? 'bold'
          : 'auto'
      : priority
  if (tone === 'quiet') {
    plan.palette = 1
    plan.duration = Math.min(plan.duration, 300)
  }
  if (tone === 'bold') {
    plan.palette = 3
    plan.duration = Math.max(plan.duration, 540)
  }
  const accent = [
    'purple|violet|indigo|紫色|蓝紫|鸢尾',
    'mint|green|teal|绿色|薄荷|青绿',
    'amber|orange|warm|琥珀|橙色|暖色',
    'berry|pink|rose|粉色|玫红|莓果',
  ].findIndex((k) => matches(k).length)
  if (accent >= 0) plan.palette = accent
  plan.still =
    /无动效|无动画|减少动效|减少动态|静态|不要动画|不要动效|低动态|no (motion|animation)|reduced? motion|static only/.test(
      text,
    )
  plan.componentName = ['Orbit pass', 'Magnetic dock', 'Liquid save', 'Shared gallery', 'Swipe stack'][
    plan.component
  ]
  plan.paletteName = ['Iris', 'Forest', 'Amber', 'Berry'][plan.palette]
  plan.intent =
    intent >= 0
      ? t('Explicit interaction request', '按指定交互优先选择')
      : t('Based on layout task', '依据布局任务选择')
  if (plan.still) plan.duration = 0
  plan.mobile = /移动|手机|mobile|touch|小屏/.test(text)
  plan.constraint = plan.mobile
    ? t('Single column. Add visible controls for gestures.', '单列优先，为手势提供明确按钮。')
    : t('Use responsive columns and a visible focus ring.', '按内容宽度分栏，保留明显的焦点环。')
  plan.alternative = ranked[1].score ? ranked[1].system : null
  return plan
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = prismPlan
  if (require.main === module) {
    const brief = process.argv.slice(2).join(' ')
    console.log(JSON.stringify(prismPlan(brief, /[一-龥]/.test(brief) ? 'zh' : 'en'), null, 2))
  }
}
