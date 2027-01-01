// 重放冻结题。自动测试只写临时目录，保留首次评测结果。
const fs = require('node:fs'),
  os = require('node:os'),
  path = require('node:path')
const assert = require('node:assert/strict'),
  { execFileSync } = require('node:child_process')
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'prism-192-'))
const folder = path.resolve(__dirname, '../evidence/1.9.2')
const assets = path.resolve(__dirname, '../skills/prism-ui/assets')
require(assets + '/design-data')
require(assets + '/design-page')
const di = require(assets + '/design-engine')
const seen = new Set()
let plans = 0
try {
  for (const name of ['slots', 'photo', 'travel']) {
    const target = path.join(dir, name + '.json'),
      suite = path.join(folder, name)
    execFileSync(process.execPath, [path.join(suite, 'run.cjs'), assets, target], { stdio: 'inherit' })
    const { summary, rows } = JSON.parse(fs.readFileSync(target))
    assert.equal(summary.total, 105)
    assert.equal(summary.passed, 105, JSON.stringify(rows.filter((r) => !r.passed)))
    const cases = JSON.parse(fs.readFileSync(path.join(suite, 'cases.json')))
    for (const { id, brief, lang } of cases) {
      const key = brief
        .normalize('NFKC')
        .toLowerCase()
        .replace(/[\p{P}\s]+/gu, '')
      assert(!seen.has(key), id)
      seen.add(key)
      for (const option of di.generate(brief, { lang }).options) {
        const copy = di.validate(JSON.parse(JSON.stringify(option)))
        assert.deepEqual(copy.intent, option.intent, id)
        assert.equal(copy.scene, option.scene)
        if (copy.intent) assert(di.md(copy).includes(JSON.stringify(copy.intent)))
        const page = di.bundle(copy)
        const payload = JSON.parse(
          page.slice(page.lastIndexOf(')({"c":') + 2, page.lastIndexOf(')</script>')),
        )
        assert.deepEqual(payload.c, JSON.parse(JSON.stringify(copy)))
        assert.equal(payload.item.id, option.scene)
        plans++
      }
    }
  }
  assert.equal(seen.size, 315)
  console.log('Distinct briefs:', seen.size, 'project roundtrips:', plans)
} finally {
  fs.rmSync(dir, { recursive: true, force: true })
}
