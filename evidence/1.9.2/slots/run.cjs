'use strict'

const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')
const [assets, output] = process.argv.slice(2)
if (!assets || !output || !path.isAbsolute(assets) || !path.isAbsolute(output)) {
  throw Error('用法：node run.cjs <assets绝对路径> <输出json绝对路径>')
}
const freeze = require('./freeze.json')
for (const file of ['cases.json', 'run.cjs']) {
  const digest = createHash('sha256').update(fs.readFileSync(path.join(__dirname, file))).digest('hex')
  if (digest !== freeze[file]) throw Error('冻结后文件有变动：' + file)
}
const cases = require('./cases.json')
const unique = key => new Set(cases.map(row => row[key])).size
if (cases.length !== 105 || unique('id') !== 105 || unique('brief') !== 105 ||
    cases.filter(row => row.lang === 1).length < 45) throw Error('题库自检失败')

require(path.join(assets, 'design-data.js'))
require(path.join(assets, 'design-page.js'))
const { generate } = require(path.join(assets, 'design-engine.js'))
if (typeof generate !== 'function') throw Error('未找到 generate 接口')

// 只保留公开结果中参与评分的字段。异常不记录堆栈和本机文件名。
function assess({ id, brief, lang, expected }) {
  const errors = []
  let actual = null
  try {
    const result = generate(brief, { lang })
    const validArray = Array.isArray(result?.options)
    const issue = typeof result?.issue === 'string' && result.issue.trim().length > 0
    const options = Array.from(validArray ? result.options : [], option => {
      if (!option || typeof option !== 'object') return null
      const intent = option.intent
      return {
        weekday: intent?.weekday ?? null,
        slot: intent?.slot ?? null,
        period: intent?.period ?? null
      }
    })
    actual = {
      item: result?.item?.id ?? null,
      type: result?.item?.type ?? null,
      issue,
      options
    }
    if (!validArray) errors.push('options 不是数组')
    if (expected.reject) {
      if (options.length !== 0) errors.push('冲突或无解时仍给出了方案')
      if (!issue) errors.push('没有说明冲突或无解')
    } else {
      if (actual.item !== expected.item || actual.type !== 'slot') errors.push('预约场景应为 ' + expected.item)
      if (options.length !== 3) errors.push('应生成三个方案')
      options.forEach((intent, i) => {
        const name = '方案' + (i + 1) + ' '
        if (!intent) return errors.push(name + '数据无效')
        if (intent.weekday !== expected.weekday) errors.push(name + 'weekday 应为 ' + expected.weekday)
        // 与控件的初始状态一致，缺省 slot 对应 11:00。周日和满号均为 0，不能按假值处理。
        if ((intent.slot ?? 1) !== expected.slot) errors.push(name + 'slot 应为 ' + expected.slot)
        if (expected.period) {
          if (intent.period !== expected.period) errors.push(name + 'period 应为 ' + expected.period)
        } else if (intent.period && intent.period !== (expected.slot === 2 ? 'pm' : 'am')) {
          errors.push(name + '可用时段与预选时间冲突')
        }
      })
    }
  } catch (error) {
    errors.push('生成或读取结果时抛出异常：' + (error?.name || 'Error'))
  }
  return { id, brief, passed: !errors.length, errors, actual }
}

const rows = cases.map(assess)
const summary = { passed: rows.filter(row => row.passed).length, total: rows.length }
fs.writeFileSync(output, JSON.stringify({ summary, rows }, null, 2) + '\n')
console.log(JSON.stringify(summary))
