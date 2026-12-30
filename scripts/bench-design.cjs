const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict'),
  { performance } = require('node:perf_hooks')
const root = path.resolve(__dirname, '..')
const report = []
for (const version of ['1.8.1', '1.9.0']) {
  const dir = version === '1.8.1' ? path.join(root, '../prism-ui-v1.8.1') : root
  const assets = path.join(dir, 'skills/prism-ui/assets')
  const brief = require(assets + '/composer-rules.js')
  const rows = JSON.parse(fs.readFileSync(root + '/evidence/intent-before.json')).rows
  const files = [
    'composer.html',
    'composer.css',
    'composer.js',
    'composer-player.js',
    'composer-rules.js',
  ]
  const bytes = (names) => names.reduce((a, f) => a + fs.statSync(path.join(assets, f)).size, 0)
  const times = (op) => {
    const list = []
    for (let i = 0; i < 5; i++)
      for (let r of rows) {
        let now = performance.now()
        op(r.brief)
        if (i > 0) list.push(performance.now() - now)
      }
    list.sort((a, b) => a - b)
    return {
      n: list.length,
      p50_ms: list[Math.floor(list.length * 0.5)],
      p95_ms: list[Math.floor(list.length * 0.95)],
    }
  }
  const item = {
    version,
    composerBytes: bytes(files),
    skillZip: fs.statSync(dir + '/downloads/prism-ui-v' + version + '.zip').size,
    brief: times(brief),
  }
  if (version === '1.9.0') {
    require(assets + '/design-data')
    const DI = require(assets + '/design-engine')
    item.newDesignBytes = bytes([
      'design.html',
      'design.css',
      'design.js',
      'composer-rules.js',
      'design-data.js',
      'design-page.js',
      'design-engine.js',
    ])
    item.cabinBytes = item.newDesignBytes + bytes(['art-stay.js'])
    item.generate = times((b) => DI.generate(b))
  }
  report.push(item)
}
console.log(report)
fs.writeFileSync(
  'evidence/performance.json',
  JSON.stringify(
    {
      node: process.version,
      platform: process.platform,
      cpu: require('node:os').cpus()[0].model,
      method:
        'Uncompressed resources, no cache, file byte counts, not network timings. 400 prompts; 1 warmup + 4 passes, single Node process.',
      report,
    },
    null,
    2,
  ),
)
