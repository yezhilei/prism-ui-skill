// 可见性、重复拖动和异步取消。使用本地页面，可选 Edge 或 Chrome。
const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url'),path=require('node:path')
;(async()=>{
 const browser=await chromium.launch({channel:process.env.PRISM_BROWSER||'msedge'})
 try{
 const p=await browser.newPage({viewport:{width:768,height:750}})
 p.setDefaultTimeout(4000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const open=id=>p.goto(pathToFileURL(path.resolve(__dirname,'../skills/prism-ui/assets/premium.html')).href+'?demo='+id)
 const root=p.locator('#premium')
 const update=fn=>root.evaluate(fn)
 await open(45)
 await update(el=>el.prismUpdate({value:Array.from({length:22},(_,i)=>({id:String(i),title:'Step '+i,lane:0}))}))
 const r=await root.locator('.ticket button').first().boundingBox()
 const board=await root.locator('.board').boundingBox()
 await p.mouse.move(r.x+20,r.y+19);await p.mouse.down()
 await p.mouse.move(r.x+20,board.y+board.height-16)
 await p.waitForFunction(()=>document.querySelector('#premium').shadowRoot.querySelector('.board').scrollTop>32)
 await p.keyboard.press('Escape');await p.mouse.up()
 assert.equal(await root.locator('.ticket').first().getAttribute('data-id'),'0')
 await update(el=>el.prismUpdate({value:[{id:'s',title:'Only',lane:0}],commit:(rows,signal)=>new Promise(resolve=>{
  signal.addEventListener('abort',()=>window.cancelled=true);window.resolve=resolve
 })}))
 await root.locator('.ticket button').press('ArrowRight')
 await p.evaluate(()=>{setPrismLanguage('zh');window.resolve()})
 assert(await p.evaluate(()=>window.cancelled))
 console.log('board scroll / Esc / unmount abort OK')
 await open(46)
 await update(el=>{el.prismSet({loop:'on'});document.body.style.paddingTop='1500px'})
 await p.waitForFunction(()=>document.querySelector('#premium').shadowRoot.querySelector('.field').getAnimations()[0]?.playState==='paused')
 await p.evaluate(()=>document.body.style.paddingTop='0')
 await p.waitForFunction(()=>document.querySelector('#premium').shadowRoot.querySelector('.field').getAnimations()[0]?.playState==='running')
 console.log('ambient offscreen pause / resume OK')
 await open(47)
 const point=root.locator('.handle').last()
 for(const width of [320,768,1280]){
  await p.setViewportSize({width,height:760})
  const get=()=>root.locator('.plot').boundingBox()
  const rect=await get(),pos=await point.boundingBox()
  await p.mouse.move(pos.x+22,pos.y+22);await p.mouse.down()
  await p.mouse.move(rect.x+rect.width*.65,rect.y+rect.height*.4,{steps:5})
  await p.mouse.up()
  assert(Math.abs(+await root.locator('#x2').inputValue()-.6974)<.02)
  assert(Math.abs(+await root.locator('#y2').inputValue()-.75)<.02)
 }
 console.log('point 2 reflow / mouse OK')
 await open(44)
 const timing=await update(async el=>{
  await new Promise(r=>requestAnimationFrame(r))
  const before=performance.now()
  for(let i=0;i<1000;i++)el.prismUpdate({value:i})
  const sync=performance.now()-before
  await new Promise(r=>requestAnimationFrame(r))
  return {burst1000ms:+sync.toFixed(2),nextFrameMs:+(performance.now()-before).toFixed(2),final:el.shadowRoot.querySelector('.sr').textContent}
 })
 assert.match(timing.final,/999\.00/);console.log(timing)
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
