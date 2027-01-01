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
  const sceneIndex = D.tasks.map((item) => ({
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
    roster:
      /排班|排夜班|值班表|轮班|班次分配|夜班.{0,12}(?:安排|人员|分配|资质|连续|值班)|(?:staff|nurs\w*|hospital|worker|employee|team|shift|night|duty).{0,24}(?:rotas?\b|shifts?\b|roster|schedul)|(?:roster|assign|schedule|rota).{0,18}(?:nurs|shift|staff|employee)/,
    tour: /museum tour|guided tour|展览导览/,
    court: /球场|网球场|羽毛球场|tennis court|badminton court/,
    coach: /私教|personal trainer/,
    salon: /剪头发|剪发|理发|haircut|hair appointment/,
    pet: /宠物.{0,6}(?:护理|洗澡|美容)|pet groom/,
    repair: /上门.{0,6}(?:维修|修理)|home repair/,
    desk: /\b(?:coworking|co-working|hot desk|desk (?:reservation|booking)|(?:book|reserve|rent).{0,12}desk)\b|共享工位|办公桌预订/,
    invoice:
      /(核对|复核|核验|检查|勾选|审核|查验).{0,6}发票|发票.{0,6}(核对|审核|查验)|(?:verify|check|review|match).{0,12}invoices?/,
    ads: /ad(?:vertising)? (?:spend|budget|campaign)|投放预算|广告费|渠道投放/,
    hire: /面试|候选人.{0,6}(?:排期|安排|日程)|interview (?:slot|schedul)/,
    team: /kanban|团队看板|任务看板|跨列拖动/,
    park: /parking (?:spot|space|lot|reservation)|reserve.{0,8}parking|预约停车|停车位|预订车位/,
    guide: /知识库|操作手册|knowledge base|documentation search/,
    dental:
      /(?:牙科|口腔科|看牙|补牙|dental|hygienist|牙医|dentist|dental (?:visit|appointment|booking)|洗牙|洁牙|清洁牙齿|口腔清洁|牙齿清洁|牙结石|dental clean|teeth.{0,12}clean|clean.{0,12}teeth|scaling and polishing|dentist.{0,16}(?:appointment|visit|book))/,
    image:
      /(?:压图|图片瘦身|贴纸压缩|相片减减肥|(?:photo|image|picture|screenshot|headshot|avatar).{0,26}(?:optim|reduc|down to|compress|squish|shrink)|(?:图[片像]?|照片|相片|头像|证件照|上传照|照⽚|photo|image|picture|png|jpe?g|webp).{0,32}(?:压[到成缩小至]|瘦身|减小|体积|缩[到小至]|小于|控制在|不超过|减肥|compress|shrink|smaller|reduc|under|\d\s*[mk]i?b)|(?:压缩|缩小|精简|减小|compress|shrink|smaller|reduce|resize).{0,28}(?:图|照片|相片|头像|photo|image|picture|png|jpe?g|webp))/,
    concert: /(?:演唱会|音乐会|演出|concert|gig).{0,18}(?:座|票|seat|ticket)|(?:seat|ticket).{0,12}concert/,
    stay: /(?:住宿|预订客房|旅馆|客房预订|订房|订一间房|青旅|hostel|lodging|vacation rental|villa|酒店|住两晚|民宿|旅店|客栈|入住|hotel|cabin|guest ?house|airbnb|bed and breakfast)/,
    clinic:
      /clinic|outpatient|doctor.{0,15}(?:book|visit)|门诊|挂号|(?:预约|挂号|挂个).{0,10}(?:门诊|科室|医生|大夫|医院)|doctor.{0,10}appointment/,
    expense: /报销|reimburse|expense.{0,16}(?:claim|review|approv)/,
    photo: /摄影.{0,10}(?:作品|画廊)|photograph.{0,14}(?:portfolio|gallery)/,
    metro: /地铁.{0,12}(?:站|换乘|转车|路线)|(?:metro|subway).{0,10}(?:line|route|transfer)/,
    support: /工单(?:提交|处理|指派)|售后.{0,10}(?:工单|报修|维修)|support.{0,10}ticket/,
    law: /律师事务所|律所|law firm|legal practice/,
  }
  function scoreScenes(text, scene) {
    const input = text.slice(0, 2000).toLowerCase().normalize('NFKC').trim()
    const clauses = input
      .replace(/(?:switch|change) (?:the brief )?from (.{1,60}?) to /g, 'previously $1,actually ')
      .replace(/(?:and (?:go (?:straight )?to|instead|make)|改成做) /g, ',actually ')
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
          /^(?:(?:我|我们|请|这个|这次|其实|页面|项目|暂时|i |we )\s*)?(?:先撤掉|撤销|先不|别做|不是|不做|不要|不需要|不用|不想|不再|而非|忽略|取消|排除|去掉|并非|拒绝|ignore |discard |no |not |do not |don't |avoid |exclude |skip |without |instead of |rather than |forget |never )/.test(
            part,
          )
        const matches = words.filter(
          ({ word, regex, broad }) =>
            (!broad || input === word) && (regex ? regex.test(part) : part.includes(word)),
        )
        const combined = part.match(combinations[item.id] || /a^/)?.[0]
        if (!matches.length && !combined) continue
        if (
          (negative &&
            !(item.type === 'slot' && /^(?:no|avoid|skip|without) (?:morning|afternoon)/.test(part))) ||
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
          (combined
            ? item.id === 'roster'
              ? 68
              : item.id === 'dental'
                ? 37
                : item.id === 'image'
                  ? 35
                  : 24
            : 0) +
          (focus ? 55 : 0) +
          (correction ? 72 + index : 0)
        const context =
          /我们做的是|公司主营|已经有|已经上线|由其他|已有系统|另有|we discussed|last week|previous brief/.test(
            part,
          )
        const weight =
          historical ||
          secondary ||
          context ||
          (item.id === 'roster' && /排班表上|查询排班|查看排班|医生排班.{0,10}挂号/.test(part))
            ? 0.1
            : 1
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

  // 离线领域解析。每次只修正一个字段，项目文件只保存结构化的有效值。
  const unitNames = [
    'zero',
    'one',
    'two',
    'three',
    'four',
    'five',
    'six',
    'seven',
    'eight',
    'nine',
    'ten',
    'eleven',
    'twelve',
    'thirteen',
    'fourteen',
    'fifteen',
    'sixteen',
    'seventeen',
    'eighteen',
    'nineteen',
    'twenty',
  ]
  function numerals(s) {
    return s
      .replace(/\b(twenty|thirty)(?:[ -](one|two|three|four|five|six|seven|eight|nine))?\b/g, (_, a, b) =>
        String((a === 'twenty' ? 20 : 30) + (b ? unitNames.indexOf(b) : 0)),
      )
      .replace(new RegExp('\\b(' + unitNames.join('|') + ')\\b', 'g'), (m) => String(unitNames.indexOf(m)))
      .replace(
        /[零〇一二两三四五六七八九十百]+(?=\s*(?:(?:个|位|名|晚|人|夜|天|大人|成人|客人|成年人|晚间|千字节|兆|[km]\b)|[km]i?b))/g,
        (v) => {
          const digits = '零一二三四五六七八九'
          const digit = (x) => digits.indexOf(x.replace('两', '二').replace('〇', '零'))
          if (!/[十百]/.test(v)) return [...v].map(digit).join('')
          let sum = 0,
            n = 0
          for (const x of v)
            if (x === '十' || x === '百') {
              sum += (n || 1) * (x === '十' ? 10 : 100)
              n = 0
            } else n = digit(x)
          return String(sum + n)
        },
      )
  }
  const revision =
    /(?:还是|改[约成到为订用]|更正|换[成到为]|最终|而是|只[选约要能看做留]|实际|instead(?! of)|actually|correction|switch to|change.{0,14}to|make (?:that|it)|\bbut\b|rather (?!than))/
  function prefixOf(q, i) {
    return q
      .slice(0, i)
      .split(/[,;。!?、\n]|\.(?!\d)|(?:但是|而是|\bbut\b)/)
      .at(-1)
      .slice(-45)
  }
  function negated(q, m) {
    const before = prefixOf(q, m.index)
      .replace(/能不能|可不可以|行不行/g, '')
      .split(revision)
      .at(-1)
    const after = q.slice(m.index + m[0].length).trimStart()
    return (
      /(?:不(?:要|约|用|选|去|订|排|能|行|考虑|是|想|接受|需要|留|方便)|别(?:给|排|选|约|安|订|用|挑)?|排除|拒绝|避开|取消|去掉|除外|跳过|禁止|不要安排|除了?|不能选|\b(?:no|not|never|except|avoid|skip|without|exclude|excluding|cancel|neither|nor|instead of|rather than|don't|can't|cannot)\b)(?!超过|低于|多于|少于|晚于|早于|大于|小于| more than| less than| later than| earlier than)[^,;]{0,18}$/.test(
        before,
      ) ||
      /^(?:(?:我|都|也|就|的时段|时间|时段|的预约|一律|的号|这天)?(?:不要|不行|不方便|不可以|不约|没空|没时间|不考虑|不能去|不安排|不合适|不接受|不选|除外|取消|免了|不去|不成|不再|有事|没空)|(?:slots? |appointments? )?(?:(?:is|are) )?(?:out\b|unavailable|off limits|excluded|won't work|doesn't work|do not work|not possible|not an option|not available|not allowed|only if impossible))/.test(
        after,
      )
    )
  }
  function businessIntent(input, item, lang) {
    const q = input
      .slice(0, 2000)
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[‘’]/g, "'")
      .replace(/a\.m\./g, 'am')
      .replace(/p\.m\./g, 'pm')
    const out = {},
      trace = []
    let issue = ''
    const fail = (z, e) => {
      issue ||= lang ? e : z
    }
    const note = (kind, source, value) => trace.push({ kind, source, value, hard: true })
    if (item.type === 'slot') {
      const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
      const excluded = new Set(),
        requiredDays = new Set()
      for (const m of q.matchAll(
        /(?:周|星期|礼拜)([一二三四五六日天1-7])|\b(sun|mon|tue|wed|thu|fri|sat)(?:day|sday|nesday|rsday|urday|rs|s)?s?\b/g,
      )) {
        const d = m[1]
          ? /[1-7]/.test(m[1])
            ? +m[1] % 7
            : '日一二三四五六'.indexOf(m[1].replace('天', '日'))
          : days.indexOf(m[2])
        const lead = prefixOf(q, m.index),
          tail = q.slice(m.index + m[0].length).trimStart()
        if (
          /(?:ignore|disregard|previous|deadline|pitch|交付|截止|上线|汇报|会议|开会)/.test(lead) ||
          /^(?:是项目|是交付|交付|截止|上线|deadline|launch|presentation)/.test(tail)
        )
          continue
        if (/只能是|必须是|只限|仅限|must be/.test(lead) || /^only\b/.test(tail)) {
          if (revision.test(lead) && !/只能/.test(lead)) requiredDays.clear()
          requiredDays.add(d)
        }
        if (negated(q, m) && !/^不(?:约|选|用|要)(?:上|下|早|午)/.test(tail)) {
          excluded.add(d)
          note('excludeDay', m[0], d)
        } else {
          if (revision.test(prefixOf(q, m.index))) excluded.delete(d)
          out.weekday = d
          note('weekday', m[0], d)
        }
      }
      if (excluded.size) out.excludedDays = [...excluded]
      if (requiredDays.size > 1 || excluded.has(out.weekday) || excluded.size === 7)
        fail('日期条件冲突，请保留一个可用的星期。', 'Conflicting days. Leave a permitted weekday.')
      const denied = new Set(),
        allowed = new Set()
      let preferred = null,
        exactSlot = null
      const unavailable = new Set()
      const periods =
        /(上午|早上|早晨|早间|早些|一早|早班|早段|午前|中午前|午饭前|午餐前|早场|早诊|晨间|上半天|(?:(?:0?9|九)\s*(?::30|点\s*(?:半|30分?))|(?:11|十一)\s*(?::00|点(?:整)?|am))(?:\s*am)?|\bmornings?\b|\ba\.?m\b|before (?:noon|lunch|midday|12))|(下午|午后|过午|下半天|午饭后|午餐后|中午后|晚些|(?:14\s*(?::30|点\s*30\s*分?)|(?:2|两|二)\s*(?::30|点半)(?:\s*pm)?)|\bafternoons?\b|\bp\.?m\b|after (?:noon|lunch|midday|12))/g
      for (const m of q.matchAll(periods)) {
        const k = m[1] ? 'am' : 'pm',
          pre = prefixOf(q, m.index),
          post = q.slice(m.index + m[0].length)
        if (/(?:ignore|disregard|the old|deadline|交付|截止)/.test(pre)) continue
        const fixed = /[:点]|11\s*am/.test(m[0])
        const num = k === 'pm' ? 2 : /9|九/.test(m[0]) ? 0 : 1
        const deniedAfter =
          /^\s*(?:(?:的)?(?:号|时段|预约|档|时间|班次|那个|slots?|bookings?|appointments?)?\s*(?:就|全部|也|都|一律|都不|are |is )?(?:关掉|关闭|取消|不能|不许|不让|不行|不接|别|没师傅|停诊|禁|不放|不开放|不可|不开放|blocked|forbidden|disabled|off limits|not allowed))/.test(
            post,
          )
        const veto =
          (negated(q, m) && !(/同一时间|same time/.test(q) && fixed)) ||
          deniedAfter ||
          /(?:不接|不许|别放|禁止|won't accept|disable|block|exclude|don't let|can't book).{0,40}$/.test(pre)
        if (
          /(?:上午|早上|午前|morning)\s*(?:和|与|及|and)\s*(?:下午|午后|afternoon)\s*(?:slots?\s*)?(?:全部禁|禁用|disabled|blocked)/.test(
            q,
          )
        ) {
          denied.add('am')
          denied.add('pm')
        }
        if (fixed && veto) {
          unavailable.add(num)
          note('excludeSlot', m[0], num)
          continue
        }
        if (fixed && !veto) {
          exactSlot = num
          note('slot', m[0], num)
        }
        const corrected =
          /(?:改[为约到成]|换成|更正|而是|actually|correction|switch|instead(?! of)|make that)/.test(pre) ||
          /^\s*instead\b(?! of)/.test(post)
        if (corrected && !veto) {
          allowed.clear()
          denied.delete(k)
          if (!fixed) exactSlot = null
        }
        if (veto) {
          denied.add(k)
        } else {
          preferred = k
          if (
            /仅|只|限|必须|限定|只能|唯一|only|must|require|strictly/.test(pre) ||
            /^\s*(?:(?:visits?|appointments?|slots?)\s+)?(?:only|限定|为限)/.test(post)
          )
            allowed.add(k)
        }
        note('period', m[0], veto ? '!' + k : k)
      }
      if (unavailable.has(1)) denied.add('am')
      if (unavailable.has(2)) denied.add('pm')
      if (exactSlot === 0 && /下一个|下一档|往后顺延|next (?:free|open|available)/.test(q))
        exactSlot = denied.has('am') ? 2 : 1
      const choices = ['am', 'pm'].filter((k) => !denied.has(k) && (!allowed.size || allowed.has(k)))
      if (!choices.length || allowed.size > 1)
        fail('上午和下午条件冲突，请放开至少一个时段。', 'Conflicting times. Allow at least one period.')
      if (choices.length === 1) out.period = choices[0]
      if (preferred || out.period) out.slot = (out.period || preferred) === 'pm' ? 2 : 1
      if (exactSlot !== null) {
        if (unavailable.has(exactSlot) || !choices.includes(exactSlot === 2 ? 'pm' : 'am'))
          fail('指定时间已排除，请更换时段。', 'The requested time is excluded. Choose another slot.')
        out.slot = exactSlot
      }
      if (/(?:只约|只能|必须|only|must).{0,8}(?:晚上|夜间|evening|09:30)/.test(q))
        fail('此示例仅有 11:00、14:30 可约，请换时段。', 'Only 11:00 and 14:30 are available in this demo.')
    }

    if (item.id === 'stay') {
      out.adults = 2
      out.nights = 2
      const price = q.match(
        /(?:每晚|每夜|房价|晚价|nightly rate|per night)\s*(?:价格|单价|为|是|[:=]|of)?\s*(?:[¥￥]|cny\s*)?(\d{1,6})(?:\s*元|(?=\s*(?:[。,\n;]|$)))|(?:[¥￥]|cny\s*)?(\d{1,6})\s*元\s*(?:一晚|每晚|每夜|\/晚)/,
      )
      if (price) {
        out.nightly = Number(price[1] || price[2])
        note('nightly', price[0], out.nightly)
        if (!out.nightly) fail('请填写有效的整栋每晚房价。', 'Enter a positive nightly rate.')
      }
      const s = numerals(
        q
          .replace(
            /(?:我们|我俩|两口子|夫妻俩|两个人)(?:俩|两个)(?=人|出发|去|入住|住|旅行|来|[，,。])/g,
            '两人',
          )
          .replace(/一对夫妻|夫妻俩|我俩|a couple\b/g, '2 adults')
          .replace(/\b(?:a |a single |single )night\b/g, '1 night')
          .replace(/\b(forty|fifty|sixty|seventy|eighty|ninety)\b/g, (w) =>
            String(40 + 10 * ['forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'].indexOf(w)),
          ),
      )
      const matches =
        /(?:([+-]?\d+(?:\.\d+)?)\s*[- ]?\s*(?:(?:个|位|名)?(?:成年人|成人|大人|大客|大|成客|人入住|房客|客人|旅客|人(?!民币|次|均)|成年住客|住客|宾客|游客|客)|(?:位|名)(?!儿童|孩子|小孩|小朋友)|adults?\b|people\b|persons?\b|guests?\b|pax\b))|(?:([+-]?\d+(?:\.\d+)?)\s*[- ]?\s*(?:个)?(?:晚上|晚|夜|nights?\b))|(?:(成人|大人|人数|入住人数|晚数|住宿晚数|夜数|adults?|guests?|nights?|party of|group of)\s*(?:数量|人数|改为|改成|变为|为|是|=|:|x|×|to|of|from)?\s*(\d+(?:\.\d+)?)(?!\d|\.\d))/g
      const forced = {}
      for (const m of s.matchAll(matches)) {
        const pre = prefixOf(s, m.index),
          post = s.slice(m.index + m[0].length)
        if (/(?:元|每)(?:\/)?\s*$/.test(pre)) continue
        if (negated(s, m) && !/(?:不超过|不少于|no more than)\s*$/.test(pre)) continue
        if (
          /^(?:前|之前|内退|前退|前取|取消|以前|免费取消|之前退|\s*(?:prior|before|in advance|cancellation))/.test(
            post,
          ) ||
          /(?:退订|取消|政策|免费|cancellation|cancel|maximum|capacity|最多容纳|最多可住|上限)(?:时间|为|是| of)?\s*$/.test(
            pre,
          )
        )
          continue
        const k = m[2] || /晚|夜|night/.test(m[3] || '') ? 'nights' : 'adults'
        const n = Number(m[1] || m[2] || m[4])
        if (forced[k] && forced[k] !== n && /固定|必须|只能|exactly|must/.test(pre) && !revision.test(pre))
          fail('入住条件冲突，请核对人数和晚数。', 'Conflicting stay requirements. Check guests and nights.')
        if (/固定|必须|只能|exactly|must/.test(pre)) forced[k] = n
        out[k] = n
        note(k, m[0], n)
      }
      if (
        /(?:住|stay for |staying for )\s*半晚/.test(s) ||
        (out.adults !== undefined && (!Number.isInteger(out.adults) || out.adults < 1 || out.adults > 12)) ||
        (out.nights !== undefined && (!Number.isInteger(out.nights) || out.nights < 1 || out.nights > 30))
      )
        fail(
          '整栋示例可选 1–12 位成人、1–30 晚，请输入范围内的整数。',
          'This demo supports 1–12 adults and 1–30 nights. Enter whole numbers in range.',
        )
    }
    if (item.id === 'image') {
      const s = numerals(q.replace(/(\d),(?=\d{3}\b)/g, '$1'))
      let minimum = 0
      let target = null,
        best = -1
      for (const m of s.matchAll(
        /([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*(k(?:i?b|bytes?)?|m(?:i?b|bytes?)?|g(?:i?b)?|兆(?:字节)?|千字节|字节|bytes?|b)(?![a-z])/g,
      )) {
        const pre = prefixOf(s, m.index),
          post = s.slice(m.index + m[0].length).trimStart()
        const goal =
          /(?:到|至|成|为|目标|上限|最大|限制|控制在|限在|最多|小于|低于|超过|大于|控制|输出|不高于|不超|限|改|换|设|压|只要|要|to|output|limit|target|under|below|within|at most|exceed|than|max|cap|<=|≤|<|=|:)\s*$/.test(
            pre,
          ) || /^(?:以内|以下|封顶|之内|内|or less|max)/.test(post)
        const source =
          /(?:原图|源图|原始|输入|原来|原本|之前|上传前|起初|现在是|原文件|原大小|before|original|input|source|from|initial)\D{0,10}$/.test(
            pre,
          ) || /^(?:的)?(?:原图|原文件|source|original|input)/.test(post)
        if (/(?:最少|至少|不低于|at least|minimum)\s*$/.test(pre)) {
          minimum = Number(m[1]) * (/^(?:m|兆)/.test(m[2]) ? 1024 : 1)
          continue
        }
        if (source && !/(?:压到|压至|降到|down to|target|output)/.test(pre)) continue
        if (!goal && (source || (negated(s, m) && !/超|大于|高于|larger|greater/.test(pre)))) continue
        const score = revision.test(pre) || /^instead\b/.test(post) ? 4 : goal ? 3 : source ? 0 : 1
        if (score < best) continue
        const mult = /^(?:k|千)/.test(m[2])
          ? 1
          : /^(?:m|兆)/.test(m[2])
            ? 1024
            : /^g/.test(m[2])
              ? 1048576
              : 1 / 1024
        target = Number(m[1]) * mult
        best = score
        note('kb', m[0], target)
      }
      if (target !== null) {
        if (minimum > target) fail('文件大小下限超过上限。', 'Minimum file size exceeds the limit.')
        if (target < 1 || target > 8192)
          fail(
            '图片输出目标 ' + target + ' KB 超出 1–8192 KB，请修改目标或分开处理。',
            'Image target ' + target + ' KB is outside 1–8192 KB. Choose a supported target.',
          )
        else out.kb = Math.floor(target)
      }
      let alpha = false,
        format = null
      const avoid = new Set()
      for (const m of q.matchAll(
        /透明(?:度|背景|通道|底色|底|区域)?|透底|alpha(?: channel)?|transparen(?:t|cy)|see-through|(?:png|jpe?g|webp|avif|heic|gif|bmp|tiff?|svg)(?![a-z])/g,
      )) {
        const pre = prefixOf(q, m.index),
          post = q.slice(m.index + m[0].length).trimStart()
        if (/透明|透底|alpha|transparen|see-through/.test(m[0])) {
          const drop =
            /(?:舍弃|丢弃|移除|去掉|删掉|忽略|抹掉|放弃|无需|不(?:用|要|必|需要|保留)|remove|without|discard|flatten|drop|ignore|no need|do not keep|don't keep|no)\s*(?:保留|保持|透明|the|any|to keep)?\s*$/.test(
              pre,
            ) || /^(?:不重要|可丢弃|可以去掉|不需要|填白|变白|无需|is optional)/.test(post)
          alpha = !drop || /不能丢|不要去掉|不丢|不得丢|don't (?:lose|remove)|no loss/.test(pre)
          note('alpha', m[0], alpha)
          continue
        }
        const code = m[0] === 'jpg' ? 'jpeg' : m[0]
        const dest =
          /(?:输出|导出|转为|改为|换成|另存|下载|转成|压成|保存|做成|结果|目标|生成|格式|编码|变成|成|用|必须|指定|保持|保留|改用|转|output|export|to|into|as|save|return|need|deliver|want|use|keep|must|format|only|final|make it)\s*(?:格式|为|成|是|用|要|[:=]|a |an |the |in |it |as ){0,5}\s*$/.test(
            pre,
          ) || /^(?:格式输出|输出|导出|格式下载|only|output|please|instead)/.test(post)
        if (negated(q, m) && !/(?:不超过|不超)/.test(pre)) {
          avoid.add(code)
          continue
        }
        if (
          dest ||
          /(?:保存|输出|导出|压完|下载|给我|存|转|另存|格式|固定为|保持|导出格式|export|output|download|deliver|save|final|return|compress to|accepts|in)\S{0,5}\s*(?:only |an? |as |into |to |the )?$/.test(
            pre,
          ) ||
          /^(?:(?:file |as |format |image )*(?:export|output|only|format|optimizer|must|compressor|exclusively|as the only))/.test(
            post,
          ) ||
          revision.test(pre) ||
          (/^(?:png|webp|jpeg|jpg)$/.test(m[0]) &&
            /^(?:文件)?(?:$|[。.!;,])/.test(post) &&
            !/(?:原图|输入|from|source|input|original)/.test(pre))
        ) {
          format = code
          if (revision.test(pre)) avoid.delete(code)
          note('format', m[0], code)
        }
      }
      if (
        /(?:不(?:用|需要)保留了|填白|铺白|白底|flatten(?:s|ed)? .{0,12}(?:onto|on) white|no longer needs? to preserve)/.test(
          q,
        )
      )
        alpha = false
      if (!format)
        format = ['jpeg', 'png', 'webp'].find((name) => !avoid.has(name) && (!alpha || name !== 'jpeg'))
      if (!format) fail('所有适用的输出格式都已排除。', 'All supported formats are excluded.')
      if (alpha) out.alpha = true
      out.format = format || 'jpeg'
      out.kb ??= 200
      if (format && (!['jpeg', 'png', 'webp'].includes(format) || avoid.has(format)))
        fail(
          '输出格式冲突或不支持，请选择 JPEG、PNG 或 WebP。',
          'Unsupported or excluded output. Choose JPEG, PNG or WebP.',
        )
      if (alpha && format === 'jpeg')
        fail(
          'JPEG 不支持透明背景，请改用 PNG 或 WebP，或取消保留透明要求。',
          'JPEG cannot retain transparency. Select PNG or WebP, or allow flattening.',
        )
    }
    return { out, issue, trace }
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
    if (!x || typeof x !== 'object' || Array.isArray(x)) return false
    const int = (n, a, b) => Number.isInteger(n) && n >= a && n <= b
    const fields =
      item.type === 'slot'
        ? {
            weekday: (n) => int(n, 0, 6),
            slot: (n) => int(n, 0, 2),
            period: (v) => ['am', 'pm'].includes(v),
            excludedDays: (v) =>
              Array.isArray(v) &&
              v.length < 7 &&
              new Set(v).size === v.length &&
              v.every((n) => int(n, 0, 6) && x.weekday !== n),
          }
        : item.id === 'stay'
          ? { adults: (n) => int(n, 1, 12), nights: (n) => int(n, 1, 30), nightly: (n) => int(n, 1, 999999) }
          : item.id === 'image'
            ? {
                kb: (n) => int(n, 1, 8192),
                format: (v) => ['jpeg', 'png', 'webp'].includes(v),
                alpha: (v) => v === true && ['png', 'webp'].includes(x.format),
              }
            : {}
    return (
      (!x.period || (x.period === 'am' ? x.slot === 0 || x.slot === 1 : x.slot === 2)) &&
      Object.entries(x).every(([k, v]) => Object.hasOwn(fields, k) && fields[k](v))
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
    const item = match.score ? match.item : D.fallback || D.tasks[0]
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
    const { out: intent, trace: businessTrace, issue: reason } = businessIntent(input, item, lang)
    p.trace.push(...businessTrace)
    if (reason) {
      p.conflict = true
      p.constraint = reason
    }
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
    if (item.id === 'roster')
      output.scope = t([
        '演示范围为三晚、每晚一人、两类示例资格。其他排班规则需要单独配置。',
        'Demo scope: three nights, one person per night and two sample qualifications. Other rules need custom implementation.',
      ])
    if (item.id === 'stay' && /儿童|小孩|孩子|infant|child|kid\b/.test(input))
      output.scope = t([
        '此示例仅计成人。儿童入住规则需要单独配置。',
        'Adults only in this demo. Configure child policies separately.',
      ])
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
    const item = D.tasks.find((s) => s.id === c.scene) || D.fallback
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
    const s = D.tasks.find((x) => x.id === c.scene) || D.fallback,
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
      ...(c.scene==='roster'?['- '+t(['夜班演示 · 三晚每晚一人，按 A/B/A 资格检查，禁止连续两晚同人值班。','Night demo · One assignment per night, A/B/A eligibility, no consecutive nights.'])]:[]),
      ...(c.intent
        ? [
            '- ' +
              t([
                '任务设置 · 周日为 0，时段 0/1/2 为 09:30/11:00/14:30，大小以 KB 计，房价为元/晚',
                'Task settings · Sunday = 0, slots 0/1/2 = 09:30/11:00/14:30, size in KB, nightly price in CNY',
              ]) +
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
    const item = [...D.tasks, D.fallback].find((s) => s.id === c.scene)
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
