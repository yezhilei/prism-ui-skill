'use strict'
const fs = require('node:fs')
const {join, resolve} = require('node:path')
const {createHash} = require('node:crypto')
const assert = require('node:assert/strict')
const file = name => join(__dirname, name)
const hash = data => createHash('sha256').update(data).digest('hex').toUpperCase()
const load = name => fs.readFileSync(file(name), 'utf8').replace(/^\uFEFF/, '')
const casesHash = hash(fs.readFileSync(file('cases.json')))
const testHash = hash(fs.readFileSync(__filename))
assert.equal(casesHash, '88DFB136D73571AC3B5ABD778F8B0D764F2576F82FC2F0C38FA175CACDCA188C')
assert.equal(load('cases.sha256').split(/\s/)[0], casesHash)
const cases = JSON.parse(load('cases.json'))
assert.equal(new Set(cases.map(c => c[2])).size, 44)
assert.equal(cases.length, 44)
const stage = process.argv[2]
assert.ok(/^(baseline|candidate|retest[1-9]\d*)$/.test(stage), '传入 baseline、candidate 或 retest1 等')
const version = stage === 'baseline' ? '1.8.1' : '1.9.0'
const source = resolve(__dirname, '../../../outputs/prism-ui-v' + version + '/skills/prism-ui/assets/composer-rules.js')
const sourceHash = hash(fs.readFileSync(source))
const plan = require(source)
assert.equal(typeof plan, 'function')
function check(key, value, p) {
  switch(key) {
    case 'name': return value.split('|').includes(p.name)
    case 'blockedC': return value.every(id => p.excluded?.components?.includes(id))
    case 'blockedP': return value.every(id => p.excluded?.palettes?.includes(id))
    case 'containsTasks': return Array.isArray(p.topTasks) && value.every(task => p.topTasks.includes(task))
    case 'notComponent': return 'component' in p && p.component !== value
    case 'notDuration': return Number.isFinite(p.duration) && p.duration !== value
    default: return p[key] === value
  }
}
const groups = {}
let checks = 0, misses = 0
const rows = cases.map(([group, lang, brief, expected], i) => {
  const row = {id: i + 1, group, lang, brief, expected}
  const fields = Object.keys(expected)
  checks += fields.length
  try {
    const p = plan(brief, lang)
    row.actual = Object.fromEntries(['name','component','palette','successPalette','duration','conflict','excluded','still','control','topTasks'].map(k => [k, p[k] === undefined ? '(missing)' : p[k]]))
    row.failed = fields.filter(k => !check(k, expected[k], p))
  } catch (err) {
    row.error = String(err)
    row.failed = fields
  }
  misses += row.failed.length
  row.ok = !row.failed.length
  groups[group] ??= {pass: 0, total: 0}
  groups[group].total++
  if (row.ok) groups[group].pass++
  return row
})
assert.equal(hash(fs.readFileSync(source)), sourceHash)
const summary = {version, stage, pass: rows.filter(r=>r.ok).length, total: rows.length, checks, misses, groups}
const result = {summary, casesHash, testHash, sourceHash, node: process.version, rows}
if (stage !== 'baseline') {
  const baseRaw = fs.readFileSync(file('baseline.json'))
  assert.equal(hash(baseRaw), load('baseline.sha256').split(/\s/)[0])
  const base = JSON.parse(baseRaw)
  assert.equal(base.testHash, testHash)
  assert.equal(base.casesHash, casesHash)
  const delta = {fixed:[], regressions:[], stillFailing:[], lostFields:[]}
  for (const [i, row] of rows.entries()) {
    const original = base.rows[i]
    if (row.ok && !original.ok) delta.fixed.push(row.id)
    if (!row.ok && original.ok) delta.regressions.push(row.id)
    if (!row.ok && !original.ok) delta.stillFailing.push(row.id)
    for (const key of row.failed) {
      if (!original.failed.includes(key)) delta.lostFields.push([row.id, key])
    }
  }
  result.delta = delta
  result.baselineHash = hash(baseRaw)
}
const payload = JSON.stringify(result, null, 2) + '\n'
fs.writeFileSync(file(stage+'.json'), payload, {flag:'wx'})
fs.writeFileSync(file(stage+'.sha256'), hash(payload)+'  '+stage+'.json\n', {flag:'wx'})
console.log(JSON.stringify({summary,delta:result.delta,hash:hash(payload),sourceHash},null,2))
for (const row of rows) if (!row.ok) console.log(row.id, row.failed.join(','), row.error || '')
