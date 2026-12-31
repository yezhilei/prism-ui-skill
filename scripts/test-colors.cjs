const assert = require('node:assert/strict')
require('../skills/prism-ui/assets/design-data.js')
const di = require('../skills/prism-ui/assets/design-engine.js')
const levels = [0, 17, 64, 96, 117, 128, 192, 255]
let plans = 0,
  checks = 0
for (const r of levels)
  for (const g of levels)
    for (const b of levels) {
      const hex = '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')
      const result = di.generate('做一个演唱会选座页面，主色必须是 ' + hex + '。')
      assert.equal(result.options.length, 3, hex + ' ' + result.issue)
      for (const o of result.options) {
        assert.equal(o.tokens.primary, hex)
        const pairs = globalThis.PrismData.audit(o.tokens)
        assert(
          pairs.every((p) => p.pass),
          hex,
        )
        assert(di.css(o).includes('--primary:' + hex + ';'))
        assert.equal(di.validate(JSON.parse(JSON.stringify(o))).tokens.primary, hex)
        plans++
        checks += pairs.length
      }
    }
for (const brand of [
  '#ggg',
  '#12345',
  'rgba(0,0,0,.9)',
  'var(--color)',
  'red;display:none',
  'rgb(256,0,0)',
]) {
  assert.equal(di.generate('concert', { brand }).options.length, 0, brand)
}
for (const brief of [
  '主色 #FFF，背景 #777',
  '品牌色 #000，背景 #757575',
  '主色 #000，背景 #000',
  '主色 #fff，背景 #fff',
]) {
  const o = di.generate('演唱会选座，' + brief).options
  assert.equal(o.length, 3, brief)
  for (const c of o) di.validate(c)
}
const first = (brief) => di.generate(brief).options[0]
assert.equal(first('做一个图片压缩工具，压到200KB以内，原图5MB').intent.kb, 200)
assert.equal(first('洗牙周六，不要周五，周日上午才有位置').intent.weekday, 0)
assert.equal(first('主色必须蓝色，改成 #C2410C 的演唱会').tokens.primary, '#c2410c')
assert.equal(
  first('品牌色 #FF6B00，改为绿色。演唱会订票').tokens.primary,
  first('绿色。演唱会订票').tokens.primary,
)
assert.equal(first('客户背景说明。'.repeat(90) + '只做洗牙预约，主色 #Cafe00').tokens.primary, '#cafe00')
let obj = di.generate('洗牙用 #def').options[0]
assert.throws(() => di.validate({ ...obj, colors: { primary: 'red;}' } }))
assert.throws(() => di.validate({ ...obj, intent: { weekday: 7 } }))
assert.throws(() => di.validate({ ...obj, blocked: 'bad' }))
console.log('Validated', levels.length ** 3, 'colors /', plans, 'plans /', checks, 'pairs')
