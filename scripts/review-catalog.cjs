// 保留相似项目供人工筛选。最近邻只是线索，不能作为审美分数。
const fs = require('node:fs')
const assert = require('node:assert/strict')
require('../skills/prism-ui/assets/design-data')
const d=globalThis.PrismData
const reports={}
for(const k of ['scenes','styles','palettes','fonts']){
  const items=d[k]
  for(const x of items){
    for(const prop of ['aliases','example','reason','name']) assert(x[prop]?.length, x.id+' '+prop)
    const terms=[x.id,...x.aliases,...x.name]
    for(const label of x.name) assert(items.filter(y=>[...y.name,...y.aliases].includes(label)).includes(x))
    assert(terms.every(t=>typeof t==='string' && t.trim()))
    if(k==='scenes') for(const prop of ['priority','domain','empty','recovery','fields','action','mobile','avoid','audience'])assert(x[prop]?.[0]&&x[prop][1])
  }
  const list=[]
  const keys={
    styles:['grid','image','control','hierarchy','accent','gap','scale','weight'],
    fonts:['title','body','num','sizes','weights','leading'],
    scenes:['type','domain','audience','action','fields','priority','recovery'],
    palettes:['bg','primary','focus','success','warning','danger','text']
  }[k]
  const rgb=x=>x.match(/\w\w/g).map(p=>parseInt(p,16))
  for(let i=0;i<items.length;i++)for(let j=0;j<i;j++){
    const a=items[i],b=items[j]
    const delta=keys.filter(key=>JSON.stringify(a[key])!==JSON.stringify(b[key]))
    const distance=k==='palettes'?Math.hypot(...['primary','bg'].flatMap(key=>rgb(a[key]).map((v,l)=>v-rgb(b[key])[l]))):delta.length
    list.push({a:[a.id,...a.name],b:[b.id,...b.name],distance,differences:Object.fromEntries(delta.map(t=>[t,[a[t],b[t]]]))})
  }
  list.sort((a,b)=>a.distance-b.distance)
  reports[k]={method:k==='palettes'?'Euclidean RGB distance, background and primary':'number of different fields',fields:keys,nearest:list.slice(0,10)}
}
const dir=process.env.PRISM_OUTPUT||'evidence'
fs.mkdirSync(dir,{recursive:true})
fs.writeFileSync(dir+'/review-pairs.json', JSON.stringify(reports,null,2))
console.log('Nearest pairs by table',Object.keys(reports).map(k=>[k,reports[k].nearest[0].distance]))
