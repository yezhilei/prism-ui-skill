// 这批是开发回归，独立验收题另存，按整页生效的值判定。
const path = require('node:path'),
  fs = require('node:fs'),
  assert = require('node:assert/strict')
const root = path.resolve(process.argv[2] || 'skills/prism-ui/assets')
require(root + '/design-data.js')
require(root + '/design-page.js')
const di = require(root + '/design-engine.js')
const cases = [
  ['牙科诊所想让顾客在手机上挑个周六洗牙的时段。', 'dental', { weekday: 6 }],
  ['做一个把照片压到 200KB 以内的小工具，能对比压缩前后。', 'image', { kb: 200 }],
  ['做一个演唱会选座页面，主色必须是 #C2410C。', 'concert', { primary: '#c2410c' }],
  ['Book a dental cleaning for next Saturday, no carousel.', 'dental', { weekday: 6 }],
  ['Turn my photo into a smaller JPEG under 250 KB, show before and after.', 'image', { kb: 250 }],
  ['做一个洁牙预约网站，日期选周五，品牌色改为 rgb(194,65,12)', 'dental', { primary: '#c2410c', weekday: 5 }],
  [
    'I need to compress photos to 1.5 MB. Primary #fc0, motion under 200ms.',
    'image',
    { kb: 1536, primary: '#ffcc00' },
  ],
  ['先做演唱会选座，改成给牙医约个洗牙号，主色从 #123456 改为 #FED', 'dental', { primary: '#ffeedd' }],
  ['不做图片压缩，改做摄影作品集。', 'photo'],
  ['不是预约洗牙，只想挂号看门诊。', 'clinic'],
  ['The dentist wants a photo compressor, not an appointment page.', 'image'],
  [
    'We planned a hotel booking site. Instead build a concert seating page. Brand color #fAFAfa',
    'concert',
    { primary: '#fafafa' },
  ],
  ['品牌色 #abcdef，成功提示用 #01804c，报销审批', 'expense', { primary: '#abcdef', success: '#01804c' }],
  ['Primary rgb(8 24 112), success #ff0. Law firm site.', 'law', { primary: '#081870', success: '#ffff00' }],
  ['演唱会。主色 #fff，不许蓝色', 'concert', { primary: '#ffffff' }],
  ['民宿预订。不要使用 #C2410C，改用 #00f', 'stay', { primary: '#0000ff' }],
  ['先做牙科预约，最后决定做压缩相片的小工具。', 'image'],
  ['给访客选周日下午的口腔清洁时间，系统静态优先。', 'dental', { weekday: 0 }],
  ['给用户提供图片瘦身，目标 512 KB。', 'image', { kb: 512 }],
  ['不要紫色，给演唱会订票，品牌色为 #800080', 'concert', { block: true }],
  ['禁止蓝色。主色必须使用 rgb(0,0,255)。', 'general', { block: true }],
  ['民宿预订，主色 #12345', 'stay', { block: true }],
  ['主色必须是 rgb(258,0,99)，图片压缩', 'image', { block: true }],
  ['主色必须 #111111，主色必须 #eeeeee', 'general', { block: true }],
  ['主色必须 #c2410c，禁止 #c2410c', 'general', { block: true }],
  ['洗牙预约，动效时长 150ms，不要 3D', 'dental', { ms: 150 }],
  ['照片太大，帮我缩到300K，motion 120ms', 'image', { kb: 300, ms: 120 }],
  ['周六音乐会选座，必须用 #000000。', 'concert', { primary: '#000000' }],
  ['不做洗牙，想约理发', 'salon'],
  ['为摄影工作室制作照片压缩工具，保留作品集入口', 'image'],
  ['不要演唱会选座了，只做路灯故障上报。', 'light'],
  ['只改成功提示为 #009900，主色保持 #eeaa00，演唱会', 'concert', { success: '#009900', primary: '#eeaa00' }],
]
const rows = cases.map(([brief, id, expect = {}]) => {
  const result = di.generate(brief),
    opts = result.options
  const actual = {
    scene: result.item.id,
    count: opts.length,
    primary: opts[0]?.tokens.primary,
    success: opts[0]?.tokens.success,
    weekday: opts[0]?.intent?.weekday,
    kb: opts[0]?.intent?.kb,
    ms: opts[0]?.ms,
    issue: result.issue,
  }
  const checks = expect.block
    ? { blocked: !opts.length && !!result.issue }
    : {
        task: actual.scene === id,
        three: opts.length === 3,
        ...Object.fromEntries(
          Object.entries(expect).map(([k, v]) => [
            k,
            opts.length === 3 &&
              opts.every(
                (o) =>
                  (k === 'primary' || k === 'success' ? o.tokens[k] : k === 'ms' ? o.ms : o.intent?.[k]) ===
                  v,
              ),
          ]),
        ),
      }
  const failures = Object.keys(checks).filter((k) => !checks[k])
  return { brief, id, expect, actual, failures }
})
const failures = rows.filter((r) => r.failures.length)
console.log('Precision', rows.length - failures.length, '/', rows.length)
for (const f of failures) console.log(f.brief, f.failures.join(','), JSON.stringify(f.actual))
if (process.argv[3])
  fs.writeFileSync(
    process.argv[3],
    JSON.stringify({ total: rows.length, passed: rows.length - failures.length, rows }, null, 2),
  )
assert.equal(failures.length, 0)
