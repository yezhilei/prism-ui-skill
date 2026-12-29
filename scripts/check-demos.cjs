// 使用 Edge 检查官网或本地静态站点。可传入带结尾斜杠的站点根地址。
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:process.env.PRISM_BROWSER||'msedge',headless:true});
 try {
 const base=process.argv[2]||'https://yezhilei.github.io/prism-ui-skill/';
 const errors=[];
 for(const width of [390,1280]){
 const p=await browser.newPage({viewport:{width,height:900},locale:'en-US',reducedMotion:'reduce'});
 p.setDefaultTimeout(15000);p.on('pageerror',e=>{console.log('ERR',e.message);errors.push(e.message)});
 await p.goto(base+'#demo-1',{waitUntil:'domcontentloaded',timeout:60000});
 await p.waitForFunction(()=>document.querySelector('#screen iframe')?.contentWindow?.setPrismLanguage);
 const audit=()=>p.evaluate(()=>{
 const d=document.querySelector('#screen iframe').contentDocument;
 const scan=(r)=>{let vals=[];for(const n of r.childNodes){
 if(n.nodeType===3)vals.push(n.data);
 else if(n.nodeType===1&&!n.matches('script,style')){
 for(const k of ['aria-label','placeholder','title','alt'])vals.push(n.getAttribute(k)||'');
 vals=vals.concat(scan(n));if(n.shadowRoot)vals=vals.concat(scan(n.shadowRoot));
 }
 }return vals};
 const list=scan(d);return {lang:d.documentElement.lang,zh:list.filter(x=>/[\u3400-\u9fff]/.test(x)).slice(0,4),overflow:d.documentElement.scrollWidth-d.documentElement.clientWidth};
 });
 for(let i=1;i<=47;i++){
 if(i!==1){
 await p.evaluate(n=>{window.old=document.querySelector('#screen iframe');location.hash='demo-'+n},i);
 await p.waitForFunction(()=>{const f=document.querySelector('#screen iframe');return f!==window.old&&f.contentWindow?.setPrismLanguage&&f.contentDocument?.readyState==='complete'});
 }
 await p.waitForTimeout(85);
 const flip=()=>p.evaluate(()=>document.querySelector('#lang').click());
 const en=await audit();
 if(en.lang!=='en'||en.zh.length||en.overflow>1)errors.push({width,i,en});
 await flip();const zh=await audit();if(zh.lang!=='zh-CN'||!zh.zh.length||zh.overflow>1)errors.push({width,i,zh});
 await flip();
 if(i===16){
 const f=p.frameLocator('#screen iframe');
 await f.locator('.add').click();await f.locator('form input').fill('收藏');await f.locator('.ok').click();
 const tags=f.locator('.tags');

 assert.ok((await tags.innerText()).includes('收藏'));
 assert.equal(await f.locator('output:visible').innerText(),'Added 收藏');
 await flip();assert.equal(await f.locator('output:visible').innerText(),'已添加 收藏');
 await flip();await f.locator('.add').click();await f.locator('form input').fill('收藏');await f.locator('.ok').click();
 assert.equal(await f.locator('output:visible').innerText(),'Tag already exists')
 }
 if(i===17){
 const f=p.frameLocator('#screen iframe');
 await f.locator('[type=checkbox]').check();await f.locator('.save').click();
 await f.getByText('Save failed. Draft kept.').waitFor();await f.locator('.save').click();
 await f.getByText('Saved in this demo').waitFor()
 }
 if(i===10){
 const f=p.frameLocator('#screen iframe');
 await f.locator('#step').click();await flip();assert.ok((await f.locator('output:visible').innerText()).includes('读取'));await flip();assert.ok((await f.locator('output:visible').innerText()).includes('Reading'));
 }
 if([26,27,28].includes(i)){
 const f=p.frameLocator('#screen iframe');await f.locator('.cover').first().click();await f.locator('.back').waitFor();
 const state=await audit();if(state.zh.length||state.overflow)errors.push({i,state});
 await f.locator('.back').click();
 }
 }
 console.log('47 demos checked',width);
 for(const file of ['lab','studio','motion','immersive','dock','tactile','premium']){
 await p.goto(base+'skills/prism-ui/assets/'+file+'.html?lang=en');
 const toggle=p.locator('.prism-language');await toggle.waitFor();
 await toggle.click();assert.equal(await p.locator('html').getAttribute('lang'),'zh-CN');await toggle.click();
 const ex=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 if(ex)errors.push({file,width,ex});
 }
 await p.close()
 }
 assert.deepEqual(errors,[])
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)})

