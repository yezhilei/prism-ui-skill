// 只测试已经审核过的本地样本。阻止外部请求，保留失败项，不替模型改代码。
const {chromium}=require("playwright-core"),path=require("node:path"),{pathToFileURL}=require("node:url"),fs=require("node:fs"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,'../cn')
;(async()=>{
 const b=await chromium.launch({channel:process.env.PRISM_BROWSER||'msedge',headless:true})
 try{
 const samples=fs.readdirSync(root).filter(name=>/^sample-[a-z0-9-]+\.html$/.test(name)).sort()
 for(const required of ['sample-flash.html','sample-pro.html'])assert(samples.includes(required),'Missing '+required)
 const failures=[]
 for(const name of samples){
 const verdict={name,layouts:{},prices:[],errors:[]}
 const p=await b.newPage({reducedMotion:'reduce'})
 p.setDefaultTimeout(3500)
 p.on('pageerror',e=>verdict.errors.push(e.message))
 await p.route(/^https?:/,route=>{verdict.errors.push('external request');return route.abort()})
 await p.goto(pathToFileURL(path.join(root,name)).href)
 for(const width of [320,390,768,1280]){
 await p.setViewportSize({width,height:800})
 verdict.layouts[width]=await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)
 }
 await p.setViewportSize({width:390,height:844})
 const plus=p.getByRole('button',{name:'增加'}),minus=p.getByRole('button',{name:'减少'})
 const price=async()=>{const el=p.locator('[aria-live]').first();return await el.count()?Number((await el.innerText()).replace(/[,，¥￥\s]/g,'')):NaN}
 verdict.live=await p.locator('[aria-live]').count()>0
 if(await plus.count()===1&&await minus.count()===1){
 verdict.lower=await minus.isDisabled()
 verdict.prices.push((await price())===1280)
 await plus.focus();verdict.focus=await plus.evaluate(el=>el===document.activeElement)
 await p.keyboard.press("Space")
 verdict.keyboard=(await price())===2560
 verdict.prices.push(verdict.keyboard)
 for(let i=3;i<=5;i++){if(await plus.isEnabled())await plus.click();verdict.prices.push((await price())===i*1280)}
 verdict.upper=await plus.isDisabled()
 for(let i=4;i>=1;i--){if(await minus.isEnabled())await minus.click();verdict.prices.push((await price())===i*1280)}
 verdict.lowerAgain=await minus.isDisabled()
 }
 verdict.reduceCSS=await p.evaluate(()=>Array.from(document.styleSheets).some(s=>Array.from(s.cssRules).some(r=>r.cssText.includes('prefers-reduced-motion'))))
 verdict.length=Array.from(fs.readFileSync(path.join(root,name),'utf8').trim()).length
 console.log(JSON.stringify(verdict))
 await p.close()
 const checks={...verdict.layouts}
 for(const key of ['live','lower','focus','keyboard','upper','lowerAgain','reduceCSS'])checks[key]=verdict[key]
 checks.prices=verdict.prices.length===9&&verdict.prices.every(Boolean)
 checks.noErrors=verdict.errors.length===0
 for(const [key,ok] of Object.entries(checks))if(!ok)failures.push(name+' / '+key)
 }
 assert.deepEqual(failures,[],'CN sample regressions: '+failures.join(', '))
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
