// 由同一份可运行示例生成可离线复制的组件。变更示例后执行 npm run build:examples。
const fs=require('node:fs'),path=require('node:path'),prettier=require('prettier');
const base=path.join(__dirname,'../skills/prism-ui/assets');
const read=f=>fs.readFileSync(path.join(base,f),'utf8').replace(/\r\n/g,'\n');
function between(s,start,end){
 const i=s.indexOf(start),j=s.indexOf(end,i+start.length);
 if(i<0||j<0)throw Error('未找到边界 '+start+' / '+end);
 return s.slice(i+start.length,j)
}
const words=JSON.parse(between(read('language.js'),'const words = ',';\n const pattern'));
const pattern=new RegExp(Object.keys(words).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^$\{\}()|[\]\\]/g,'\\$&')).join('|'),'g');
const en=s=>s.replace(pattern,w=>words[w]);
const license=read('../LICENSE').trim();
const names=[...between(read('../../../site/site.js'),'const demos=`','`.split').split('\n')].map(row=>row.split('|').slice(0,2));
const q=s=>'`'+s.replaceAll('\\','\\\\').replaceAll('`','\\`').replaceAll('${','\\${')+'`';
function layout(file,html,adjust=''){
 const css=between(read(file+'.html'),'<style>','</style>').split('header .prism-language')[0].replace(/\bbody\b/g,'.prism-surface').replaceAll(':root',':host');
 return 'root.innerHTML='+q('<style>\n:host{display:block;min-width:0} [hidden]{display:none!important}\n'+css+'\n'+adjust+'\n</style>\n<div class="prism-surface">'+html+'</div>')+';\n';
}
const main=file=>read(file+'.html').match(/<main\b[^>]*>[\s\S]*?<\/main>/)[0];
function dock(){
 return layout('dock',main('dock'),'main{min-height:390px}canvas{height:100%}')+
 between(read('dock.html'),'<script>','</script>').replace('window.onresize=resize;','const size=new ResizeObserver(resize);size.observe(canvas);')+
 '\nreturn ()=>{size.disconnect();reduced.onchange=null;cancelAnimationFrame(raf)};'
}
function lab(n){
 const script=read('lab.html');
 const views=between(script,'const views=[','];\nnames.forEach').trim().split(/\n},\n(?=\(\)=>\{)/).map((v,i)=>v+(i===11?'':'\n}'));
 if(views.length!==12)throw Error('实验室场景数量不符');
 // 命令面板保留两个可达的目标视图，不依赖原站导航。
 const chosen=n===11?[11,6,8]:[n];
 return layout('lab','<section id="stage"></section>','#stage{min-height:390px;padding:16px;width:100%;max-width:100%}')+
 "const $=s=>root.querySelector(s),stage=$('#stage'),reduced=matchMedia('(prefers-reduced-motion: reduce)');let dispose=()=>{};\n"+
 between(script,'let current=0,dispose=()=>{};','function show(i)')+
 'const views={'+chosen.map(i=>(i-1)+':'+views[i-1].replace('nav.children[current].focus()',"stage.querySelector('button')?.focus()")).join(',')+'};\n'+
 "function show(i){dispose();stage.replaceChildren();views[i]();"+(n===11?`if(i!==10){const back=document.createElement('button');back.textContent="← 打开命令面板";back.onclick=()=>{show(10);$('#open').click()};stage.append(back)}`:'')+'}\nshow('+(n-1)+');return ()=>dispose()'
}
function studio(n){
 const src=read('interactions.js');
 const parts=between(src,'const demos={','\n};\nclass PrismDemo').split(/^\/\/ \d+\..*\n/m).slice(1);
 const item=parts[n-13].trim().replace(/,$/,'');
 const render=between(src,'  root.innerHTML=','  this.cleanup=demo.init');
 return 'const shapes='+between(src,'const shapes=','const demos={')+'\nconst num='+n+',demos={'+item+'};const kind=Object.keys(demos)[0],demo=demos[kind];root.innerHTML='+render.replace('this.dispatchEvent','host.dispatchEvent')+
 'const dispose=demo.init({$:s=>root.querySelector(s),emit,host});return ()=>dispose?.();'
}
function motion(n){
 const src=read('playground.js');
 const parts=src.split(/^\/\/ (?:2[1-5]\.|26–28\.).*\n/m);
 const body=parts[0].slice(parts[0].indexOf('const M='));
 const html=n<=25?[...read('motion.html').matchAll(/<article\b[\s\S]*?<\/article>/g)][n-21][0]:'<div class="frame"><div id="stage"></div></div>';
 let scene=parts[Math.min(n-20,6)];
 if(n>=26){
   const mode=['shared','slide','iris'][n-26];
   scene=scene.slice(0,scene.indexOf('let mode='))+
    'const mode="'+mode+'";let index=-2;function route(next=-1){\n if(next===index)return;'+
    between(scene,' if(next===index)return;','// 从列表进详情')+
    "stage.onclick=e=>{const b=e.target.closest('button');if(b)route(b.classList.contains('back')?-1:Number(b.dataset.id))};listen(stage,'keydown',e=>{if(e.key==='Escape'&&index>=0)route()});route();";
 }
 return layout('motion',html,'article{max-width:490px;margin:auto;border-radius:18px}.frame{margin:auto}')+
 'const lib={};\n'+read('motion.js')+body+scene+'\nreturn ()=>{for(const dispose of cleanup.reverse())dispose()}'
}
function lens(n){
 const chapter=[0,1,1,2,0,1,3,3][n-29];
 const extra='#viewport{height:clamp(540px,86svh,850px);overflow:auto;position:relative}#pin{height:100%;height:clamp(540px,86svh,850px)}#journey{height:400%}@media(prefers-reduced-motion:reduce),(max-height:540px){#journey{height:auto}#pin{height:auto;min-height:100%;position:relative}}';
 const story=read('immersive.js')
 .replace('clamp(-rect.top/range)','clamp(viewport.scrollTop/range)').replace("window.scrollTo({top:window.scrollY+rect.top+range", "viewport.scrollTo({top:range")
 .replace("['scroll','resize','pageshow']","['resize','pageshow']").replace("reduce.addEventListener('change',update","viewport.addEventListener('scroll',update,{passive:true,signal});reduce.addEventListener('change',update");
 const view=read('showcase.js').split("window.addEventListener('pagehide'")[0].split("'use strict';")[1];
 return layout('immersive','<div id="viewport">'+main('immersive')+'</div>',extra)+
 "const lib={}, viewport=root.querySelector('#viewport');\n"+story+read('optic.js')+view+
 `\nconst chapter=${chapter};const range=$('#journey').offsetHeight-$('#pin').offsetHeight;
 if(reduce.matches||range<=1)story.go(chapter);else{viewport.scrollTop=range*chapter/3;story.update()}
 const focusControl=${JSON.stringify(['nav button','#stage','#optic','nav button:nth-child(3)','#optic','#zoom','.swatches','#light'][n-29])};
 $(focusControl).setAttribute('data-prism-example','${n}');
 return ()=>{dead=true;cancelAnimationFrame(frame);io.disconnect();ro.disconnect();orbit.destroy();story.destroy();renderer?.dispose();document.removeEventListener('visibilitychange',schedule)}`;
}
function tactile(n){
 const src=read('tactile.js');
 const parts=src.split(/^\/\/ (?:3[789]|4[012]) .*\n/m);
 const name=['ripple','scratch','vinyl','loupe','timer','book'][n-37];
 let piece=parts[n-36].split('[ripple,scratch,vinyl,loupe,timer,book]')[0].trim();
 const end={37:'reduce.onchange=null;clear()',38:'cancelAnimationFrame(pending)',39:'cancelAnimationFrame(raf)',40:'',41:'reduce.onchange=null;clearTimeout(timeout)',42:'leaf?.getAnimations().forEach(a=>a.cancel())'}[n];
 piece=piece.slice(0,piece.lastIndexOf('}'))+'\nreturn ()=>{'+end+'}\n}';
 return layout('tactile','<section><div id="art"></div><div class="controls"></div></section>','.prism-surface section{min-height:0;padding:12px}')+
 'const $='+between(src,'const $=','const demos=')+
 "let visibility=()=>{};"+'function canvas('+between(src,'function canvas(','// 37 ')+
 piece.replaceAll('document.onvisibilitychange=','visibility=')+
 '\nconst dispose='+name+"();document.addEventListener('visibilitychange',visibility);return ()=>{document.removeEventListener('visibilitychange',visibility);dispose()}"
}
function example(n){
 const source=n===1?dock():n<=12?lab(n):n<=20?studio(n):n<=28?motion(n):n<=36?lens(n):tactile(n);
 return source.replaceAll('document.querySelector','root.querySelector').replace(/window\.Prism/g,'lib.Prism')
}
async function build(){
 const ids=new Map(),items=[];
 for(let n=1;n<=47;n++){
  const raw=n<=42?example(n):'';
  const premium=read('premium.js').split(/(?=^function scene\d+\()/m);
  const versions=[];
  for(const lang of ['en','zh']){
   const body=n>=43?premium[0]+premium[n-42]+'\nreturn premium(root,'+n+','+(lang==='zh')+', defaults.motion,scene'+n+');':lang==='zh'?raw:en(raw.replace(/^\s*\/\/[^\n]*$/gm,'').replace(/\/\*[^*]*[\u4e00-\u9fff][^*]*\*\//g,''));
   const text=`function mountPrism${n}(host){
    const root=host.shadowRoot||host.attachShadow({mode:'open'});
    const dispose=setup();
    function setup(){${body}}
    return ()=>{dispose?.();root.replaceChildren()}
   }`;
   // 两种语言都进行语法解析，按行去重，浏览器无需运行构建器。
   const code=await prettier.format(text,{parser:'babel',printWidth:96,singleQuote:true,embeddedLanguageFormatting:'off'});
   if(/<\/script|<iframe|window\.on\w+\s*=|document\.on\w+\s*=|window\.Prism|document\.querySelector/.test(code))throw Error('组件作用域检查失败 '+n);
   versions.push(code.split('\n').map(l=>{if(!ids.has(l))ids.set(l,ids.size);return ids.get(l)}))
  }
  items.push(versions);
 }
 if(names.length!==47)throw Error('名称数量不符');
 const data={license,names,lines:[...ids.keys()],items};
 const target=path.join(base,'recipes.js');
 const output='// 由 scripts/build-examples.cjs 生成。请修改源示例后重新构建。\nif(self===top||document.getElementById("prism-code"))window.PrismRecipes='+JSON.stringify(data)+';\n';
 if(process.argv.includes('--check')){
  if(fs.readFileSync(target,'utf8')!==output)throw Error('复制代码与源示例不一致')
 }else fs.writeFileSync(target,output);
 console.log(items.length,'examples',ids.size,'unique lines')
}
build().catch(e=>{console.error(e.stack.slice(0,810));process.exitCode=1})

