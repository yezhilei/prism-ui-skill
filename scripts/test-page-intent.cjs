// 从原句一直验证到可重开的网页工程，避免只测规则层。
const assert = require('node:assert/strict')
require('../skills/prism-ui/assets/design-data')
require('../skills/prism-ui/assets/design-page')
const di = require('../skills/prism-ui/assets/design-engine')
const data = globalThis.PrismData
function plans(s) {
  const x = di.generate(s)
  assert.equal(x.options.length, 3, s)
  for (const o of x.options) {
    assert.deepEqual(di.validate(JSON.parse(JSON.stringify(o))).tokens, o.tokens)
    assert(data.audit(o.tokens).every((r) => r.pass))
    assert(di.bundle(o).includes(di.css(o)))
  }
  return x.options
}
for (const s of [
  'No blue. A law firm website.',
  '律师事务所网站，禁止蓝色',
  'Law firm website. Avoid blue.',
]) {
  for (const o of plans(s)) {
    assert.equal(o.scene, 'law')
    assert(![0, 5].includes(data.palettes.find((p) => p.id === o.ink).family))
    assert(!Object.values(o.tokens).includes('#037895'))
  }
  assert.equal(di.generate(s, { ink: 'P1' }).options.length, 0)
}
for (const s of [
  '活动门票页面，距离开售还有 30 秒，点击展示票根',
  'Event ticket page, sale starts in 30 seconds, show a ticket on tap',
]) {
  for (const o of plans(s)) {
    assert.equal(o.scene, 'concert')
    assert.equal(
      o.ms,
      plans(s.replace('距离开售还有 30 秒，', '').replace('sale starts in 30 seconds, ', ''))[0].ms,
    )
  }
}
for (const [s, k] of [
  ['为手机商城做收藏按钮，先用绿色，改成粉色', 3],
  ['为手机商城做收藏按钮，先用粉色，改成绿色', 1],
  ['粉色为主，绿色只用于成功提示', 3],
]) {
  for (const o of plans(s)) {
    assert.equal(data.palettes.find((p) => p.id === o.ink).family, k)
    if (s.includes('成功')) assert.equal(o.success, 1)
  }
}
for (const c of plans('不要超过 200ms 的动效，电商收藏按钮')) assert(c.ms <= 200)
for (const c of plans('移动端酒店预订，不要轮播，改用日历选日期')) {
  assert.equal(c.scene, 'stay')
  assert.equal(c.component, null)
}
for (const c of plans('禁止绿色，使用粉色的商城')) assert.notEqual(c.tokens.success, '#145632')
console.log('Full-page intent, token audit and project roundtrip PASS')
