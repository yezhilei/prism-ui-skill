const fs = require('fs'),
  path = require('path'),
  assert = require('assert/strict'),
  vm = require('vm')
require('../skills/prism-ui/assets/design-data')
require('../skills/prism-ui/assets/design-page')
const DI = require('../skills/prism-ui/assets/design-engine')
const D = PrismData,
  items = [],
  issues = [],
  dir = process.env.PRISM_OUTPUT || 'evidence'
fs.mkdirSync(dir, { recursive: true })
for (const [key, size, fields] of [
  ['scenes', 100, 'name action fields items mobile avoid recovery audience example reason styles'],
  [
    'styles',
    60,
    'name example grid control use exclude image hierarchy reason colors motion scale weight radius',
  ],
  [
    'palettes',
    100,
    'name bg surface text line primary on muted focus warning success danger mode use exclude example reason',
  ],
  ['fonts', 50, 'name title body num weights sizes leading source example use exclude'],
]) {
  const arr = D[key]
  assert.equal(arr.length, size)
  for (const x of arr)
    for (const f of fields.split(' ')) assert(x[f] != null && x[f] !== '', x.id + ' ' + f)
  for (const f of ['id', 0, 1])
    assert.equal(new Set(arr.map((x) => (f === 'id' ? x.id : x.name[f]))).size, size, key + ' ' + f)
  if (key === 'fonts')
    assert.equal(new Set(arr.map((x) => [x.title, x.body, x.num].join('|'))).size, size)
  if (key === 'styles')
    assert.equal(new Set(arr.map((x) => [x.grid, x.accent, x.hierarchy].join('|'))).size, size)
  if (key === 'palettes') assert.equal(new Set(arr.map((x) => [x.primary, x.bg].join('|'))).size, size)
}
const audits = D.palettes.map((p) => ({ id: p.id, checks: D.audit(p) }))
assert(!audits.some((g) => g.checks.some((x) => !x.pass)))
const vectors = (p) =>
  [p.primary, p.bg].flatMap((h) => [1, 3, 5].map((n) => parseInt(h.slice(n, n + 2), 16)))
for (let i = 0; i < 100; i++)
  for (let j = 0; j < i; j++) {
    const a = D.palettes[i],
      b = D.palettes[j],
      va = vectors(a),
      vb = vectors(b)
    const distance = Math.hypot(...va.map((n, k) => n - vb[k]))
    if (distance < 26)
      issues.push({
        a: a.name,
        b: b.name,
        colors: [a.primary, a.bg, b.primary, b.bg],
        distance,
        note: 'Inspect differences in accent and surface under the intended lighting.',
      })
  }
for (const s of D.scenes) {
  for (const id of s.styles) assert(D.styles[id])
  for (let lang = 0; lang < 2; lang++) {
    const x = DI.generate(s.name[lang], { lang })
    assert.equal(x.item.id, s.id)
    assert.equal(x.options.length, 3)
    assert.equal(new Set(x.options.map((o) => o.variant)).size, 3)
    for (const c of x.options) {
      const loaded = DI.validate(JSON.parse(JSON.stringify(c)))
      assert.deepEqual(loaded.tokens, c.tokens)
      assert(!D.audit(c.tokens).some((v) => !v.pass))
      assert(DI.md(c).includes(DI.css(c)))
      const html = DI.bundle(c)
      assert(html.includes(DI.css(c)))
      new vm.Script(html.split('<script>').pop().split('</script>')[0])
    }
    items.push({
      id: s.id,
      lang,
      hit: x.hits,
      styles: x.options.map((c) => c.style),
      schemes: x.options.length,
      blocked: x.p.excluded,
      valid: true,
    })
  }
}
const write = (f, x) => fs.writeFileSync(path.join(dir, f), JSON.stringify(x, null, 2))
write('contrast.json', audits)
write('catalog.json', items)
write('review-near.json', issues)
console.log(
  'Catalog PASS',
  items.length,
  'bilingual runs,',
  items.length * 3,
  'plans,',
  audits.flatMap((a) => a.checks).length,
  'contrast pairs. RGB distance <26:',
  issues.length,
)
for (const l of [0, 1]) {
  let x = DI.generate(DI.sample[l], { lang: l })
  for (const c of x.options) {
    assert(c.ms <= 200 && c.tokens.bg === '#f8f5ed' && c.ink === 'P0')
    assert(c.avoid.includes('3D') && c.avoid.includes('swipe') && c.avoid.includes('autoplay'))
  }
}
assert.equal(DI.generate('no blue', { ink: 'P5' }).options.length, 0)
assert.equal(DI.generate('必须使用纯黑背景，禁止任何黑色背景').options.length, 0)
assert.equal(DI.generate('???').item.id, 'general')
assert.equal(DI.generate('单列', { layout: 'split' }).options.length, 0)
const c = DI.generate('手机电商，先用绿色，改成粉色，成功提示用绿色').options[0]
assert.equal(D.palettes.find((p) => p.id === c.ink).family, 3)
assert.equal(c.success, 1)
assert.throws(() => DI.validate({ ...c, tokens: { ...c.tokens, text: '</style>' } }))
console.log('Constraints PASS')

for (let n = 20; n < 30; n++) {
  const project = DI.generate('民宿', { font: 'F' + n }).options[0]
  assert.equal(project.tokens.number, '"Consolas",monospace')
  const old = { ...project, tokens: { ...project.tokens, number: '"Arial",monospace' } }
  assert.deepEqual(DI.validate(old).tokens, project.tokens)
  assert.throws(() => DI.validate({ ...old, tokens: { ...old.tokens, number: 'injected' } }))
}
