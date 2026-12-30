#!/usr/bin/env node
// 只在显式指定目录和已确认的差异摘要匹配时更新。模板块外保持字节与换行。
const fs = require('node:fs'),
  path = require('node:path'),
  hash = (s) => require('node:crypto').createHash('sha256').update(s).digest('hex')
require('./design-data.js')
const DI = require('./design-engine.js')
function merge(before, block) {
  const a = '<!-- prism:start -->',
    b = '<!-- prism:end -->',
    stamp = /^<!-- prism:sha256 ([a-f0-9]{64}) -->\r?\n/
  const check = before.split(a).length - 1
  if (check > 1 || before.split(b).length - 1 !== check || before.indexOf(a) > before.indexOf(b))
    throw Error('Conflicting managed sections')
  const eol = before.includes('\r\n') ? '\r\n' : '\n'
  const chunk = block.replaceAll('\n', eol)
  const managed = '<!-- prism:sha256 ' + hash(chunk) + ' -->' + eol + chunk
  if (!check) return before + (before ? eol + eol : '') + managed + eol
  const end = before.indexOf(b) + b.length,
    start = before.indexOf(a),
    old = before.slice(start, end)
  const pos = before.lastIndexOf('<!-- prism:sha256 ', start)
  const prefix = before.slice(pos, start),
    lock = prefix.match(stamp)
  if (pos < 0 || !lock || lock[0] !== prefix || hash(old) !== lock[1])
    throw Error('Hand edits or unsigned block. Review and reconcile before proceeding.')
  return before.slice(0, pos) + managed + before.slice(end)
}
function run(args) {
  const [project, dir, flag, confirm] = args
  if (!project || !dir) throw Error('node design-project.js project.json folder [--apply digest]')
  const cfg = DI.validate(JSON.parse(fs.readFileSync(project, 'utf8')))
  const file = path.join(fs.realpathSync(dir), 'DESIGN.md')
  const stat = fs.lstatSync(file, { throwIfNoEntry: false })
  if (stat && (!stat.isFile() || stat.nlink !== 1)) throw Error('Expected a regular DESIGN.md')
  const old = stat ? fs.readFileSync(file, 'utf8') : ''
  const next = merge(old, DI.md(cfg)),
    digest = hash(file + '\0' + old + '\0' + next)
  if (next === old) {
    console.log('Unchanged')
    return
  }
  const outside = old.replace(/<!-- prism:start -->[\s\S]*?<!-- prism:end -->/, '')
  for (const [, name, value] of outside.matchAll(
    /(?:--|^\s*)(primary|brand|bg|text|surface|focus|success)\s*[:=]\s*(#[\da-f]{6})/gim,
  )) {
    const token = cfg.tokens[name.toLowerCase() === 'brand' ? 'primary' : name.toLowerCase()]
    if (token.toLowerCase() !== value.toLowerCase())
      throw Error('Existing token conflict ' + name + ' ' + value + ' vs ' + token)
  }
  if (flag !== '--apply') {
    const left = old.split('\n'),
      right = next.split('\n')
    console.log('--- ' + file + '\n+++ proposed')
    for (const l of left) if (!right.includes(l)) console.log('- ' + l)
    for (const l of right) if (!left.includes(l)) console.log('+ ' + l)
    console.log('Review the changes, then repeat with --apply ' + digest)
    return
  }
  if (confirm !== digest) throw Error('Preview is stale. Review the diff again.')
  const tmp = file + '.prism-' + process.pid
  fs.writeFileSync(tmp, next, { flag: 'wx', mode: stat?.mode ?? 0o644 })
  if ((stat && fs.readFileSync(file, 'utf8') !== old) || (!stat && fs.existsSync(file)))
    throw Error('Changed during update. Review ' + tmp)
  fs.renameSync(tmp, file)
  console.log('Updated ' + file)
}
module.exports = merge
if (require.main === module) run(process.argv.slice(2))
