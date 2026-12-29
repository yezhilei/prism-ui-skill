const fs=require('fs'),path=require('path'),{pathToFileURL}=require('node:url');
const {chromium}=require('playwright-core'),esbuild=require('esbuild'),{parse,compileScript}=require('@vue/compiler-sfc');
// 在临时目录中编译本地生成的代码，绝不执行远程站点返回的脚本。
const dir=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'prism-examples-'));
const base=path.resolve(__dirname,'../skills/prism-ui/assets');
async function collect(browser,lang){
 const p=await browser.newPage();
 await p.setContent('<html lang="'+lang+'"><body><div id="prism-code" data-demo="1"></div></body></html>');
 for(const file of ['recipes.js','code.js'])await p.addScriptTag({path:path.join(base,file)});
 await p.locator('#prism-code #preview').click();
 for(const n of list){
  const files=await p.evaluate(n=>{
   const host=document.getElementById('prism-code');
   host.dispatchEvent(new CustomEvent('prism-select',{detail:n}));
   const root=host.shadowRoot;
   return ['react','vue','js'].map(k=>{
    root.querySelector('dialog [data-format='+k+']').click();
    return root.querySelector('textarea').value;
   })
  },n);
  files.forEach((text,i)=>{
   if(!text.includes('function mountPrism'+n+'('))throw Error('示例编号不一致 '+n);
   fs.writeFileSync(path.join(dir,'Prism'+n+'.'+['jsx','vue','html'][i]),text)
  })
 }
 await p.close();
}
const list=Array.from({length:47},(_,i)=>i+1);
async function compile(){
 const entry=`import React from 'react'; import { createRoot } from 'react-dom/client';import {createApp,h} from 'vue';
 const components={};
 ${list.map(n=>`import A${n} from './Prism${n}.jsx';import B${n} from './Prism${n}.vue';components["jsx${n}"]=A${n};components["vue${n}"]=B${n};`).join('\n')}
 window.controlled=(type,n)=>{
 const element=document.querySelector('#app'),com=components[type+n], log=window.log=[];
 window.writeStatus=[];
 const commit=()=>new Promise((yes,no)=>{window.writeStatus.push('pending');window.rejectSave=()=>no(new Error('offline'))});
 const bad=e=>window.writeStatus.push(e.message);
 if(type==='jsx'){
  const client=createRoot(element);
  window.render=(checked,busy,save)=>client.render(React.createElement(com,{checked,busy,compact:true,commit:save?commit:null,onError:bad,label:'Test',theme:{radius:17},onCheckedChange:x=>log.push(x)}));
  window.clean=()=>client.unmount()
 }else{
  const client=createApp({data:()=>({checked:false,busy:false,save:false}),render(){return h(com,{compact:true,commit:this.save?commit:null,onError:bad,checked:this.checked,busy:this.busy,label:'Test',theme:{radius:17},'onUpdate:checked':x=>log.push(x)})}});
  const vm=client.mount(element);window.render=(v,b,s)=>{vm.checked=v;vm.busy=b;vm.save=s};window.clean=()=>client.unmount()
 }
 window.render(false,false)
 };
 window.feed=(type,n)=>{
 const el=document.querySelector('#app'),C=components[type+n]
 const value=n===44?981.5:[{id:'unique',title:'Demo',lane:0}]
 const write=v=>{window.published=v}
 const options={value,compact:true,label:'Revenue',settings:n===44?{unit:'decimal',precision:1}:{layout:'board'}}
 window.published=null
 if(type==='jsx'){
  const client=createRoot(el);client.render(React.createElement(C,{...options,onValueChange:write}));window.clean=()=>client.unmount()
 }else{const client=createApp(C,{...options,'onUpdate:value':write});client.mount(el);window.clean=()=>client.unmount()}
 }
 window.business=(type,n)=>{
 const el=document.querySelector('#app'),C=components[type+n]
 const data=window.jobState={calls:0,errors:0,aborted:0}
 const options={compact:true,label:'Upload',value:123,commit:(x,signal,progress)=>new Promise((ok,bad)=>{
  data.calls++;data.value=x;signal.addEventListener('abort',()=>data.aborted++)
  progress(35);window.finish=ok;window.rejectSave=()=>bad(Error('offline'))
 }),onError:()=>data.errors++}
 if(type==='jsx'){
  const client=createRoot(el);client.render(React.createElement(C,options));window.clean=()=>client.unmount()
 }else{const client=createApp(C,options);client.mount(el);window.clean=()=>client.unmount()}
 }
 window.start=(type,n)=>{
 const element=document.querySelector('#app'),com=components[type+n];
 if(type==='jsx'){const client=createRoot(element);client.render(React.createElement(React.StrictMode,null,React.createElement(com)));window.clean=()=>client.unmount()}
 else {const client=createApp(com);client.mount(element);window.clean=()=>client.unmount()}
 };`;
 await esbuild.build({stdin:{contents:entry,resolveDir:dir},bundle:true,nodePaths:require.resolve.paths('react'),outfile:path.join(dir,'all.js'),format:'iife',plugins:[{name:'sfc',setup(build){build.onLoad({filter:/\.vue$/},({path:file})=>{
 const {descriptor,errors}=parse(fs.readFileSync(file,'utf8'),{filename:file});
 if(errors.length)throw errors[0];
 return {contents:compileScript(descriptor,{id:path.basename(file),inlineTemplate:true}).content,loader:'js'} })}}]});
 fs.writeFileSync(path.join(dir,'mount.html'),'<meta charset="utf-8"><div id="app"></div><script src="all.js"></script>');
}
function exercise(n){
 const host=document.querySelector('#app>div')||document.getElementById('prism-'+n);
 const root=host?.shadowRoot;if(!root)throw Error('未挂载');
 const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
 const click=s=>{const el=$(s);if(!el)throw Error('找不到 '+s);el.click();return el};
 const check=(v,label)=>{if(!v)throw new Error('验证失败 '+label)};
 const range=s=>{const r=$(s);r.value=+r.value+1;r.dispatchEvent(new Event('input',{bubbles:true}))};
 check(host.offsetHeight>0,'height');
 switch(n){
 case 1:click('.dock button:nth-child(2)');check($('.dock button:nth-child(2)').ariaPressed==='true','dock');break;
 case 2:check(click('#stage button').ariaExpanded==='true','player');break;
 case 3:click('.tools button:nth-child(2)');range('input');break;
 case 4:check($('button').disabled||click('button'),'wave');break;
 case 5:check(click('#toggle').ariaPressed==='true','list');break;
 case 6:check(click('.grid button:nth-child(2)').ariaPressed==='true','grid');break;
 case 7:range('input');check($('output').textContent.includes('51'),'compare');break;
 case 8:click('.line button:last-child');break;
 case 9:click('details:nth-child(2) summary');break;
 case 10:click('#step');check($('progress').value===25,'progress');break;
 case 11:click('#open');check($('dialog').open,'dialog');click('[data-to]');check($('.grid'),'grid in dialog');break;
 case 12:click('#item button');check(!$('#undo').hidden,'undo');click('#undo');break;
 case 13:click('.next');break;
 case 14:click('.run');click('.stop');break;
 case 15:check(click('button').ariaPressed==='true','favorite');break;
 case 16:click('.add');$('input').value='Example';click('.ok');check($('.tags').textContent.includes('Example'),'tag');break;
 case 17:click('.save');break;
 case 18:click('.launcher');click('.choices button');break;
 case 19:range('input');break;
 case 20:click('.hold');click('.hold');break;
 case 21:check(click('#spring').ariaChecked==='true','spring');break;
 case 22:click('#arena button');break;
 case 23:$('#reel').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));break;
 case 24:click('#pull');break;
 case 25:check(click('#mag').ariaPressed==='true','magnetic');break;
 case 26:case 27:case 28:click('.cover');click('.next');click('.back');check($('.cover'),'transition');break;
 case 29:case 30:case 31:case 32:case 33:case 34:case 35:case 36:
 check($('[data-prism-example="'+n+'"]'),'chapter');click('#next');range('#zoom');click('.swatches button:nth-child(2)');click('#reset');break;
 case 37:click('.controls button');break;
 case 38:click('.controls button');check($('output').textContent==='100%','reveal');break;
 case 39:click('.controls button');range('input');break;
 case 40:click('.controls button');check($('output').textContent==='5×','lens');break;
 case 41:click('.controls button');break;
 case 43:check(click('.tab:last-child').ariaPressed==='true','glass');break;
 case 44:click('#plus');check(+$('#target').value>28500,'flow');break;
 case 45:check(click('#fail').ariaPressed==='true','board');break;
 case 46:check(click('#read').ariaExpanded==='true','type');break;
 case 47:click('#run');check($('#css').textContent.includes('cubic-bezier'),'curve');break;
 case 42:click('.controls button:last-child');check($('output').textContent==='2 / 4','page');break;
 }
 return [host.offsetWidth,host.offsetHeight];
}
(async()=>{

 const browser=await chromium.launch({channel:process.env.PRISM_BROWSER||'msedge',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
 for(const lang of ['en','zh-CN']){
 await collect(browser,lang);await compile();
 console.log('Compiled',lang,'47 JSX + 47 Vue SFC');const errors=[],results=[];
 for(const type of ['html','jsx','vue']){
 const p=await browser.newPage({viewport:{width:type==='jsx'?1024:390,height:800},reducedMotion:'reduce'});
 p.setDefaultTimeout(7000);let id;
 p.on('pageerror',e=>errors.push([id,e.message,e.stack?.split('\n')[1]]));
 p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push([id,r.url()])});
 const open=f=>p.goto(pathToFileURL(path.join(dir,f)).href,{timeout:12000});
 if(type!=='html')await open('mount.html');
 for(const n of list){
 id=type+n;
 try{
 if(type==='html')await open('Prism'+n+'.html');else await p.evaluate(([t,n])=>window.start(t,n),[type,n]);
 await p.waitForFunction(n=>(document.querySelector('#app>div')||document.getElementById('prism-'+n))?.shadowRoot?.childElementCount>0,n,{timeout:8500});
 await p.evaluate(exercise,n);
 await p.waitForTimeout(45);
 if(type!=='html')await p.evaluate(()=>window.clean());
 results.push(id)
 }catch(e){errors.push([id,e.message.slice(0,138)]);if(type!=='html')await open('mount.html')}
 }
 if(type!=='html')for(const n of [21,25]){
  await p.evaluate(([type,n])=>window.controlled(type,n),[type,n]);
  const button=p.locator(n===21?'#spring':'#mag'),attr=n===21?'aria-checked':'aria-pressed';
  await p.locator('button[aria-label="Test"]').waitFor();
  await button.focus();await p.keyboard.press('Space');
  if(await button.getAttribute(attr)!=='false')throw Error('未保留外部状态');
  await p.evaluate(()=>window.render(true,true));
  await p.locator('button:disabled').waitFor();
  await button.evaluate(b=>b.click());
  if(await button.getAttribute(attr)!=='true'||await p.evaluate(()=>JSON.stringify(window.log))!=='[true]')throw Error('忙碌时重复提交');
  await p.evaluate(()=>window.render(false,false,true));
  await p.locator('button['+attr+'=false]:enabled').waitFor();
  await button.evaluate(b=>{b.click();b.click()});
  await p.waitForFunction(()=>window.writeStatus.length===1);
  await p.evaluate(()=>window.rejectSave());
  await p.waitForFunction(()=>window.writeStatus.join(',')==='pending,offline');
  if(await button.getAttribute(attr)!=='false'||await button.isDisabled())throw Error('保存失败后状态不正确');
  await p.evaluate(()=>window.clean());
 }
 if(type!=='html')for(const n of [14,17]){
  await p.evaluate(([type,n])=>window.business(type,n),[type,n])
  const submit=p.locator('button[aria-label="Upload"]')
  await submit.waitFor()
  await submit.evaluate(b=>{b.click();b.click()})
  await p.waitForFunction(()=>window.jobState.calls===1)
  if(await p.locator('output').textContent()!=='35%')throw Error('progress')
  await p.evaluate(()=>window.rejectSave())
  await p.waitForFunction(()=>window.jobState.errors===1)
  await submit.click();await p.evaluate(()=>window.finish())
  await p.waitForFunction(()=>window.jobState.calls===2)
  await submit.click();await p.evaluate(()=>window.clean())
  await p.waitForFunction(()=>window.jobState.aborted===1&&window.jobState.value===123)
 }
 if(type!=='html')for(const n of [44,45]){
   await p.evaluate(([t,id])=>window.feed(t,id),[type,n])
   if(n===44){
    await p.waitForFunction(()=>document.querySelector('#app>div')?.shadowRoot?.querySelector('.sr')?.textContent==='981.5')
    if(await p.locator('.tools').isVisible())throw Error('外部数据混入模拟按钮')
   }else{
    await p.locator('.ticket button').press('ArrowRight')
    await p.waitForFunction(()=>window.published?.[0].id==='unique'&&window.published[0].lane===1)
    if(await p.locator('.lane').first().locator('.ticket').count()!==1)throw Error('受控数组被提前修改')
   }
   await p.evaluate(()=>window.clean())
 }
 console.log(type,results.length,errors.length);await p.close()
 }

 if(errors.length){console.error(errors.slice(0,8));process.exitCode=1}
 }
 }finally{
  await browser.close();
  for(const f of fs.readdirSync(dir))if(/^(?:Prism\d+\.(?:html|jsx|vue)|mount\.html|all\.js)$/.test(f))fs.unlinkSync(path.join(dir,f));
  fs.rmdirSync(dir)
 }
})().catch(e=>{console.error(e);process.exitCode=1});
