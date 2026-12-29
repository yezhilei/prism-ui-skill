// 使用移动视口模拟滑动后快速单击导航，不重试点击。
const {chromium}=require('playwright-core'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:process.env.PRISM_BROWSER||'msedge',headless:true});
 try{
 const base=process.argv[2]||pathToFileURL(path.resolve(__dirname,'..')+path.sep).href;
const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,locale:'zh-CN',reducedMotion:'no-preference'});
 p.setDefaultTimeout(15000);
 const session=await p.context().newCDPSession(p);
 async function swipe(start,end){
  const r=await p.locator('#art').boundingBox();
  const send=(type,f)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:f==null?[]:[{x:r.x+(start[0]*(1-f)+end[0]*f)*r.width,y:r.y+(start[1]*(1-f)+end[1]*f)*r.height}]});
  await send('touchStart',0);for(let i=1;i<=10;i++)await send('touchMove',i/10);await send('touchEnd',null);await p.waitForTimeout(550)
 }
 await p.goto(base+'skills/prism-ui/assets/tactile.html?demo=37&lang=zh',{waitUntil:'domcontentloaded',timeout:65000});
 for(const n of [37,38,39,40,42,38,39,40,42,41]){
  if(n!==37){await p.locator('nav a').nth(n-37).tap();await p.waitForURL(url=>url.searchParams.get('demo')===String(n),{timeout:5000})}
  await p.locator('.controls button').first().waitFor();
  assert.equal(await p.locator('html').getAttribute('lang'),'zh-CN');
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),390);
  const val=()=>p.locator('output').innerText();
  if(n===37||n===40){
   const pix=()=>p.locator('#art canvas').evaluate(c=>c.toDataURL());
   const first=await pix();await swipe([.1,.4],[.8,.5]);assert.notEqual(await pix(),first)
  }
  if(n===38){await swipe([.18,.35],[.78,.38]);assert.notEqual(await val(),'0%')}
  if(n===39){await swipe([.46,.45],[.28,.78]);assert.notEqual(await val(),'00 / 60 s')}
  if(n===42){await swipe([.92,.48],[.12,.48]);assert.equal(await val(),'2 / 4')}
  if(n===41){await p.locator('.controls button').first().tap();await p.getByText('再来一次').waitFor({timeout:20500});assert.equal(await val(),'00:00')}
  console.log('Touch PASS',n)
 }
 await p.close()
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)})

