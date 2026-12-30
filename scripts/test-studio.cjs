const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs'),root=path.resolve(__dirname,'..');
const server=require('node:http').createServer((req,res)=>{
 const name=req.url.split('?')[0];
 const file=path.resolve(root,'.'+(name==='/'?'/index.html':name));
 if(!file.startsWith(root+path.sep)||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()){res.writeHead(404);res.end();return}
 const type={js:'text/javascript',html:'text/html',css:'text/css',svg:'image/svg+xml'}[path.extname(file).slice(1)];
 res.setHeader('Content-Type',type||'application/octet-stream');
 fs.createReadStream(file).pipe(res)
});
(async()=>{
 const browser=await chromium.launch({channel:process.env.PRISM_BROWSER||'msedge',headless:true});
 try{
 if(!process.argv[2])await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base=process.argv[2]||'http://127.0.0.1:'+server.address().port+'/';
 for(const width of [390,1280,320]){
  const p=await browser.newPage({viewport:{width,height:890},hasTouch:true,isMobile:width<600,locale:'zh-CN',reducedMotion:'reduce',permissions:['clipboard-read','clipboard-write']});
  const errors=[];p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
  p.setDefaultTimeout(13000);
  await p.goto(base,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForTimeout(400);
  assert.match(await p.locator('#studioLink').getAttribute('href'),/composer\.html\?lang=zh/)
  assert.match(await p.locator('#briefLink').getAttribute('href'),/brief=1/)
  assert.equal(await p.evaluate(()=>!!window.PrismRecipes),false);
  await p.goto(base+'#demo-37');
  await p.waitForSelector('#screen iframe[data-ready]');
  await p.locator('#prism-code #reset').waitFor();
  const search=p.locator('#search');
  const matches=()=>p.locator('#list [data-id]').evaluateAll(els=>els.map(b=>+b.dataset.id));
  for(const [q,n] of [['磁吸按钮',25],['小球',22],['镜头',32],['3D',29],['我要一个很有质感的登录按钮',17],['22',22],['a login button',17],['翻书',42]]){
   await search.fill(q);const ids=await matches();assert(ids.includes(n),q+' '+ids);
   if(q.includes('登录')||q.includes('login'))assert.equal(ids[0],n);
   if(q==='22')assert.deepEqual(ids,[22])
  }
  await search.fill('25');
  const frame=p.frameLocator('#screen iframe[data-ready]');
  await frame.locator('#mag').waitFor();
  await p.locator('[data-color="#84c4ff"]').tap();
  await p.locator('[data-knob="radius"]').fill('18');
  await p.locator('[data-knob="strength"]').fill('150');
  assert.equal(await frame.locator('#mag span').evaluate(e=>getComputedStyle(e).borderRadius),'18px');
  assert.equal(await frame.locator('#mag').evaluate(e=>e.prismMotion.strength),150);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
  if(process.env.PRISM_SHOTS)await p.locator('#viewer').screenshot({path:path.join(process.env.PRISM_SHOTS,'panel'+width+'.png')});
  for(const key of ['react','vue','js']){
   await p.locator('#inline [data-format='+key+']').tap();
   await p.locator('#inline .copy').tap();
   await p.waitForFunction(()=>document.getElementById('prism-code').shadowRoot.querySelector('#floating').textContent.includes('Prism25'));
   const text=await p.evaluate(()=>navigator.clipboard.readText());
   assert(text.includes('"strength":150')&&text.includes('"radius":18')&&text.includes('#84c4ff'));
   await p.locator('#preview').tap();
   assert.equal(await p.locator('#prism-code textarea').inputValue(),text.replaceAll('\r',''));
   assert.equal(await p.locator('#download').evaluate(async a=>await(await fetch(a.href)).text()),text.replaceAll('\r',''));
   await p.locator('#prism-code #close').tap()
  }
  await p.locator('#reset').tap();
  assert.equal(await frame.locator('#mag').evaluate(e=>e.prismMotion.strength),100);
  await p.locator('#lang').tap();
  assert.equal(await p.locator('#tuneTitle').textContent(),'Live controls');
  await p.locator('[data-method="upgrade"]').tap();
  assert((await p.locator('#instructions').textContent()).endsWith('prism-ui-skill-'+require('../package.json').version+'.tgz prism-ui codex --upgrade'));
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
  assert.deepEqual(errors,[]);
  console.log('Studio OK',width);
  await p.close()
 }
 }finally{server.close();await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
