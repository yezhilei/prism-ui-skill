'use strict'
// 用法：node work/holdout191/run.cjs <assets目录> <本次报告名，不含扩展名>
// 先核验冻结的散列值。运行时只调用公开的生成入口，不给场景、颜色或时长提示参数。
const fs = require('node:fs')
const path = require('node:path')
const hash = file => require('node:crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const local = name => path.join(__dirname, name)
const frozen = JSON.parse(fs.readFileSync(local('freeze.json'), 'utf8'))
for (const name of ['cases.json', 'run.cjs']) {
  if (hash(local(name)) !== frozen[name]) throw new Error('冻结文件已变化：' + name)
}
const cases = JSON.parse(fs.readFileSync(local('cases.json'), 'utf8'))
const [dir, label] = process.argv.slice(2)
if (!dir || !label || !/^[a-zA-Z0-9_-]+$/.test(label)) throw new Error('请提供资源目录和不含路径的报告名')
const assets = path.resolve(dir)
const data = path.join(assets, 'design-data.js')
const engine = path.join(assets, 'design-engine.js')
require(data)
const {generate} = require(engine)
if (typeof generate !== 'function') throw new Error('未找到生成入口')

// 实色分组沿用旧版生成器的色相边界。既要检查主色和成功色，也要检查禁色是否出现在其他角色。
const roles = 'bg surface text muted focus hover active line on danger primary success warning'.split(' ')
function family(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return -2
  const [r,g,b] = hex.match(/[\da-f]{2}/gi).map(pair => parseInt(pair,16))
  const high = Math.max(r,g,b), spread = high - Math.min(r,g,b)
  if (spread < 13) return 4
  const h = (360 + 60 * (high === r ? (g-b)/spread : high === g ? 2+(b-r)/spread : 4+(r-g)/spread)) % 360
  if (h >= 183 && h < 255) return 5
  if (h >= 255 && h < 303) return 0
  if (h >= 303 && h < 350) return 3
  if (h >= 12 && h < 55) return 2
  if (h >= 65 && h < 183) return 1
  return -1
}
function assess([id,lang,brief,scene,want={}]) {
  const errors = []
  const check = (ok,msg) => { if (!ok) errors.push(msg) }
  try {
    const {item, options, issue} = generate(brief,{lang})
    check(item?.id === scene, '场景')
    check(Array.isArray(options), '方案集合')
    if (want.block) {
      check(options.length === 0 && typeof issue === 'string' && !!issue.trim(), '冲突未拦截或未提示')
    } else {
      check(!issue && options.length === 3 && new Set(options.map(c=>c.variant)).size === 3, '缺少三个无阻塞的不同方案')
      for (const [i,c] of options.entries()) {
        const test = (ok,msg) => check(ok, (i+1) + '/' + msg)
        const t = c.tokens
        test(c.scene === scene && c.lang === lang, '场景或语言')
        test(Number.isInteger(c.ms) && c.ms >= 0 && c.ms <= 4000 && t.ms === c.ms+'ms', '时长格式')
        test(roles.every(k => family(t[k]) !== -2), '色值格式')
        for (const k of ['primary','success']) if (want[k] != null) test(family(t[k]) === want[k], k)
        if (want.bg) test(t.bg.toLowerCase() === want.bg, '背景')
        if (want.ban) for (const k of roles) test(!want.ban.includes(family(t[k])), '禁色出现在' + k)
        if (want.exact != null) test(c.ms === want.exact, '指定时长')
        // 有上下限的题同时检查默认效果和允许调节的范围，避免恰好猜中一个值。
        if (want.max != null) test(c.ms <= want.max && c.bounds.max <= want.max && c.bounds.max >= c.ms, '时长上限')
        if (want.min != null) test(c.ms >= want.min && c.bounds.min >= want.min && c.bounds.min <= c.ms, '时长下限')
      }
    }
    return {id,lang,scene,actual:item?.id,issue,errors,options:options.map(c => ({
      scene:c.scene,lang:c.lang,variant:c.variant,ms:c.ms,bounds:c.bounds,tokens:c.tokens
    }))}
  } catch (err) {
    return {id,lang,scene,errors:[...errors,'异常：'+err.message]}
  }
}
const results = cases.map(assess)
function count(rows) {
  return {pass:rows.filter(r=>!r.errors.length).length, scene:rows.filter(r=>r.actual===r.scene).length, total:rows.length}
}
const summary = {all:count(results)}
for (const [k,i] of [['zh',0],['en',1]]) summary[k] = count(results.filter(r=>r.lang===i))
for (const k of 'ABCD') summary[k] = count(results.filter(r=>r.id.startsWith(k)))
const output = {frozen,assets,node:process.version,dataHash:hash(data),engineHash:hash(engine),summary,results}
fs.writeFileSync(local(label+'.json'),JSON.stringify(output,null,2)+'\n',{flag:'wx'})
console.log(JSON.stringify(summary))
if (summary.all.pass !== results.length) process.exitCode = 1
