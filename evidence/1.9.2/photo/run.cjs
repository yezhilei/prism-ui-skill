'use strict'

const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const [assets, output] = process.argv.slice(2)
if (!assets || !output || !path.isAbsolute(assets) || !path.isAbsolute(output)) {
  throw new Error('node run.cjs <assets绝对路径> <输出json绝对路径>')
}

// 每次评测前核对题库和评分脚本，避免无意中更改标准。
const hashes = require('./freeze.json')
for (const name of ['cases.json', 'run.cjs']) {
  const bytes = fs.readFileSync(path.join(__dirname, name))
  if (crypto.createHash('sha256').update(bytes).digest('hex') !== hashes[name]) {
    throw new Error(name + ' 校验失败')
  }
}
const cases = require('./cases.json')
require(path.join(assets, 'design-data.js'))
require(path.join(assets, 'design-page.js'))
const { generate } = require(path.join(assets, 'design-engine.js'))

function checkOption(option, expect, index, errors) {
  const fail = (msg) => errors.push('ABC'[index] + ' ' + msg)
  if (option?.scene !== 'image') fail('场景应为 image')
  const { kb, format, alpha } = option?.intent ?? {}
  // 没有指定大小时只约束合法范围，不假设产品预设值。
  if (!Number.isInteger(kb) || kb < 1 || kb > 8192) fail('缺少合法的整数 KB 上限')
  else if (expect.kb !== null && kb !== expect.kb) fail('目标应为 ' + expect.kb + ' KB')
  const formats = [expect.format].flat()
  if (!formats.includes(format)) fail('目标格式应为 ' + formats.join(' 或 '))
  if (expect.alpha === true && alpha !== true) fail('应保留透明度')
  if (expect.alpha === false && alpha !== undefined && alpha !== false) fail('不应保留透明度')
  if (alpha === true && format === 'jpeg') fail('JPEG 无法保留透明度')
}

function evaluate({ id, brief, lang, expect }) {
  const errors = []
  let actual
  try {
    const result = generate(brief, { lang })
    const options = Array.isArray(result?.options) ? result.options : null
    const issue = typeof result?.issue === 'string' ? result.issue.trim() : ''
    actual = {
      scene: result?.item?.id ?? null,
      issue,
      options: options?.map((option) => ({
        scene: option?.scene ?? null,
        intent: option?.intent ?? null
      })) ?? null
    }
    if (!options) errors.push('缺少 options 数组')
    if (expect.reject) {
      if (options?.length) errors.push('应拒绝生成方案')
      if (!issue) errors.push('应给出 issue')
    } else {
      if (actual.scene !== 'image') errors.push('整体场景应为 image')
      if (options?.length !== 3) errors.push('需要恰好三个方案')
      for (let i = 0; i < 3; i++) checkOption(options?.[i], expect, i, errors)
    }
  } catch (err) {
    // 异常单独记为失败，不能当作有效拒绝，也不输出本机堆栈。
    actual = { exception: err?.name ?? 'Error' }
    errors.push('调用或检查结构化结果时抛出异常')
  }
  return { id, brief, passed: errors.length === 0, errors, actual }
}

const rows = cases.map(evaluate)
const summary = { passed: rows.filter((row) => row.passed).length, total: rows.length }
fs.writeFileSync(output, JSON.stringify({ summary, rows }, null, 2) + '\n')
console.log(JSON.stringify(summary))
