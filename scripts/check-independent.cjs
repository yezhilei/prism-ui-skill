// 原题和评分器只读，在临时目录中逐批重放。每题必须满足全部断言。
const fs = require('node:fs'),
  os = require('node:os'),
  path = require('node:path')
const { execFileSync } = require('node:child_process')
const { createHash } = require('node:crypto'),
  assert = require('node:assert/strict')
const examples = path.resolve(__dirname, '../evidence/1.9.1')
const root = path.resolve(__dirname, '../skills/prism-ui')
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'prism-briefs-'))
try {
  for (const [group, index, size] of [
    ['forward', 'forward191.sha256.json', 48],
    ['holdout', 'freeze.json', 40],
  ]) {
    const read = (f) => fs.readFileSync(path.join(examples, group, f))
    const manifest = read(index)
    for (const [name, sha] of Object.entries(JSON.parse(manifest))) {
      assert.match(name, /^[a-z0-9]+\.(cjs|json)$/)
      const data = read(name)
      assert.equal(createHash('sha256').update(data).digest('hex'), sha, name)
      fs.writeFileSync(path.join(dir, name), data)
    }
    fs.writeFileSync(path.join(dir, index), manifest)
    const args =
      group === 'forward'
        ? ['forward191.cjs', root, 'forward.json']
        : ['run.cjs', path.join(root, 'assets'), 'holdout']
    execFileSync(process.execPath, args, { cwd: dir, stdio: 'inherit' })
    const { all } = JSON.parse(fs.readFileSync(path.join(dir, group + '.json'))).summary
    assert.equal(all.total, size)
    assert.equal(all.pass ?? all.passed, size)
  }
} finally {
  fs.rmSync(dir, { recursive: true, force: true })
}
