import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const script = fileURLToPath(new URL('./install.mjs', import.meta.url))
function setup(t) {
  const root = mkdtempSync(join(tmpdir(), 'prism 测试-'))
  // 只清理本次测试在系统临时目录内创建的独立目录。
  t.after(() => {
    assert.equal(dirname(root), tmpdir().replace(/[\\/]$/, ''))
    rmSync(root, {recursive:true, force:true})
  })
  const run = (...args) => spawnSync(process.execPath, [script, ...args], {cwd: root, encoding:'utf8'})
  return {root, run}
}
for (const [tool, dir] of Object.entries({claude:'.claude',cursor:'.cursor',codex:'.agents',copilot:'.github'})) {
  test(tool + ' · install, verify, repeat, protect edits', t => {
    const {root, run} = setup(t)
    const skill = join(root, dir, 'skills', 'prism-ui')
    assert.equal(run(tool, root, '--check').status, 1)
    assert(!existsSync(join(root, dir)))
    assert.equal(run(tool, root).status, 0)
    assert.equal(run(tool, root, '--check').status, 0)
    assert.match(run(tool, root).stdout, /Verified/)
    for (const name of ['SKILL.md','assets/optic.js','references/qa.md']) {
      assert.deepEqual(readFileSync(join(skill, name)), readFileSync(join(dirname(script),'../skills/prism-ui',name)))
    }
    const file = join(skill,'SKILL.md')
    writeFileSync(file, 'local edit')
    assert.equal(run(tool, root).status, 1)
    assert.equal(run(tool, root, '--check').status, 1)
    assert.equal(readFileSync(file, 'utf8'), 'local edit')
  })
}
test('Reject invalid targets and blocked directories', t => {
  const {root, run} = setup(t)
  assert.equal(run('unknown', root).status, 1)
  assert.equal(run('codex', 'missing').status, 1)
  assert.equal(run('codex', root, '--force').status, 1)
  writeFileSync(join(root,'.agents'),'keep me')
  assert.equal(run('codex', root).status, 1)
  assert.equal(readFileSync(join(root,'.agents'),'utf8'),'keep me')
})
