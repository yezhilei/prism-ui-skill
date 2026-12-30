const reviews = [
  [
    'stay',
    '民宿预订',
    'Cabin booking',
    '大图挤走了价格和可订日期。',
    'An oversized hero buries both price and availability.',
    '日期与满房日同组，费用和退订条款相邻。',
    'Bring dates next to occupancy. Pair totals with cancellation terms.',
    '空间摄影页可以先讲环境。',
    'A photo essay may lead with the landscape.',
  ],
  [
    'brew',
    '咖啡零售',
    'Coffee store',
    '规格、数量、单价权重相同。',
    'All options carry the same weight.',
    '用实物图辨识商品，单价随规格变化，主操作旁保留小计。',
    'Use product imagery. Keep the subtotal near the purchase action.',
    '批量采购可改用密集列表。',
    'Wholesale orders can use dense lists.',
  ],
  [
    'concert',
    '音乐会选座',
    'Concert seats',
    '统一按钮没有方向、占用线索。',
    'Identical boxes conceal orientation.',
    '交代舞台位置，用编号和叉号标识状态。',
    'Show stage direction and mark unavailable seats with a cross.',
    '不对号入座时隐藏座位图。',
    'Omit the map for general admission.',
  ],
  [
    'clinic',
    '门诊挂号',
    'Clinic visit',
    '重复卡片把日期与时段拆开。',
    'Repetitive panels separate date from time.',
    '横向五日选择与时段连续，文字注明满额。',
    'Keep the next five dates near slots. Label full slots.',
    '长期复诊可优先整月日历。',
    'Use a month view for long-term planning.',
  ],
  [
    'finance',
    '预算分配',
    'Budget allocation',
    '装饰抢走余额注意力。',
    'Decoration obscures remaining capacity.',
    '展示总额、分配比例和剩余值，数字不靠颜色区分。',
    'Pair the denominator with usage and the remaining amount.',
    '精确跨期比较时优先表格。',
    'Use tables for precise comparisons across periods.',
  ],
  [
    'expense',
    '费用审批',
    'Expense review',
    '凭证缺失与提交动作关系不清。',
    'The submission block has no visible cause.',
    '先显示审核单，提供补件入口再开放提交。',
    'Surface the case and offer a repair action before approval.',
    '只读历史记录无需操作按钮。',
    'Read-only history needs no action buttons.',
  ],
]
const beforeCSS = `body{background:linear-gradient(145deg,#ebedff,#fceafe);font:15px/1.55 Arial,"Microsoft YaHei",sans-serif;color:#38375d}main{--primary:#5846b8;--bg:#f2efff;--text:#27294e;--muted:#535277;--surface:#fff;--radius:26px;--gap:20px;--display:Arial,sans-serif;--number:Arial,sans-serif;--size:27px;--weight:700;text-align:center}.block,.title,.sheet,.cell>.pair,header,.proof,.stage,.seats,.week,.allocation{border-radius:24px;background:#ffffffc9;box-shadow:0 8px 25px #5944c322;margin:16px 0;padding:20px}.big{font-size:26px}.photo{height:295px!important;border-radius:26px!important}.tools button,.week button,.seats i,.sheet,.block{border-radius:28px}.proof,.stage,.seats,.week,.allocation{display:flex;flex-wrap:wrap;padding:12px;border:0}.week{gap:2px}.stage{display:block}.seats i{flex:1}.tools .go{background:var(--primary)}h1,.big{color:#5846b8}.week small{color:inherit}button{padding:5px}header{margin-top:8px}`
const l = new URLSearchParams(location.search).get('lang') === 'en' ? 1 : 0
const pick = (a, b) => (l ? b : a)
document.documentElement.lang = pick('zh-CN', 'en')
const main = document.querySelector('main')
main.innerHTML =
  '<header><a href="design.html?lang=' +
  pick('zh', 'en') +
  '">← Prism UI</a><a href="?lang=' +
  pick('en', 'zh') +
  '">' +
  pick('English', '中文') +
  '</a></header><h1>' +
  pick('同一份内容，六次取舍', 'Six layout decisions') +
  '</h1><p>' +
  pick(
    '受控对照 · 左侧是人工编写的通用样式，右侧是规则生成的方案 A。两边使用同一页面、交互、数据和视口。不是旧版输出或用户研究。',
    'Controlled illustration. A hand-authored generic stylesheet and generated design A share the same markup, controls, data and viewport. This is not a user study or an older release.',
  ) +
  '</p>'
for (const [id, cn, en, old, before, change, after, limit, exception] of reviews) {
  const c = DI.generate(id === 'stay' ? DI.sample[l] : id, { scene: id, lang: l }).options[0]
  const html = DI.bundle(c)
  const section = document.createElement('section')
  section.innerHTML =
    '<h2>' +
    pick(cn, en) +
    '</h2><p>' +
    pick(old, before) +
    ' ' +
    pick(change, after) +
    ' ' +
    pick(limit, exception) +
    '</p><div class="duo"><div><b>' +
    pick('通用样式', 'Generic') +
    '</b><iframe loading="lazy" title="' +
    en +
    ' generic" sandbox="allow-scripts"></iframe></div><div><b>' +
    pick('按任务设计', 'Task-specific') +
    '</b><iframe loading="lazy" title="' +
    en +
    ' generated" sandbox="allow-scripts"></iframe></div></div>'
  const [a, b] = section.querySelectorAll('iframe')
  a.srcdoc = html.replace('</style>', beforeCSS + '</style>')
  b.srcdoc = html
  main.append(section)
}
