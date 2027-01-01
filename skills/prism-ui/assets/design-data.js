'use strict'
globalThis.PrismData = { scenes: [], styles: [], fonts: [], palettes: [] }
;(() => {
  const D = PrismData
  D.scenes.push({
    id: 'stay',
    name: ['湖畔民宿', 'Lakeside stay'],
    type: 'stay',
    domain: ['旅行', 'Travel'],
    audience: ['双人旅客', 'Couples'],
    action: ['试订木屋', 'Preview stay'],
    fields: ['入住 · 离店 · 房型', 'Arrival · Departure · Room'],
    avoid: ['避免把税费藏在确认之后', 'Show fees before confirmation'],
    items: [
      ['雾湖木屋', 'Lake cabin'],
      ['杉林套房', 'Cedar suite'],
    ],
    aliases: ['民宿', '酒店', '旅宿', '木屋', 'hotel', 'cabin', 'booking', 'lodge', 'stay'],
    styles: [0, 1, 2],
    price: 860,
  })
  D.styles = [
    ['林间手记', 'Field notes'],
    ['画册', 'Folio'],
    ['明细账', 'Ledger'],
  ].map((name, i) => ({
    name,
    id: 'S' + i,
    radius: [6, 1, 12][i],
    gap: [18, 22, 15][i],
    scale: [30, 34, 28][i],
    weight: [500, 400, 600][i],
  }))
  D.fonts = [
    {
      name: ['古典', 'Classic'],
      id: 'F0',
      title: 'Georgia,"Songti SC",SimSun,serif',
      body: 'Arial,"Microsoft YaHei",sans-serif',
      num: 'Georgia,serif',
    },
  ]
  D.palettes = [
    {
      id: 'P0',
      name: ['松针', 'Fir'],
      family: 1,
      bg: '#f8f5ed',
      surface: '#fffefa',
      text: '#142d24',
      muted: '#465e53',
      primary: '#174838',
      on: '#ffffff',
      line: '#798478',
      focus: '#103b29',
      success: '#215734',
      warning: '#874400',
      danger: '#a02724',
      hover: '#0f3629',
      active: '#092e21',
    },
  ]
  const grids = [
    [
      '单列纵向，图片在前',
      'Vertical, image first',
      '留白呼吸，适合慢选',
      'Space for considered choices',
      '高频录入',
      'Rapid entry',
      '宽幅实景',
      'Wide photo',
      '细线',
      'Outlined',
    ],
    [
      '不对称双栏，内容偏左',
      'Offset columns',
      '适合并排核对',
      'Compare two sources',
      '单段短文',
      'Short prose',
      '侧边大图',
      'Side image',
      '方角',
      'Square',
    ],
    [
      '金额优先，数字右对齐',
      'Right-aligned figures',
      '展示可比较总量',
      'Compare totals',
      '情绪摄影',
      'Mood photography',
      '小缩图',
      'Thumbnail',
      '紧凑',
      'Compact',
    ],
    [
      '十二列分区，左侧索引',
      'Indexed rail',
      '用于跨段查找',
      'Locate sections',
      '单步确认',
      'One-step flow',
      '编号图标',
      'Numbered marks',
      '下划线',
      'Underlined',
    ],
    [
      '标题通栏，图文交错',
      'Spanning headline',
      '适合内容导读',
      'Editorial narrative',
      '批量审核',
      'Batch review',
      '交错插图',
      'Interleaved',
      '弱边界',
      'Soft edges',
    ],
    [
      '窄栏聚焦，分步披露',
      'Focused steps',
      '一次一个决策',
      'One choice at a time',
      '宽表格',
      'Wide tables',
      '单个特写',
      'Detail',
      '实心',
      'Solid',
    ],
  ]
  const accents = [
    ['细衬线', 'Fine serif'],
    ['大标题', 'Display'],
    ['等宽数值', 'Tabular'],
    ['标签小字', 'Caption'],
    ['留白引导', 'White space'],
    ['重字重', 'Heavy'],
    ['紧凑行距', 'Tight lines'],
    ['图像裁切', 'Cropped'],
    ['左侧强线', 'Rule'],
    ['居中标题', 'Centered'],
  ]
  D.styles = `林间手记 Field_notes 民宿 Lodging 晚数 Nights
旅摄影集 Travel_folio 旅行 Travel 地点 Place
明细账 Ledger 账单 Billing 合计 Total
分时刻度 Time_slots 挂号 Clinics 时段 Time
烘焙标签 Roast_label 咖啡 Coffee 产地 Origin
剧院席位 Theatre_map 票务 Tickets 座位 Seat
证据夹 Evidence 审批 Review 凭证 Proof
周历 Weekly 日程 Events 周次 Week
杂货清单 Grocery 配送 Delivery 库存 Stock
经营仪表 Dashboard 预算 Budget 余量 Balance
长读版面 Long_read 文章 Essay 作者 Byline
进度色带 Progress 看板 Kanban 阶段 Stage
艺术商店 Art_shop 艺术品 Prints 材质 Material
展览通行证 Entry_pass 展会 Exhibit 区域 Section
城市信箱 Civic_inbox 报修 Reports 地址 Address
诊室分流 Triage 预约 Booking 科室 Clinic
收据档案 Receipts 发票 Invoices 票号 Invoice
年度索引 Annual 年报 Reports 年份 Year
脚注手册 Footnotes 文档 Docs 引用 Citation
市民指引 Wayfinding 办事 Services 窗口 Counter
车站时牌 Departures 车次 Trains 站台 Platform
批次追踪 Batch 仓储 Storage 批号 Batch
课堂练习 Lesson 课程 Courses 章节 Chapter
对比条形标尺 Comparison 数据 Analytics 差额 Difference
馆藏图录 Museum 藏品 Art 年代 Period
清单便签 Checklist 家务 Chores 顺序 Order
修复进展 Repairs 维修 Service 进度 Status
精密参数 Precision 编辑器 Editor 单位 Units
透明叠印 Overprint 出版 Print 比例 Scale
声音轨道 Tracks 播客 Podcast 长度 Length
线路地图 Waypoints 导航 Map 路径 Path
步道指南 Trails 户外 Outdoors 距离 Distance
城市漫游 City_walk 导览 Tours 路标 Signs
胶片接触表 Contact_sheet 摄影 Photos 画幅 Frame
书评副刊 Review 书籍 Reading 书名 Title
花艺情绪板 Bouquet 花艺 Flowers 品种 Species
黑匣剧场 Black_box 演出 Stage 场次 Show
食谱卡片 Recipe 烹饪 Kitchen 份量 Portions
天气日志 Weather 观测 Weather 气温 Temperature
会议议程 Agenda 讲座 Talks 嘉宾 Speaker
订阅橱窗 Showcase 订阅 Subscription 周期 Cycle
无障碍大字 Large_type 公共服务 Access 提示 Guidance
拆解图册 Exploded 装备 Gear 部件 Part
作品陈列 Portfolio 创作 Creative 项目 Project
研究简报 Abstract 论文 Papers 结论 Finding
手写函件 Letter 通知 Inbox 日期 Date
航海通告 Marine 渡轮 Ferry 潮汐 Tide
店内价签 Price_tag 零售 Retail 单价 Price
社区公告 Bulletin 社区 Community 更新 Update
轮班表 Shift 团队 Team 姓名 Staff
专栏报头 Masthead 新闻 News 标题 Headline
分镜 Storyboard 剪辑 Video 片段 Clip
装配蓝图 Blueprint 工业 Industry 尺寸 Dimension
财务电讯 Ticker 财务 Finance 变化 Delta
极简展签 Caption 展览 Gallery 主题 Theme
唱片封套 Sleeve 音乐 Music 曲目 Track
预约回执 Receipt 预约服务 Visits 时间 Time
货运清单 Freight 物流 Logistics 数量 Amount
通行卡 Access_pass 活动 Event 区域 Zone
操作台 Console 软件 Software 参数 Input`
    .split('\n')
    .map((r, i) => {
      const [z, e, u, v, h, k] = r
          .replaceAll('_', '~')
          .split(' ')
          .map((x) => x.replaceAll('~', ' ')),
        g = i % 6,
        m = Math.floor(i / 6),
        p = grids[g]
      return {
        id: 'S' + i,
        name: [z, e],
        aliases: [u, v, h, k],
        use: [u, v],
        hierarchy: [h, k],
        example: [u + ' · ' + h, v + ' · ' + k],
        exclude: p.slice(4, 6),
        grid: p.slice(0, 2),
        reason: p.slice(2, 4),
        image: p.slice(6, 8),
        control: p.slice(8),
        accent: accents[m],
        radius: [6, 1, 12, 0, 16, 8][g],
        gap: [18, 22, 15, 12, 24, 20][g] + (m % 3),
        scale: [30, 34, 28, 26, 36, 32, 25, 33, 29, 31][m] + g,
        weight: [500, 400, 600, 500, 600, 750, 500, 600, 700, 500][m],
        motion: [140, 180, 100, 120, 200, 160][g],
        family: g,
        detail: m,
        colors: [
          ['低彩留白', 'Quiet'],
          ['品牌强调', 'Brand'],
          ['单色对比', 'Tonal'],
        ][i % 3],
        interaction: [
          ['原位反馈', 'Inline'],
          ['对照选择', 'Compare'],
          ['展开明细', 'Disclose'],
        ][g % 3],
      }
    })
  const heads = [
    'Georgia',
    'Palatino Linotype',
    'Cambria',
    'Times New Roman',
    'Arial',
    'Trebuchet MS',
    'Verdana',
    'Garamond',
    'Segoe UI',
    'Consolas',
  ]
  const cn = ['SimSun', 'Microsoft YaHei', 'KaiTi', 'FangSong', 'DengXian']
  const bodies = ['Segoe UI', 'Arial', 'Verdana', 'Tahoma', 'Calibri']
  const font = (en, zh, kind) => '"' + en + '","' + zh + '","PingFang SC","Microsoft YaHei",' + kind
  D.fonts = Array.from({ length: 50 }, (_, i) => {
    const j = i % 10,
      k = Math.floor(i / 10),
      h = heads[j],
      ch = cn[(j + k) % 5],
      body = bodies[k],
      zh = cn[[1, 4, 0, 1, 4][k]],
      nums = ['Consolas', 'Consolas', 'Consolas', 'Cambria', 'Verdana'][k]
    return {
      id: 'F' + i,
      name: [ch + ' × ' + h + ' / ' + body, h + ' × ' + ch + ' / ' + body],
      aliases: [h, body, ch, zh],
      title: font(h, ch, j < 4 ? 'serif' : 'sans-serif'),
      body: font(body, zh, 'sans-serif'),
      num: '"' + nums + '",monospace',
      sizes: [30 + j, 16 + (k % 2), 24 + k],
      weights: [j < 4 ? 500 : 650, 400, 600],
      leading: 1.5 + k * 0.05,
      example: ['十二月，山谷回声 · ¥1,720', 'Winter in the valley · Dec 31'],
      use: D.styles[i].use,
      exclude: D.styles[i].exclude,
      reason: D.styles[i].reason,
      source: [
        '本机已安装字体，授权依用户系统，仅引用名称。',
        'Installed system faces only. OS licensing applies. No font files.',
      ],
    }
  })
  const names = [
    '松针 Fir',
    '瓷青 Celadon',
    '赭石 Ochre',
    '茜草 Madder',
    '煤墨 Carbon',
    '靛海 Inksea',
    '雾紫 Heather',
    '蓝莓 Indigo',
    '青柠 Lime',
    '蜜桃 Peach',
  ].map((x) => x.split(' '))
  const light = [
    '米纸 Rice',
    '玉版 Jade',
    '棉布 Linen',
    '砂岩 Sand',
    '冰川 Ice',
    '水雾 Mist',
    '茶盏 Tea',
    '瓷白 Chalk',
    '暮色 Dusk',
    '深夜 Night',
  ].map((x) => x.split(' '))
  const families = [1, 1, 2, 3, 4, 5, 0, 0, 1, 2],
    hues = [155, 181, 36, 335, 0, 212, 285, 250, 100, 14]
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const hex = (r) => '#' + r.map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')
  function hsl(h, s, l) {
    const a = s * Math.min(l, 1 - l)
    return hex(
      [0, 8, 4].map((n) => {
        let k = (n + h / 30) % 12
        return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))
      }),
    )
  }
  function luminance(h) {
    return rgb(h)
      .map((i) => i / 255)
      .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
      .reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0)
  }
  function ratio(a, b) {
    let x = luminance(a),
      y = luminance(b)
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
  }
  D.contrast = ratio
  D.audit = (c) => {
    let tests = []
    const add = (a, b, min = 4.5) => {
      const r = ratio(c[a], c[b])
      tests.push({ pair: a + '/' + b, ratio: r, min, pass: r >= min })
    }
    for (const bg of ['bg', 'surface']) {
      for (const fg of ['text', 'muted', 'primary', 'success', 'warning', 'danger']) add(fg==='primary'&&c.accent?'accent':c[fg+'Text']?fg+'Text':fg, bg)
      for (const fg of c.accent ? ['line','focus','accent'] : ['line', 'focus', 'active', 'hover']) add(fg, bg, 3)
    }
    for (const bg of ['primary', 'hover', 'active']) add('on', bg)
    return tests
  }
  D.successColor = (i, c) =>
    hsl([270, 148, 30, 333, 0, 216][i], i === 4 ? 0 : 0.6, c.mode === 'dark' ? 0.8 : 0.23)
  const accentsBySurface = [
    '#174838',
    '#037895',
    '#b45304',
    '#d40488',
    '#6c6c6c',
    '#0549f3',
    '#8405f3',
    '#360395',
    '#427502',
    '#600402',
    '#2a7861',
    '#02566b',
    '#704328',
    '#bf0430',
    '#4c4c4c',
    '#4162b8',
    '#993eb0',
    '#030256',
    '#244101',
    '#a9514f',
    '#038031',
    '#3e7684',
    '#806503',
    '#75024b',
    '#212121',
    '#0333aa',
    '#810395',
    '#3605e9',
    '#4e7d3b',
    '#9f1b03',
    '#027553',
    '#2a5359',
    '#513207',
    '#a81b61',
    '#373737',
    '#1169c7',
    '#b204bf',
    '#5d2db6',
    '#126b02',
    '#d41604',
    '#014119',
    '#0a7871',
    '#84673e',
    '#7d3b65',
    '#5c5c5c',
    '#254b93',
    '#3e0f5e',
    '#0704c9',
    '#306122',
    '#c73432',
    '#256942',
    '#013441',
    '#803b03',
    '#be308a',
    '#2c2c2c',
    '#0a2a78',
    '#5b2182',
    '#735e9a',
    '#237914',
    '#9c3827',
    '#026025',
    '#1e677a',
    '#935e25',
    '#47062f',
    '#5c5c5c',
    '#162857',
    '#823088',
    '#0511f3',
    '#46602d',
    '#7a201e',
    '#026044',
    '#3e6265',
    '#4a4223',
    '#d11258',
    '#414141',
    '#204ec3',
    '#6d04c9',
    '#050395',
    '#296002',
    '#3d1105',
    '#befeef',
    '#0ccafa',
    '#fa670c',
    '#fc55be',
    '#8e8e8e',
    '#759bfc',
    '#f8a9fd',
    '#b7aecd',
    '#2ffa0c',
    '#fca76a',
    '#4bfb8b',
    '#60fcfc',
    '#fac60c',
    '#fb4b74',
    '#d8d8d8',
    '#3894cd',
    '#bd60fc',
    '#8a89c8',
    '#b1fc55',
    '#c17f4f',
  ]
  const initial = D.palettes[0]
  D.palettes = Array.from({ length: 100 }, (_, i) => {
    const j = i % 10,
      k = Math.floor(i / 10),
      dark = k >= 8
    const hue = hues[j] + (k % 4) * 4 - 6,
      sat = j === 4 ? 0 : 0.44 + (k % 4) * 0.105
    const paint = (l) => hsl(hue, sat, l)
    const bg =
      i === 54
        ? '#ddf3f8'
        : dark
          ? k === 9
            ? '#000000'
            : '#14161a'
          : ['#f8f5ed', '#eef5ef', '#fcf8f5', '#f5efe7', '#eef4fb', '#f0f2f5', '#ffefdc', '#ffffff'][k]
    const colors = {
      bg,
      surface: dark ? '#222328' : k === 7 ? '#f6f6f6' : '#ffffff',
      primary: accentsBySurface[i],
      hover: paint(dark ? 0.78 : 0.175),
      active: paint(dark ? 0.86 : 0.125),
      on: dark ? '#101011' : '#ffffff',
      text: dark ? '#fbf9f6' : '#202224',
      muted: dark ? '#c9cace' : '#4c5158',
      line: dark ? '#949498' : '#707070',
      focus: paint(dark ? 0.84 : 0.215),
      success: dark ? '#91dfab' : '#145632',
      warning: dark ? '#ffd48b' : '#774009',
      danger: dark ? '#ffb8af' : '#9b202a',
    }
    return {
      ...(i === 0 ? initial : colors),
      id: 'P' + i,
      mode: dark ? 'dark' : 'light',
      name: [light[k][0] + names[j][0], light[k][1] + ' ' + names[j][1]],
      family: families[j],
      aliases: names[j],
      use: D.styles[i % 60].use,
      exclude: D.styles[i % 60].exclude,
      reason: D.styles[i % 60].colors,
      example: [colors.primary, bg],
    }
  })
  const meta = {
    slot: [
      '预约日期 · 时段 · 服务',
      'Day · Slot · Service',
      '给出下个空档',
      'Offer the next opening',
      '避开已约时段',
      'Never book occupied slots',
      3,
      7,
      15,
    ],
    cart: [
      '单价 · 库存 · 数量',
      'Price · Stock · Quantity',
      '切换有货规格',
      'Switch to available stock',
      '结算前列出金额',
      'Show the subtotal up front',
      4,
      8,
      12,
    ],
    seat: [
      '区域 · 编号 · 票价',
      'Zone · Number · Fare',
      '改选可用位置',
      'Choose an open spot',
      '已占位置要有文字提示',
      'Label unavailable spots',
      5,
      13,
      20,
    ],
    audit: [
      '批次 · 申请人 · 凭证',
      'Case · Owner · Evidence',
      '补全缺失凭证',
      'Provide missing evidence',
      '不可跳过复核',
      'Require a review step',
      6,
      16,
      21,
    ],
    budget: [
      '可用量 · 分配 · 余量',
      'Capacity · Share · Remaining',
      '恢复可分配额度',
      'Return to available capacity',
      '标明单位和分母',
      'Label units and the denominator',
      9,
      17,
      23,
    ],
    read: [
      '目录 · 正文 · 书签',
      'Contents · Text · Bookmark',
      '清空检索条件',
      'Clear the search',
      '保留阅读位置',
      'Retain the reading position',
      10,
      18,
      24,
    ],
    plan: [
      '目标 · 进度 · 检查项',
      'Goal · Progress · Steps',
      '补选未完成步骤',
      'Check pending steps',
      '支持取消完成',
      'Allow undo',
      11,
      22,
      25,
    ],
    report: [
      '类别 · 地点 · 详情',
      'Category · Location · Note',
      '补充问题描述',
      'Add a description',
      '不要公开个人信息',
      'Avoid personal data',
      14,
      19,
      26,
    ],
    rate: [
      '输入 · 比例 · 估算值',
      'Input · Level · Estimate',
      '恢复有效值',
      'Reset the value',
      '区分估算与真实输出',
      'Distinguish estimates from exports',
      27,
      28,
      29,
    ],
    route: [
      '线路 · 方向 · 用时',
      'Route · Direction · Time',
      '另选开放路线',
      'Take another route',
      '显示封闭路段',
      'Mark closures',
      30,
      31,
      32,
    ],
    stay: [
      '入住 · 离店 · 房型',
      'Arrival · Departure · Room',
      '换可订日期',
      'Find an open date',
      '先展示总价',
      'Show the total first',
      0,
      1,
      2,
    ],
  }
  let group,
    n = 0
  const rows = `slot 预约服务 Appointments 访客 Visitor
clinic 门诊挂号 Clinic_booking 选科室 Choose_department 眼科 Eye 骨科 Bone
dental 洁牙预约 Dental_visit 选诊室 Choose_clinic 东区 East 西区 West
salon 美发预约 Hair_salon 约发型师 Book_stylist 陶然 Tao 青禾 Qing
court 球场预定 Court_reservation 订场地 Reserve_court 网球 Tennis 壁球 Squash
repair 上门维修 Home_repair 约师傅 Book_service 水管 Plumbing 门锁 Lock
pet 宠物护理 Pet_care 选服务 Book_care 梳毛 Grooming 修爪 Nails
tour 展览导览 Museum_tour 约讲解 Book_guide 陶艺 Pottery 织造 Weaving
visa 柜台取号 Service_queue 取号 Get_number 领证 Pickup 补件 Filing
studio 录音棚租用 Studio_rental 订录音间 Book_booth 人声 Voice 乐队 Band
coach 私教排课 Personal_training 选训练课 Book_class 力量 Strength 柔韧 Mobility
cart 零售 Retail 买家 Shopper
brew 手冲咖啡 Filter_coffee 加入购物袋 Add_to_bag 浅焙 Light 深焙 Dark
grocery 生鲜配送 Grocery_delivery 选配送篮 Build_basket 蔬果 Produce 奶蛋 Dairy
floral 鲜花订购 Bouquet_order 配花束 Build_bouquet 白芍 Peony 向日葵 Sunflower
book 独立书店 Bookshop 订书 Order_books 诗集 Poetry 短篇 Fiction
gear 露营装备 Camping_gear 选装备 Pick_gear 帐篷 Tent 地垫 Mat
print 艺术微喷 Art_prints 选画幅 Order_prints 方幅 Square 宽幅 Wide
lunch 午餐外卖 Lunch_delivery 加餐 Add_meals 意面 Pasta 沙拉 Salad
merch 乐队周边 Band_merch 选周边 Choose_merch 帽子 Cap 海报 Poster
bread 烘焙预售 Bakery_preorder 预留面包 Reserve_loaf 酸种 Sourdough 黑麦 Rye
kit 电子套件 Electronics_kits 购套件 Buy_kit 传感器 Sensor 控制板 Controller
seat 票务 Ticketing 观众 Guest
concert 音乐会选座 Concert_seats 确认座位 Confirm_seat 正厅 Stalls 楼座 Balcony
cinema 影院选座 Cinema_seats 选影厅 Choose_screen 巨幕 IMAX 小厅 Studio
rail 高铁选座 Rail_seats 选车厢 Choose_car 安静车 Quiet 商务车 Business
ferry 渡轮订票 Ferry_pass 选甲板 Pick_deck 前舱 Bow 后舱 Stern
lecture 讲座报名 Lecture_signup 预留席位 Reserve_place 设计 Design 科学 Science
bus 机场巴士 Airport_shuttle 选班次 Choose_route 直达 Direct 经停 Local
match 球赛看台 Stadium_stands 选看台 Pick_stand 主队 Home 客队 Away
park 车位预留 Parking_space 占车位 Hold_space 充电位 EV 普通位 Regular
desk 共享工位 Coworking_desk 选工位 Choose_desk 窗边 Window 内侧 Inner
theatre 剧场订座 Theatre_tickets 选剧场 Pick_hall 大剧场 Main 实验场 Blackbox
audit 企业管理 Operations 负责人 Operator
expense 费用审批 Expense_approval 核准报销 Approve_expense 差旅 Travel 办公 Supplies
leave 假期审核 Leave_review 审批申请 Review_leave 年假 Annual 调休 Flex
invoice 发票核对 Invoice_matching 匹配账单 Match_invoice 采购 Purchases 物流 Freight
quality 出厂质检 Quality_inspection 签收批次 Accept_batch 机加工 Parts 包材 Packaging
moderate 内容审核 Content_review 审阅稿件 Review_post 专栏 Column 访谈 Interview
vendor 供应商准入 Vendor_review 审核资质 Verify_vendor 本地 Local 跨区 Regional
hire 候选人排期 Interview_planning 确认面试 Confirm_interview 产品 Product 研发 Engineering
asset 资产盘点 Asset_inventory 核验资产 Verify_asset 电脑 Laptop 显示器 Display
release 版本验收 Release_review 签收构建 Approve_build 网页 Web 客户端 Native
grant 项目立项 Grant_review 核准项目 Approve_plan 研究 Research 实践 Practice
budget 经营分析 Analytics 分析师 Analyst
finance 财务预算 Finance_budget 分配预算 Set_budget 运营 Operations 增长 Growth
stock 仓库补货 Stock_planning 调整库存 Allocate_stock 原材料 Raw 成品 Goods
solar 光伏调度 Solar_dispatch 分配电量 Route_energy 储能 Storage 并网 Grid
water 灌溉配额 Irrigation_quota 分配水量 Allocate_water 苗圃 Nursery 果园 Orchard
ads 广告投放 Ad_spend 分配费用 Split_spend 搜索 Search 信息流 Feed
fund 研究经费 Research_funds 划拨额度 Assign_funds 样品 Samples 设备 Hardware
hours 工时规划 Workload 分配工时 Plan_hours 设计 Design 测试 Testing
cloud 云端容量 Cloud_storage 划分空间 Assign_space 热存储 Hot 归档 Archive
carbon 碳排配额 Carbon_quota 分配额度 Set_quota 办公室 Office 工厂 Factory
fleet 运力调度 Fleet_dispatch 调配车辆 Assign_vehicles 冷链 Chilled 标准 Regular
read 出版 Publishing 读者 Reader
news 新闻简报 News_digest 收藏报道 Save_story 城市更新 Urban_renewal 公共空间 Public_space
guide 知识库 Knowledge_base 标记文档 Pin_guide 快速开始 Quick_start 常见问题 FAQ
law 律所业务指南 Law_firm_guides 收藏指南 Save_guide 合同 Contracts 知识产权 IP
story 儿童绘本 Storybook 保存进度 Save_page 森林 Forest 海岛 Island
recipe 料理手册 Recipe_bookmark 收藏食谱 Save_recipe 南瓜汤 Pumpkin_soup 柠檬塔 Lemon_tart
photo 摄影作品集 Photo_portfolio 收藏作品 Collect_work 临海 Coast 山路 Ridge
archive 地方档案 City_archive 保存史料 Save_record 旧车站 Old_station 码头 Pier
journal 期刊检索 Paper_index 加入书架 Add_to_shelf 生态 Ecology 建筑 Architecture
trail 徒步路书 Trail_notes 保存路线 Save_trail 河谷 Valley 山脊 Summit
manual 设备手册 Device_manual 保存章节 Save_section 校准 Calibration 维护 Service
plan 协作 Workflow 执行人 Assignee
team 团队看板 Team_kanban 完成任务 Complete_task 原型 Prototype 测试 Test
course 课程学习 Course_progress 完成单元 Finish_unit 构图 Composition 色彩 Color
move 搬家清单 Moving_list 确认装箱 Check_boxes 书籍 Books 餐具 Plates
trip 旅行清单 Travel_list 确认行李 Pack_bag 证件 ID 衣物 Clothes
garden 园艺养护 Garden_tasks 记录养护 Log_care 浇水 Water 修枝 Prune
museum 藏品入库 Collection_intake 完成登记 Register_work 瓷器 Ceramics 书画 Scroll
build 工地巡检 Site_inspection 记录检查 Log_check 材料 Material 进度 Schedule
event 活动筹备 Event_plan 确认筹备 Finish_setup 场地 Venue 物资 Supplies
podcast 播客制作 Podcast_edit 提交片段 Save_edit 片头 Intro 正文 Episode
habit 习惯打卡 Habit_tracker 完成打卡 Check_in 阅读 Reading 拉伸 Stretch
report 公共服务 Civic 居民 Resident
road 道路报修 Road_issue 上报道路 Report_road 坑洼 Pothole 积水 Flooding
light 路灯故障 Street_lights 登记故障 Log_fault 熄灭 Out 闪烁 Flicker
lost 失物登记 Lost_property 发布寻物 File_loss 钥匙 Keys 钱包 Wallet
feedback 意见征集 Public_feedback 提交建议 Submit_idea 交通 Transit 公园 Parks
noise 噪声反馈 Noise_report 记录时段 File_report 施工 Works 设备 Machinery
recycle 回收报备 Recycling 申请回收 Request_pickup 家电 Appliance 纸箱 Cardboard
barrier 无障碍设施 Access_issue 反馈障碍 Report_barrier 坡道 Ramp 电梯 Lift
parcel 快递异常 Parcel_claim 发起查询 Request_trace 破损 Damage 延迟 Delay
support 售后工单 Help_ticket 建立工单 Open_ticket 退换 Returns 缺件 Missing_parts
bug 缺陷跟踪 Bug_report 创建缺陷 Log_bug 布局 Layout 交互 Interaction
rate 创作工具 Creator 创作者 Creator
image 图片压缩 Image_compression 压缩图片 Compress_photo 照片 Photo 插图 Artwork
video 视频剪辑 Video_trim 预览片长 Trim_clip 访谈 Interview 短片 Short
sound 音频淡出 Audio_fade 设置淡出 Set_fade 旁白 Voice 环境音 Ambient
map 地图比例 Map_scale 预览比例 Set_scale 城区 City 郊区 Rural
type 排版试样 Type_specimen 应用字号 Apply_size 正文 Body 标题 Heading
bake 烘焙配比 Baking_ratio 调整含水量 Set_hydration 法棍 Baguette 吐司 Toast
lightmix 舞台灯光 Stage_lighting 保存亮度 Save_level 面光 Front 背光 Back
robot 机械节拍 Cycle_timer 估算周期 Estimate_cycle 装配 Assembly 包装 Packing
motion 动效曲线 Motion_timing 设置时长 Set_duration 进场 Enter 离场 Exit
print3 打印缩放 Print_scale 查看尺寸 Preview_size 竖版 Portrait 横版 Landscape
route 出行 Mobility 出行者 Traveller
metro 地铁换乘 Metro_route 选择线路 Choose_line 南线 South 北线 North
bike 骑行路线 Cycle_route 导出行程 Save_ride 沿江 River 城区 City
museumwalk 博物馆动线 Museum_path 选参观路线 Choose_path 古代 Ancient 现代 Modern
campus 校园导航 Campus_walk 保存步行路线 Save_walk 东门 East_gate 南门 South_gate
freight 货运路径 Freight_route 规划运单 Plan_route 高速 Express 国道 Local
hike 登山向导 Mountain_route 记录行程 Save_trip 西坡 West 东坡 East
ev 充电站导航 Charging_route 确认站点 Choose_stop 服务区 Services 商场 Mall
island 环岛行程 Island_itinerary 规划行程 Plan_trip 沿海 Coastal 内陆 Inland
shopwalk 商圈导购 Shopping_route 生成路线 Save_route 街铺 Street 室内 Indoor`
  for (const line of rows.split('\n')) {
    const p = line
      .replaceAll('_', '~')
      .split(' ')
      .map((w) => w.replaceAll('~', ' '))
    if (p.length === 5) {
      group = p
      continue
    }
    const [type, cn, en, user, client] = group,
      [id, z, e, act, go, x, a, y, b] = p
    const [f, g, empty, recovery, avoid, risk, ...refs] = meta[type]
    const index = n++,
      j = index % 10
    const units = ['¥', '件', 'kWh', 'L', '¥', '¥', 'h', 'GB', 'kg', '辆']
    const levels = ['KB', 's', 'ms', '×', 'px', '%', '%', 's', 'ms', '%']
    const cell = {
      id,
      name: [z, e],
      type,
      domain: [cn, en],
      audience: [user, client],
      action: [act, go],
      items: [
        [x, a],
        [y, b],
      ],
      aliases: [z, e.toLowerCase(), id],
      fields: [x + ' / ' + y + ' · ' + f, a + ' / ' + b + ' · ' + g],
      empty: [empty, recovery],
      avoid: [avoid, risk],
      styles: [...refs, 33 + (index % 27)],
      price: 12 + ((index * 17) % 79),
      unit: type === 'rate' ? levels[j] : type === 'budget' ? units[j] : '',
      index,
    }
    D.scenes.push(cell)
  }
  const aliases = {
    brew: ['咖啡店', '咖啡豆', 'coffee shop'],
    finance: ['资金分配', '预算', 'finance'],
    support: ['售后', 'support ticket'],
    course: ['在线课程', '学习进度', 'learning'],
    guide: ['帮助中心', 'documentation'],
    law: ['律师事务所', '律所', '法律', 'law firm','legal library','法律文库'],
    concert: ['演唱会', '演出票', 'concert', '活动门票', 'event ticket', '票根', 'ticket stub'],
    photo: ['摄影', 'portfolio'],
    team: ['任务看板', 'kanban'],
    clinic: ['医院', '挂号', 'hospital'],
    lunch: ['餐厅点餐', 'restaurant', '外卖'],
    news: ['新闻', 'news'],
    salon: ['理发', 'haircut'],
    dental:['牙科','牙医','牙齿清洁','洗牙','洁牙','口腔诊所','口腔医院','口腔科','口腔清洁','牙齿美白','看牙','补牙','dentist','dental clinic','dental appointment','teeth cleaning','tooth cleaning','hygienist','oral care'],
    image:['压缩图片','压缩照片','图片瘦身','图片减肥','照片瘦身','照片压缩','压图','图像压缩','减小图片','压缩相片','图片体积','compress images','image compressor','compressor for photos','photo compressor','photo compression','compress pictures','resize photos','image optimizer','reduce file size','image size reducer'],
    stay:['住宿预订','民宿','酒店','订房','订酒店','旅店','客栈','guesthouse','room reservation','lodging','inn booking'],
    cinema:['电影票','电影院','影院','movie tickets','movie theater'],
    rail:['火车票','火车选座','高铁','train ticket','train seat'],
    leave:['请假','年假','休假','time off','vacation request','leave request'],
    invoice:['发票','核票','invoice review'],
    hire:['面试','应聘','interview'],
    road:['道路破损','路面','坑洼','pothole'],
    light:['路灯','street light','streetlight'],
    lost:['失物招领','遗失物','lost and found'],
    bug:['缺陷','缺陷跟踪','bug report','issue tracker'],
    video:['剪视频','视频剪辑','剪辑视频','video editor','trim video'],
    habit:['打卡','habit tracker'],
    desk:['工位','hot desk','desk reservation'],
    floral:['鲜花','花束','florist','bouquet'],
    bike:['骑车','单车','cycling','bike route'],
    park:['停车位','车位','停车场','parking'],
    podcast:['播客','podcast editor'],
    pet:['宠物','pet grooming'],
    
    parcel: ['快递', 'delivery issue'],
    metro: ['地铁', 'subway'],
    expense: ['报销', 'expenses'],
    grocery: ['商城', '电商', 'shop', 'store'],
    event: ['活动策划', 'event planning'],
    story: ['绘本', 'picture book'],
    gear: ['露营', 'camping'],
    trail: ['徒步', 'hiking'],
    book: ['书店', 'bookstore'],
  }
  // 同义词同时用于设计库检索与任务匹配，不把业务名直接当成页面目标。
  const vocabulary={
   bread:'面包店|面包房|烘焙店|烘培店|吐司|可颂|bakery|pastry|croissant|bread order',
   bus:'机场巴士|机场大巴|机场接驳|接驳车|airport shuttle|airport express|airport bus',
   sound:'声音淡出|淡出音频|音量渐弱|audio fade|fade out|fade audio|fade the audio|audio out|fade the sound',
   coach:'健身房|约教练|私教|教练预约|健身课程|personal trainer|training session|personal training',
   merch:'周边商品|乐队周边|粉丝周边|周边商城|merchandise|band merch|merch store',
   concert:'音乐节|音乐会|选演出票|选演唱会座位|音乐演出|gig tickets|live show tickets',
   rail:'高铁票|列车选座|train booking|railway ticket',
   lecture:'讲座|宣讲会|活动报名|讲座预约|seminar|register for a talk|lecture signup',
   book:'书城|购书|买书|book shop|bookstore',
   salon:'发廊|发型师|剪头发|剪发|hair appointment|barber',
   court:'订球场|场地预定|网球场|羽毛球场|tennis court|badminton',
   repair:'维修师傅|家电维修|上门修理|home repair',
   studio:'录音棚|recording studio',tour:'展览预约|展览讲解|guided tour',visa:'签证预约|visa appointment',
   team:'协作看板|项目看板|项目协作|团队协作|task board|team board',
   grocery:'网购|生鲜|蔬菜配送|购物车|在线商城|ecommerce|e-commerce|online store|shopping cart',
   lunch:'订餐|下单点餐|点外卖|送餐|takeout|food delivery',brew:'咖啡馆|咖啡厅|手冲|café|coffee order|coffee beans',
   gear:'户外装备|camping gear',kit:'电子元件|electronic kit',print:'照片打印|fine art print',
   ferry:'轮渡|船票|ferry ticket',match:'足球票|比赛门票|球赛|match tickets',theatre:'戏剧|剧院|theater tickets',
   leave:'批假|休假审核|请假审批|vacation approval|leave approval',
   quality:'质检|质量检查|quality control',moderate:'审核内容|帖子审核|content moderation',vendor:'供应商|vendor onboarding',
   asset:'盘点|库存清点|inventory check',grant:'立项|项目审批|project approval',release:'上线验收|发布检查|release checklist',
   finance:'财务|收支|账单|budget|financial dashboard',expense:'差旅费|费用核准|差旅审批|expense report|expense approval',
   stock:'补货|补库存|库存预警|stock planning|restock|reorder',fund:'科研经费|研究资金|research budget',
   ads:'广告预算|ad budget',water:'灌溉|irrigation',solar:'太阳能|光伏|solar power',fleet:'车队|车队管理|fleet management',
   hours:'排工时|工时|working hours',cloud:'云存储|云容量|cloud storage',carbon:'碳排放|carbon credits',
   law:'法律服务|律师|律师行|legal services',photo:'作品集|摄影师|摄影展|photography portfolio|photographer',
   guide:'文档库|企业知识库|知识中心|help center|knowledge base',manual:'使用手册|设备说明书|说明书|user manual|device manual',
   news:'资讯|简报|日报|newsroom|daily digest',recipe:'食谱|菜谱|cookbook',archive:'历史档案|local archive',
   journal:'期刊|论文检索|journal search',trail:'登山路书|trail guide',course:'课程表|课程进度|网课|在线学习|online course',
   move:'搬家|moving checklist',trip:'行李清单|出行清单|packing list',garden:'养花|植物养护|plant care',museum:'文物入库|accession',
   build:'施工检查|工地|site inspection',event:'活动筹备|活动计划|event checklist',
   support:'客服工单|维修工单|工单系统|help desk',feedback:'意见反馈|建议箱|feedback form',noise:'噪音投诉|噪声|noise complaint',
   recycle:'回收站|垃圾回收|recycling',barrier:'无障碍通道|坡道|accessibility issue',parcel:'包裹|物流异常|missing parcel',
   type:'字体预览|字体排印|font preview',map:'地图缩放|map zoom',bake:'面团|烘焙比例|dough',
   lightmix:'灯光调节|舞台灯|stage lighting',motion:'缓动曲线|动画曲线|easing curve',robot:'机器人节拍|robot cycle',print3:'3d打印|3d print',
   ev:'充电桩|充电站|充电点|ev charger|charging station',bike:'自行车|bike navigation',campus:'校内导航|校园地图|campus map',
   museumwalk:'博物馆导航|参观路线|museum route',freight:'货运|运输路线|freight route',hike:'徒步路线|登山路线|hiking route',island:'环岛|island tour',shopwalk:'逛街路线|商场导购|mall map'
  }
  for(const [id,list] of Object.entries(vocabulary))aliases[id]=[...new Set([...(aliases[id]||[]),...list.split('|')])]
  const notes = {
  "stay": [
    "确认两晚是否连续可订",
    "Check availability for both nights"
  ],
  "clinic": [
    "核对科室及出诊日期",
    "Check department and clinic day"
  ],
  "dental": [
    "预约前核对诊室地址",
    "Match the dental office address"
  ],
  "salon": [
    "显示造型师的下一个空档",
    "Show the stylist’s next opening"
  ],
  "court": [
    "对照场地类型和使用时段",
    "Match court type and duration"
  ],
  "repair": [
    "标明师傅到达的时间窗",
    "Show the arrival window"
  ],
  "pet": [
    "对照护理项目与接待时间",
    "Match service to intake time"
  ],
  "tour": [
    "先看讲解语言和集合点",
    "Check tour language and meeting point"
  ],
  "visa": [
    "先核对业务窗口和取号日期",
    "Verify counter and queue date"
  ],
  "studio": [
    "区分录音和设备准备时间",
    "Allow booth setup time"
  ],
  "coach": [
    "冲突时保留原训练项目",
    "Retain the exercise on rescheduling"
  ],
  "brew": [
    "留意烘焙程度与每包单价",
    "Compare roast and price per bag"
  ],
  "grocery": [
    "区分按件与称重价格",
    "Separate units from weight"
  ],
  "floral": [
    "缺货时说明替代花材",
    "Identify substitutes on shortage"
  ],
  "book": [
    "区分版本与装帧",
    "Distinguish edition and binding"
  ],
  "gear": [
    "标明装备的适用人数",
    "Show capacity for each item"
  ],
  "print": [
    "核实画幅与纸张方向",
    "Check format and orientation"
  ],
  "lunch": [
    "下单前保留配料说明",
    "Keep ingredients near checkout"
  ],
  "merch": [
    "按单品核对库存",
    "Check stock per item"
  ],
  "bread": [
    "说明预留数量与取货批次",
    "Separate pickup batches"
  ],
  "kit": [
    "列出配件与主体的数量",
    "Show included components"
  ],
  "concert": [
    "保持舞台方向不变",
    "Keep stage orientation stable"
  ],
  "cinema": [
    "选座时保留影厅名称",
    "Keep screen and row in view"
  ],
  "rail": [
    "区分车厢号与座号",
    "Distinguish coach and seat"
  ],
  "ferry": [
    "切换甲板需复核余位",
    "Recheck vacancies by deck"
  ],
  "lecture": [
    "确认场次后才选座",
    "Confirm the session first"
  ],
  "bus": [
    "显示班次与上下车点",
    "Show route and pickup stop"
  ],
  "match": [
    "分清主客看台",
    "Distinguish home and away"
  ],
  "park": [
    "充电车位须标出用途",
    "Identify EV spaces"
  ],
  "desk": [
    "选择座位前标示区域",
    "Label workspace zones"
  ],
  "theatre": [
    "不同剧场独立编号",
    "Number each hall separately"
  ],
  "expense": [
    "对照原始凭证和报销项",
    "Match receipt to expense"
  ],
  "leave": [
    "请假日期须与排班核对",
    "Check against shifts"
  ],
  "invoice": [
    "核对发票号与账单",
    "Match invoice to ledger"
  ],
  "quality": [
    "追踪每批质检凭证",
    "Trace evidence by batch"
  ],
  "moderate": [
    "记录审阅对象与修改版次",
    "Check content revision"
  ],
  "vendor": [
    "明确资质的有效期",
    "Check document expiry"
  ],
  "hire": [
    "排期变更保留原候选人",
    "Retain candidate when rescheduling"
  ],
  "asset": [
    "核对序列号和保管人",
    "Check serial and custodian"
  ],
  "release": [
    "确认验收构建编号",
    "Confirm build identifier"
  ],
  "grant": [
    "避免重复立项",
    "Check for duplicate proposals"
  ],
  "finance": [
    "同时显示可用余额和总预算",
    "Show balance with total budget"
  ],
  "stock": [
    "不得超出可调库存",
    "Respect available inventory"
  ],
  "solar": [
    "对齐电量统计周期",
    "Use a common energy interval"
  ],
  "water": [
    "按区域显示剩余额度",
    "Track water by area"
  ],
  "ads": [
    "分清总额与渠道消耗",
    "Distinguish spend by channel"
  ],
  "fund": [
    "明确经费使用范围",
    "Check fund restrictions"
  ],
  "hours": [
    "保留可用工时分母",
    "Keep available hours visible"
  ],
  "cloud": [
    "对照各存储层单位",
    "Use consistent storage units"
  ],
  "carbon": [
    "标明配额的计量口径",
    "Label emission units"
  ],
  "fleet": [
    "核对车型与可用台数",
    "Match fleet type and count"
  ],
  "news": [
    "明确报道发布时间",
    "Show publication time"
  ],
  "guide": [
    "让用户返回上次检索词",
    "Restore the last query"
  ],
  "law": [
    "区分原文与摘要",
    "Separate source from abstract"
  ],
  "story": [
    "回到当前章节而非封面",
    "Resume the current chapter"
  ],
  "recipe": [
    "查找食谱后保留分量",
    "Retain serving size"
  ],
  "photo": [
    "图片说明不遮挡主体",
    "Keep captions off the subject"
  ],
  "archive": [
    "保留档案编号",
    "Preserve accession numbers"
  ],
  "journal": [
    "标明出处和版次",
    "Identify publication and edition"
  ],
  "trail": [
    "路径说明须对应地标",
    "Tie directions to landmarks"
  ],
  "manual": [
    "显示适用设备型号",
    "Specify the device model"
  ],
  "team": [
    "区分正在处理与已完成",
    "Separate active and complete"
  ],
  "course": [
    "标示未完成单元",
    "Identify incomplete lessons"
  ],
  "move": [
    "区分未装箱与待搬运",
    "Separate packing and transit"
  ],
  "trip": [
    "按行程复核物品",
    "Check items against itinerary"
  ],
  "garden": [
    "记录上次养护动作",
    "Indicate last care step"
  ],
  "museum": [
    "藏品状态需可追溯",
    "Keep accession steps traceable"
  ],
  "build": [
    "保留未复核项",
    "Keep pending checks visible"
  ],
  "event": [
    "先核对场地再确认物资",
    "Check venue before supplies"
  ],
  "podcast": [
    "按片段标记完成",
    "Mark each segment separately"
  ],
  "habit": [
    "允许修正误打卡",
    "Allow mistaken check-ins to be undone"
  ],
  "road": [
    "记录受影响的路段",
    "Specify affected section"
  ],
  "light": [
    "补充路灯位置",
    "Locate the lamp"
  ],
  "lost": [
    "隐藏联系信息",
    "Keep contact details private"
  ],
  "feedback": [
    "区分意见类别与具体诉求",
    "Separate topic and request"
  ],
  "noise": [
    "标注问题发生时间",
    "Record occurrence time"
  ],
  "recycle": [
    "标注物品种类与数量",
    "Specify material and count"
  ],
  "barrier": [
    "描述无法通过的位置",
    "Locate the access barrier"
  ],
  "parcel": [
    "勿公开完整运单号",
    "Redact shipment identifiers"
  ],
  "support": [
    "标明问题和希望的处理方式",
    "Describe the requested remedy"
  ],
  "bug": [
    "列出复现操作与预期",
    "Include steps and expectation"
  ],
  "image": [
    "文件大小只是估算值",
    "Mark file size as an estimate"
  ],
  "video": [
    "不要把总片长当作剪辑点",
    "Separate duration from cut position"
  ],
  "sound": [
    "区分毫秒与秒",
    "Label milliseconds explicitly"
  ],
  "map": [
    "说明缩放倍数",
    "Specify zoom multiple"
  ],
  "type": [
    "同时检查中文和数字",
    "Check digits beside CJK"
  ],
  "bake": [
    "含水量相对于面粉重量",
    "Express hydration against flour"
  ],
  "lightmix": [
    "区分通道与亮度",
    "Separate channel and intensity"
  ],
  "robot": [
    "区分单次和整批时间",
    "Separate cycle and batch time"
  ],
  "motion": [
    "系统静态偏好优先",
    "Honor reduced motion"
  ],
  "print3": [
    "区分原稿和输出比例",
    "Distinguish input and output scale"
  ],
  "metro": [
    "标明换乘路径",
    "Identify the interchange"
  ],
  "bike": [
    "说明骑行路线封闭点",
    "Mark cycling closures"
  ],
  "museumwalk": [
    "区分展厅与入口",
    "Separate gallery and entrance"
  ],
  "campus": [
    "标明校园出入口",
    "Name each campus gate"
  ],
  "freight": [
    "确认运输路线通行条件",
    "Show route restrictions"
  ],
  "hike": [
    "线路不可用时提供退路",
    "Offer an alternate trail"
  ],
  "ev": [
    "充电点不可用时改选站点",
    "Reroute to an available charger"
  ],
  "island": [
    "对照沿岸与内陆耗时",
    "Compare inland and coastal time"
  ],
  "shopwalk": [
    "入口变动时更新路线",
    "Reflect changed entrances"
  ]
}

  const emptyState = {
    stay:['所选日期无房','No vacancy in this range'],slot:['所选时间已约满','This slot is full'],cart:['库存不足','Out of stock'],seat:['该位置已占用','This spot is taken'],audit:['缺少复核材料','Evidence missing'],budget:['无剩余额度','No capacity left'],read:['没有匹配条目','No results'],plan:['还有待检查项','Checks remain'],report:['尚未填写描述','Description missing'],rate:['设定值不合法','Invalid setting'],route:['路线暂时封闭','Route unavailable']
  }
  for (const s of D.scenes) {
    const m = meta[s.type]
    s.aliases.push(...(aliases[s.id] || []))
    s.empty ??= [m[2], m[3]]
    s.recovery = s.empty
    s.empty=emptyState[s.type]
    s.priority=notes[s.id]
    s.avoid=s.avoid.map((x,i)=>s.priority[i]+' · '+x)
    s.mobile = [
      s.action[0] + '前保留' + s.fields[0].split('·').at(-1) + '，单列排列',
      'Stack fields with ' + s.fields[1].split('·').at(-1) + ' near ' + s.action[1],
    ]
    s.reason = [
      s.name[0] + '优先突出' + s.items[0][0] + '与' + s.items[1][0] + '的区别。',
      s.name[1] + ' compares ' + s.items[0][1] + ' and ' + s.items[1][1] + ' before the decision.',
    ]
    if(s.id==='image'){
      s.fields=['本机图片 · 目标大小 · 对比与下载','Local file · Target size · Compare & download']
      s.recovery=['恢复建议值','Reset target']
      s.priority=['先看输出大小与清晰度，再下载','Check file size and detail before downloading']
      s.avoid=['图片不离开设备，可用 PNG 保留透明背景。','Local only. PNG preserves transparency.']
    }
    if(s.id==='dental'){
      s.action=['试约洁牙','Try booking']
      s.fields=['诊室 · 日期 · 可用时段','Office · Date · Available times']
      s.domain=['口腔护理','Dental care']
      s.audience=['预约人','Visitor']
    }
    s.example = [s.name[0] + '，' + s.action[0], s.name[1] + ' — ' + s.action[1]]
  }
  // 单独注册扩展任务，保留原有 100 项的稳定索引。
  const roster = {
    id:'roster',type:'roster',index:100,name:['人员排班','Staff roster'],
    domain:['团队运营','Workforce'],audience:['排班负责人','Shift coordinator'],action:['检查夜班表','Check night coverage'],
    items:[['资质','Eligibility'],['连续夜班','Consecutive nights']],unit:'',price:0,styles:[11,22,25,39],
    aliases:['护士排班','排班表','夜班表','值班表','员工排班','轮班表','staff scheduling','duty roster','shift planner','nurse roster','nursing rota','shift schedule'],
    fields:['夜班 · 人员 · 资质','Night · Staff · Eligibility'],empty:['夜班待安排','Unassigned shift'],
    avoid:['岗位资质与连续夜班须分别核对','Check eligibility and consecutive shifts independently'],
    priority:['优先解决缺岗与冲突','Resolve coverage gaps first'],recovery:['重排冲突班次','Repair assignments'],
    mobile:['逐日选人，紧邻展示冲突','Assign daily with inline conflicts'],
    reason:['核对三晚覆盖并避免同人连班','Check three nights without consecutive assignments'],
    example:['按资质安排三晚夜班','Schedule three nights by eligibility']
  }
  D.tasks=[...D.scenes,roster]
  D.fallback = {
    ...D.scenes.find((s) => s.id === 'team'),
    id: 'general',
    priority:['先说明任务，再核对结果','Describe the task before checking outcomes'],
    name: ['通用任务', 'General task'],
    items: [
      ['检查输入', 'Review inputs'],
      ['核对结果', 'Verify output'],
    ],
    fields: ['目标 · 步骤 · 完成', 'Goal · Steps · Done'],
    avoid: ['信息不足，请指定行业', 'Insufficient evidence. Choose a task.'],
  }
})()
