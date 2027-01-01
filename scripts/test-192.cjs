const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict')
const a = path.resolve(process.argv[2] || 'skills/prism-ui/assets')
require(a + '/design-data')
require(a + '/design-page')
const di = require(a + '/design-engine')
const cases = [
  ['周六想去牙科诊所洗牙，不要下午，只约上午。', 'dental', { weekday: 6, slot: 1, period: 'am' }],
  [
    'Book a Saturday dental cleaning. Morning only, no afternoon appointments.',
    'dental',
    { weekday: 6, slot: 1, period: 'am' },
  ],
  [
    '做个图片压缩工具，把 PNG 压到 150 KB，必须保留透明背景。',
    'image',
    { kb: 150, alpha: true, format: 'png' },
  ],
  ['给我做个图片压缩网页，输出文件最大 10 MB。', 'image', null],
  ['做一个精品民宿预订页，三名成人，住四晚。选好日期后直接给我总价。', 'stay', { adults: 3, nights: 4 }],
  ['给医院做护士排班，按资质分配夜班，不能连续两晚值班。', 'roster', {}],
  ['图片压缩，保持透明，输出 JPEG。', 'image', null],
  ['预约牙科洗牙，不要上午，也不要下午。', 'dental', null],
  ['民宿预订，二十人，住三晚。', 'stay', null],
  ['为门诊预约周五下午的医生，别做护士排班。', 'clinic', { weekday: 5, slot: 2 }],
]
const rows = cases.map(([brief, scene, expected]) => {
  const r = di.generate(brief),
    { options: o, issue } = r
  const passed =
    r.item.id === scene &&
    (expected === null
      ? !!issue && !o.length
      : o.length === 3 && o.every((x) => Object.entries(expected).every(([k, v]) => x.intent?.[k] === v)))
  if (passed)
    for (const x of o) {
      const saved = di.validate(JSON.parse(JSON.stringify(x)))
      assert.deepEqual(saved.intent, x.intent)
      assert(di.bundle(x).length > 1000)
    }
  return { brief, scene, expected, passed, actual: r.item.id, count: o.length, intent: o[0]?.intent, issue }
})
if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(rows, null, 2) + '\n')
console.log('Development replay', rows.filter((r) => r.passed).length, '/', rows.length)
for (const r of rows) if (!r.passed) console.log(r.brief, r.actual, r.intent, r.issue)
if (rows.some((r) => !r.passed)) process.exitCode = 1

// 旧工程与新增字段的边界检查
const valid = (brief) => di.generate(brief).options[0]
const lodging = valid('两位成人住三晚的民宿，房价 360 元一晚')
assert.deepEqual(lodging.intent, { adults: 2, nights: 3, nightly: 360 })
assert.throws(() => di.validate({ ...lodging, intent: { nights: 31 } }))
assert.throws(() => di.validate({ ...lodging, intent: { adults: '3' } }))
const full = valid('周六洗牙预约，09:30 已满，帮我选下一个可用时段')
assert.equal(full.intent.slot, 1)
assert.throws(() => di.validate({ ...full, intent: { weekday: 0, excludedDays: [0] } }))
assert.throws(() => di.validate({ ...full, intent: { period: 'am', slot: 2 } }))
const image = valid('照片压缩，保留透明背景')
assert.throws(() => di.validate({ ...image, intent: { alpha: true, format: 'jpeg' } }))
assert.throws(() => di.validate({ ...image, intent: { format: 'svg' } }))
assert.throws(() => di.validate({ ...image, intent: { kb: 8193 } }))
for (const page of [image, lodging]) {
  const old = { ...page }
  delete old.intent
  assert.equal(di.validate(old).scene, old.scene)
}
