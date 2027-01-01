'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')
const [assets, output] = process.argv.slice(2)
if (!assets || !output || !path.isAbsolute(assets) || !path.isAbsolute(output)) {
  throw Error('node run.cjs <assets绝对路径> <输出json绝对路径>')
}
const frozen = require('./freeze.json')
for (const name of ['cases.json', 'run.cjs']) {
  const bytes = fs.readFileSync(path.join(__dirname, name))
  if (createHash('sha256').update(bytes).digest('hex') !== frozen[name]) {
    throw Error(name + ' 与冻结时不一致')
  }
}
const cases = require('./cases.json')
require(path.join(assets, 'design-data.js'))
require(path.join(assets, 'design-page.js'))
const { generate } = require(path.join(assets, 'design-engine.js'))

function score(test) {
  const { id, brief, lang } = test
  const errors = []
  let actual = null
  try {
    const result = generate(brief, { lang })
    const options = Array.isArray(result?.options) ? result.options : null
    const issue = typeof result?.issue === 'string' && result.issue.trim().length > 0
    actual = {
      item: result?.item?.id ?? null,
      issue,
      options: options?.map(o => ({
        scene: o?.scene ?? null,
        lang: o?.lang ?? null,
        adults: o?.intent?.adults ?? null,
        nights: o?.intent?.nights ?? null
      })) ?? null
    }
    if (!options) errors.push('options 不是数组')
    if (test.reject) {
      if (options?.length) errors.push('仍生成了方案')
      if (!issue) errors.push('缺少 issue 提示')
    } else {
      if (actual.item !== test.scene) errors.push('item.id 应为 ' + test.scene)
      if (options?.length !== 3) errors.push('应有三个方案')
      for (const [i, option] of (actual.options ?? []).entries()) {
        const keys = test.scene === 'stay' ? ['scene', 'lang', 'adults', 'nights'] : ['scene', 'lang']
        for (const key of keys) {
          if (option?.[key] !== test[key]) errors.push('options[' + i + '].' + (['adults', 'nights'].includes(key) ? 'intent.' : '') + key + ' 应为 ' + test[key])
        }
      }
    }
  } catch (error) {
    errors.push('生成或读取结果时发生异常 ' + error?.name)
  }
  return { id, brief, passed: errors.length === 0, errors, actual }
}
const rows = cases.map(score)
const summary = { passed: rows.filter(row => row.passed).length, total: rows.length }
fs.writeFileSync(output, JSON.stringify({ summary, rows }, null, 2) + '\n')
console.log(JSON.stringify(summary))
