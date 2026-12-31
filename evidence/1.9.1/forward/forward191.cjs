#!/usr/bin/env node
// 独立验收：只向生成器传递原始自然语言与语言选项，不提供正确答案或锁定参数。
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const file = name => path.join(__dirname, name)
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const cases = JSON.parse(fs.readFileSync(file('forward191.json'), 'utf8'))
const hashes = Object.fromEntries(['forward191.cjs','forward191.json'].map(k => [k, sha(file(k))]))
const [folder, dest] = process.argv.slice(2)
const groups = {I:'industry', R:'revision', C:'color', M:'mixed'}
const languages = {zh:0, en:1}
const families = {green:[75,175], blue:[198,239], orange:[8,48], pink:[305,355]}
const hex = /^#[a-f0-9]{6}$/i
const write = (name,data) => fs.writeFileSync(name,JSON.stringify(data,null,2)+'\n',{flag:'wx'})
if (cases.length !== 48 || new Set(cases.map(q=>q.id)).size !== cases.length ||
    new Set(cases.map(q=>q.brief)).size !== cases.length) throw Error('题量或唯一性异常')
for (const q of cases) {
  if (!groups[q.id[0]] || !(q.lang in languages) || !q.brief || !q.scene) throw Error(q.id)
  for (const target of Object.values(q.colors || {})) {
    if (!families[target] && !['light','dark'].includes(target) && !hex.test(target)) throw Error(q.id)
  }
}
if (folder === '--freeze') {
  write(file('forward191.sha256.json'),hashes)
  console.log(hashes)
  process.exit(0)
}
if (!folder || !dest) throw Error('node forward191.cjs <skill目录> <新结果文件.json>')
const lock = JSON.parse(fs.readFileSync(file('forward191.sha256.json'),'utf8'))
if (!Object.keys(hashes).every(k=>hashes[k] === lock[k])) throw Error('脚本或题集已改变，请核对文件内容及换行符')
const assets = path.resolve(folder,'assets')
const sources = ['design-data.js','design-page.js','design-engine.js']
const inputs = Object.fromEntries(sources.map(k=>[k,sha(path.join(assets,k))]))
const [,,engine] = sources.map(k=>require(path.join(assets,k)))

// 独立检查颜色值，不使用被测系统的色板标签。允许色相范围内的深浅差异。
function matches(value, target) {
  if (typeof value !== 'string' || !hex.test(value)) return false
  if (hex.test(target)) return value.toLowerCase() === target.toLowerCase()
  const rgb = value.slice(1).match(/../g).map(x=>parseInt(x,16)/255)
  const [r,g,b] = rgb
  const brightness = 0.2126*r + 0.7152*g + 0.0722*b
  if (target === 'light') return brightness >= 0.8
  if (target === 'dark') return brightness <= 0.35
  const hi = Math.max(...rgb), lo = Math.min(...rgb), d = hi-lo
  if (d < 0.06) return false
  const h = (360 + 60*(hi === r ? (g-b)/d : hi === g ? (b-r)/d+2 : (r-g)/d+4)) % 360
  const [start,end] = families[target]
  return h >= start && h <= end
}
function score(q, raw) {
  const errors = []
  const check = (key, actual, expected) => {
    if (actual !== expected) errors.push({key, actual:actual ?? null, expected})
  }
  check('item.id',raw.item?.id,q.scene)
  const options = Array.isArray(raw.options) ? raw.options : []
  check('count',options.length,3)
  for (const [i,o] of options.entries()) {
    const name = ['A','B','C'][i] || String(i)
    check(name+'.scene',o.scene,q.scene)
    check(name+'.lang',o.lang,languages[q.lang])
    for (const tag of q.avoid || []) {
      if (!o.avoid?.includes(tag)) errors.push({key:name+'.avoid',actual:o.avoid ?? null,expected:tag})
    }
    if (q.exact != null || q.max != null || q.min != null) {
      const min = q.exact ?? q.min ?? 0, max = q.exact ?? q.max ?? Infinity
      if (!Number.isFinite(o.ms) || o.ms < min || o.ms > max)
        errors.push({key:name+'.ms',actual:o.ms ?? null,expected:[min,max]})
      check(name+'.tokens.ms',o.tokens?.ms, String(o.ms)+'ms')
    }
    for (const [role,target] of Object.entries(q.colors || {})) {
      const actual = o.tokens?.[role]
      if (!matches(actual,target)) errors.push({key:name+'.'+role,actual:actual ?? null,expected:target})
    }
  }
  return errors
}
const rows = cases.map(q=>{
  let raw
  try {
    // 立即快照，避免后续调用改写之前的结果。异常计为该题失败，保留错误详情。
    raw = JSON.parse(JSON.stringify(engine.generate(q.brief, {lang:languages[q.lang]})))
  } catch(e) {
    return {id:q.id,brief:q.brief,passed:false,errors:[{key:'generate',message:String(e)}],raw:null}
  }
  const errors = score(q,raw)
  return {id:q.id,brief:q.brief,passed:errors.length===0,errors,raw}
})
const totals = subset=>({passed:subset.filter(r=>r.passed).length,total:subset.length})
const summary = {all:totals(rows)}
for (const [key,group] of Object.entries(groups)) summary[group] = totals(rows.filter(r=>r.id[0]===key))
for (const lang of Object.keys(languages)) summary[lang] = totals(rows.filter((r,i)=>cases[i].lang===lang))
write(path.resolve(dest),{node:process.version,hashes,inputs,summary,rows})
console.log(JSON.stringify(summary))
