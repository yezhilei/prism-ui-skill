// 官网站点和下载包共用同一份源代码。剪贴板 API 必须在用户点击时调用。
(() => {
 'use strict';

 const isSite=!!document.getElementById('prism-code');
 if(!isSite&&self!==top)return;
 const standalone=!isSite;
 const host=document.getElementById('prism-code')||document.createElement('div');
 if(standalone){host.id='prism-code';document.body.append(host)}
 if(window.PrismRecipes)boot(window.PrismRecipes);
 else if(isSite){
  let loading=false;
  function load(){
   if(loading)return;
   loading=true;
   host.textContent=document.documentElement.lang.startsWith('zh')?'正在加载调参和代码…':'Loading controls and code…';
   const script=document.createElement('script');
   script.src='skills/prism-ui/assets/recipes.js?v=1.7.1';
   script.onload=()=>{host.replaceChildren();boot(window.PrismRecipes)};
   script.onerror=()=>{
    loading=false;script.remove();
    const retry=document.createElement('button');
    retry.textContent=document.documentElement.lang.startsWith('zh')?'重新加载代码':'Retry code download';
    retry.onclick=load;host.replaceChildren(retry)
   };
   document.head.append(script)
  }
  if(location.hash.startsWith('#demo-')||location.hash==='#play')load();
  const observer=new IntersectionObserver(entries=>{
   if(entries[0].isIntersecting){observer.disconnect();load()}
  },{rootMargin:'460px'});
  observer.observe(document.querySelector('#play'));
  host.addEventListener('prism-ready',load,{once:true})
 }
 function boot(data){
 const root=host.attachShadow({mode:'open'});
 const $=s=>root.querySelector(s);
 const kinds=['react','vue','js'];
 let kind='react';
 try{kind=localStorage.getItem('prism.format')||kind}catch{/* 离线文件或禁用存储时使用当前窗口。 */}
 if(!kinds.includes(kind))kind='react';
 const zh=()=>document.documentElement.lang.startsWith('zh');
 const t=(en,cn)=>zh()?cn:en;
 const pad=n=>String(n).padStart(2,'0');
 const page=location.pathname.split('/').pop().split('.')[0];
 const limits={lab:[1,12],studio:[13,20],motion:[21,28],immersive:[29,36],dock:[1,1],tactile:[37,42],premium:[43,47]};
 const [lo,hi]=standalone?limits[page]||[1,47]:[1,47];
 const requested=Number(new URL(location.href).searchParams.get('demo'));
 let number=Number.isInteger(requested)&&requested>=lo&&requested<=hi?requested:lo;
// 同一函数用于官网即时预览和独立导出，所有数值都有边界，颜色只接受六位十六进制。
function prismBridge(root,n,defaults){
 if(n>=43&&root.host){
  const host=root.host;
  const controller=new AbortController()
  let props={}
  for(const type of ['click','input','change'])root.addEventListener(type,e=>{
   const el=e.target.closest('button,input,select')
   if(el&&!props.disabled&&!props.busy)props.onAction?.({demo:n,type,control:el.id||el.ariaLabel||el.textContent,value:el.value})
  },{signal:controller.signal})
  return {update(next={}){props=next;host.prismUpdate?.(next)},destroy(){controller.abort()}}
 }
 const doc=root.ownerDocument||root;
 const win=doc.defaultView;
 
 const surface=root.querySelector('.prism-surface')||root.querySelector('article')||doc.body;
 const control=root.querySelector(n===21?'#spring':n===24?'#pull':'#mag');
 const signal=new win.AbortController();
 const sheets=[];
 const animations=new Set();
 let settings={}, props={}, pending=false;
 function sheet(container){
  const el=doc.createElement('style');
  (container.head||container).append(el);
  sheets.push(el)
 }
 sheet(root);
 for(const node of root.querySelectorAll('*'))if(node.shadowRoot)sheet(node.shadowRoot);
 const clamp=(v,lo,hi,f)=>typeof v==='number'&&Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):f;
 const colors=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v:null;
 // 业务回调只作用于导出的组件，官网示例继续使用本地数据。
 const task=root.host&&[14,17].includes(n)?root.querySelector(n===14?'.run':'.save'):null
 const lang=root.host?.lang?.startsWith('zh')
 const status=doc.createElement('div')
 status.setAttribute('role','status')
 status.style.cssText='font:14px/1.5 system-ui;text-align:center;background:Canvas;color:CanvasText'
 if(control&&root.host)root.append(status)
 let taskJob
 const cancel=doc.createElement('button')
 const original=task?.querySelector('span').textContent
 if(task){
  cancel.type='button';cancel.textContent=lang?'取消':'Cancel';cancel.hidden=true
  cancel.style.cssText='min-height:44px;min-width:64px;cursor:pointer'
  task.parentElement.append(cancel)
  const out=root.querySelector('output');out.setAttribute('role','status')
  const caption=task.querySelector('span')
  function finish(state){
    taskJob=null;task.removeAttribute('aria-disabled');task.removeAttribute('aria-busy');cancel.hidden=true
    task.dataset.state=state;caption.textContent=props.label||original
    task.style.setProperty('--pct',state==='done'?'100%':'0%')
    out.textContent=state==='done'?(lang?'已完成':'Completed'):state==='cancel'?(lang?'已取消':'Cancelled'):(lang?'操作失败，请重试':'Failed. Try again.')
    if(!props.disabled&&!props.busy)task.focus({preventScroll:true})
  }
  cancel.onclick=()=>{taskJob?.abort();finish('cancel')}
  task.addEventListener('click',async e=>{
   if(!props.commit)return
   e.stopImmediatePropagation()
   if(taskJob||props.disabled||props.busy)return
   const job=new win.AbortController();taskJob=job
   task.setAttribute('aria-disabled','true');task.setAttribute('aria-busy','true')
   cancel.hidden=false;out.textContent=lang?'处理中…':'Working…'
   task.dataset.state='busy'
   const report=pct=>{if(taskJob===job&&Number.isFinite(pct)){
    const label=Math.round(clamp(pct,0,100,0))+'%'
    task.style.setProperty('--pct',label);out.textContent=label
   }}
   props.onAction?.({demo:n,type:'submit'})
   try{
    await props.commit(props.value,job.signal,report)
    if(!job.signal.aborted)finish('done')
   }catch(error){if(!job.signal.aborted){finish('error');props.onError?.(error)}}
  },{capture:true,signal:signal.signal})
 }
 function update(next={}){
  props=next;
  if(task&&props.commit){
   task.querySelector('span').textContent=props.label||original
   task.setAttribute('aria-label',props.label||original)
   for(const el of root.querySelectorAll('label,.sheet,footer,.badge'))el.hidden=true
   if(!task.dataset.connected){
    task.dataset.connected='1';root.querySelector('output').textContent=''
   }
  }
  if(task&&props.compact)root.querySelector('header').hidden=true
 
  const v={...defaults,...next.theme};
  const color=colors(v.accent)||colors(defaults.accent);
  const radius=clamp(v.radius,0,52,null);
  settings={strength:clamp(v.strength,0,180,100),damping:clamp(v.damping,6,42,null),stiffness:clamp(v.stiffness,80,480,null),duration:clamp(v.duration,0,650,180)};
  if(control)control.prismMotion=settings;
  const hue=clamp(v.hue,-180,180,0);
  const sat=clamp(v.saturation,0,160,100);
  surface.style.filter=hue||sat!==100?'hue-rotate('+hue+'deg) saturate('+sat+'%)':'';
  const compact=props.compact&&(n===21||n===25);
  const css=(compact?'.prism-surface,article,.demo{background:transparent!important;min-height:0!important;padding:0!important;display:block!important;overflow:visible!important}.between,article p,#mag:before{display:none!important}#mag{min-height:56px}#mag span{width:48px;height:48px;font-size:24px}#spring{width:120px}':'')+(color?'button:focus-visible, a:focus-visible, input:focus-visible{outline:3px solid '+color+'!important}button[aria-pressed=true],.primary,#mag span,#spring span{background:'+color+'!important;color:'+(parseInt(color.slice(1,3),16)*.299+parseInt(color.slice(3,5),16)*.587+parseInt(color.slice(5),16)*.114>152?'#10131b':'white')+'!important}input{accent-color:'+color+'!important}button:not(#mag),canvas{box-shadow:inset 0 0 0 2px '+color+'!important}':'')+
   (radius===null?'':'button,#mag span,article,canvas,.card,.panel,input:not([type=range]){border-radius:'+radius+'px!important}');
  for(const s of sheets)s.textContent=css;
  if(root.host){
   surface.inert=!!(props.disabled||props.busy||pending);
   surface.setAttribute('aria-busy',String(!!props.busy||pending));
   if(control){
    control.disabled=surface.inert;
    if(!control.prismLabel)control.prismLabel=control.getAttribute('aria-label');
    control.setAttribute('aria-label',props.label||control.prismLabel);
    control.prismControl=typeof props.checked==='boolean'||!!props.commit;
    if(typeof props.checked==='boolean')control.prismSet?.(props.checked)
   }
  }
 }
 function action(event){
  const el=event.composedPath().find(node=>node.matches?.('button,input,select,a,[role=button],[role=switch],[role=slider]'));
  if(!el||props.disabled||props.busy)return;
  if(event.type==='click'&&settings.duration&&!win.matchMedia('(prefers-reduced-motion: reduce)').matches&&el.animate){
   const flash=el.animate([{opacity:.62},{opacity:1}],{duration:settings.duration,easing:'ease-out'});
   animations.add(flash);
   flash.oncancel=flash.onfinish=()=>animations.delete(flash)
  }
  props.onAction?.({demo:n,type:event.type,control:el.id||el.getAttribute('aria-label')||el.textContent.trim(),value:el.value,pressed:el.getAttribute('aria-pressed')})
 }
 for(const type of ['click','input','change'])surface.addEventListener(type,action,{signal:signal.signal});
 if(control)control.prismRequest=async value=>{
  if(props.disabled||props.busy||pending)return;
  if(props.commit){
   pending=true;status.textContent=lang?'保存中…':'Saving…';update(props);
   try{await props.commit(value,signal.signal)}
   catch(error){
    if(!signal.signal.aborted){
     status.textContent=lang?'保存失败，请重试':'Save failed. Try again.';if(props.onError)props.onError(error);
     else console.error(error)
    }
    return
   }finally{
    pending=false;
    if(!signal.signal.aborted){update(props);if(!control.disabled)control.focus({preventScroll:true})}
   }
   if(signal.signal.aborted)return;
   status.textContent='';if(typeof props.checked!=='boolean')control.prismSet?.(value)
  }
  props.onCheckedChange?.(value)
 };
 update();
 return {update,destroy(){
  taskJob?.abort();status.remove();signal.abort();
  for(const a of animations)a.cancel();
  for(const s of sheets)s.remove();
  if(control){delete control.prismRequest;delete control.prismMotion}
 }}
}

 function pack(n,type,cn){
  const title=data.names[n-1][cn?1:0], symbol='Prism'+n;
  const content=data.items[n-1][cn?1:0].map(i=>data.lines[i]).join('\n');
  const license='/*\n'+data.license+'\n*/';
  const notice='// Prism UI · '+pad(n)+' · '+title+'\n';
  const core=notice+'const defaults = '+JSON.stringify(tuned(n)).replaceAll('<','\\u003c').replaceAll('>','\\u003e')+';\n'+prismBridge.toString()+'\n'+content+'\n'+license+'\n';
if(type==='react')return {file:symbol+'.jsx',code:`'use client';

import * as React from 'react';

export default function ${symbol}({value, settings, onValueChange, theme, disabled, busy, label, compact, commit, onError, checked, onCheckedChange, onAction, className, style}) {
  const host = React.useRef(null);
  const api = React.useRef(null);
  React.useEffect(() => {
    const el = host.current;
    const dispose = mount${symbol}(el);
    const bridge = prismBridge(el.shadowRoot, ${n}, defaults);
    api.current = bridge;
    return () => { api.current = null; bridge.destroy(); dispose(); };
  }, []);
  React.useEffect(() => {
    api.current.update({value, settings, onValueChange, theme, disabled, busy, label, compact, commit, onError, checked, onCheckedChange, onAction});
  });
  return <div className={className} style={style} ref={host} lang="${cn?'zh-CN':'en'}" />;
}

${core}`};
  if(type==='vue')return {file:symbol+'.vue',code:`<template>
  <div ref="host" lang="${cn?'zh-CN':'en'}"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watchEffect } from 'vue';

const props = defineProps({
  value: null, settings: Object, theme: Object, compact: Boolean, commit: Function, disabled: Boolean, busy: Boolean, label: String,
  checked: { type: Boolean, default: undefined }
});
const emit = defineEmits(['action','update:value','update:checked','error']);
const host = ref(null);
let dispose, bridge, stop;
onMounted(() => {
  dispose = mount${symbol}(host.value);
  bridge = prismBridge(host.value.shadowRoot, ${n}, defaults);
  stop = watchEffect(() => bridge.update({
    ...props,
    onValueChange: value => emit('update:value', value),
    onCheckedChange: value => emit('update:checked', value),
    onAction: event => emit('action', event),
    onError: error => emit('error', error)
  }));
});
onBeforeUnmount(() => { stop?.(); bridge?.destroy(); dispose?.(); });

${core}</script>
`};

  return {file:symbol+'.html',code:`<!doctype html>
<html lang="${cn?'zh-CN':'en'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Prism UI · ${title.replaceAll('&','&amp;')}</title>
  <style>body { margin: 0; }</style>
</head>
<body>
  <div id="prism-${n}"></div>
  <script type="module">
${core}
const host = document.getElementById('prism-${n}');
const dispose = mount${symbol}(host);
const api = prismBridge(host.shadowRoot, ${n}, defaults);
host.setProps = api.update;
window.addEventListener('pagehide', event => {
  if (!event.persisted) { api.destroy(); dispose(); }
});
  </script>
</body>
</html>
`}
 }
 root.innerHTML=`<style>
 :host{display:block;--ink:var(--prism-code-ink,#f5f6fa);--dim:var(--prism-code-dim,#b3b9c5);--line:var(--prism-code-line,#ffffff26);--surface:var(--prism-code-surface,#12141b);--accent:var(--prism-code-accent,#8cf7d6);font:14px/1.5 system-ui,sans-serif;container-type:inline-size;color:var(--ink)}
 *{box-sizing:border-box} [hidden]{display:none!important}
 button,select,a{cursor:pointer;color:inherit;text-decoration:none;font:inherit;border:1px solid var(--line);padding:0 14px;border-radius:11px;background:transparent;display:inline-flex;gap:7px;align-items:center;justify-content:center;min-height:42px;white-space:nowrap;touch-action:manipulation}
 button:hover,a:hover{background:var(--line)}:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
 .toolbar,.formats,.bar,.actions,.meta{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
 .toolbar{border-block:1px solid var(--line);padding:14px 0;margin-bottom:14px}
 .formats{flex-wrap:nowrap;padding:3px;background:color-mix(in srgb,var(--dim) 9%,transparent);gap:1px;border-radius:12px}
 .formats button{color:var(--dim);border:0;min-height:38px;border-radius:9px;padding:0 13px;font-weight:600}
 button[aria-pressed=true]{background:var(--surface);color:var(--ink);box-shadow:0 0 0 1px var(--line)}
 .toolbar .actions,.meta a,.bar button{margin-left:auto}
 .copy{background:#8cf7d6;color:#062a22;font-weight:650;border-color:transparent}
 .copy:hover{background:#a8ffe6}
 .meta{margin:14px 0 6px;color:var(--dim);font-size:13px}.meta a{min-height:36px}
 .tip{font-size:13px;color:var(--dim);margin:8px 0 0;line-height:1.6}
 #open-code{position:fixed;bottom:max(10px,env(safe-area-inset-bottom));right:12px;z-index:20;color:#c0ffeb;background:#0f1b1cf5;border-color:#649487;box-shadow:0 5px 28px #0003}
 dialog{width:min(800px,94vw);max-height:92dvh;overflow:auto;padding:clamp(14px,3vw,26px);color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:20px;margin:auto}
 dialog::backdrop{background:#000a;backdrop-filter:blur(5px)}
 .bar{flex-wrap:nowrap;margin-bottom:16px}.bar strong{font-size:18px}.bar button{font-size:22px;width:42px;flex:none}
 select{background:var(--surface);max-width:78%;color:var(--ink)}
 textarea{resize:vertical;border:1px solid var(--line);background:#080b10;color:#c4efd9;font:13px/1.65 Consolas,monospace;white-space:pre;tab-size:2;border-radius:12px;display:block;width:100%;height:min(45dvh,385px);padding:14px}
 #status{color:var(--accent);font-weight:600}
 .actions{justify-content:end}
 #floating{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--surface);padding:12px 20px;border-radius:18px;z-index:30;box-shadow:0 8px 30px #0003;white-space:nowrap}
 #floating:empty{display:none}
 #open-code{font-size:13px;min-height:40px;line-height:1}
 @container(max-width:545px){.toolbar .formats,.toolbar .actions{width:100%}.toolbar button{flex:1;padding-inline:6px;font-size:13px}}
 @media(max-width:560px){dialog .formats,dialog .actions{width:100%}dialog .formats button,.actions button{flex:1;font-size:13px;padding-inline:6px}.meta{gap:4px}.meta a{padding:0 8px}.bar strong{font-size:16px}}
 </style>
 <button id="open-code" type="button" aria-haspopup="dialog"></button>
 <div id="inline"></div><div role="status" id="floating"></div>
 <dialog aria-labelledby="heading">
  <div class="bar"><strong id="heading"></strong><select id="choose"></select><button type="button" id="close">×</button></div>
  <div id="options"></div>
  <div class="meta"><span id="file"></span><a id="download"></a></div>
  <textarea id="body" spellcheck="false" autocapitalize="off" wrap="off" readonly></textarea>
  <div class="tip" id="tip"></div>
  <div class="actions"><span id="status" role="status"></span><button type="button" id="select"></button></div>
 </dialog>`;
 const modal=$('dialog'),area=$('textarea'),picker=$('#choose');
 const formats=()=>'<div class="formats" role="group">'+kinds.map(key=>'<button type="button" data-format="'+key+'"></button>').join('')+'</div>';
 const icon='<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M4 13H3V3h10v1"/></svg>';
 const copy='<button class="copy" type="button">'+icon+'<span></span></button>';
 if(!standalone)$('#inline').innerHTML='<div class="toolbar">'+formats()+'<div class="actions"><button type="button" id="preview" aria-haspopup="dialog"></button>'+copy+'</div></div>';
 $('#options').innerHTML=formats();
 modal.querySelector('.actions').insertAdjacentHTML('beforeend',copy);
 $('#open-code').hidden=!standalone;
 if(page==='dock')$('#open-code').style.bottom='max(92px,12vh)';
 if(page==='immersive')$('#open-code').style.bottom='max(193px,24vh)';
 if(page==='premium'){Object.assign($('#open-code').style,{position:'static',display:'flex',margin:'18px auto',width:'min(100%,920px)'})}
 picker.hidden=page==='premium'||!standalone||lo===hi;
 let blobURL,timer,revision=0;
// 调参不会重建当前示例。分别保存每个示例的会话值。
 const edits=new Map();
 let bridge,activeFrame;
 const initial=n=>({accent:null,radius:null,hue:0,saturation:100,duration:180,...([21,24,25].includes(n)?{damping:n===21?22:n===24?14:20,stiffness:n===21?290:n===24?240:230}:{}),...(n===25?{strength:100}:{})});
 const settings=new Map()
 function attach(scene,n){
  if(!scene||scene.dataset.listen)return
  scene.dataset.listen='1'
  const read=()=>{
   if(!scene.prismOptions)return
   settings.set(n,{...scene.prismOptions})
   if(number===n)host.dataset.custom=JSON.stringify(settings.get(n))
   revision++
  }
  scene.addEventListener('prism-tuned',read)
  if(settings.has(n))scene.prismSet?.(settings.get(n))
  read()
 }
 if(standalone&&page==='premium')attach(document.getElementById('premium'),number)
 const tuned=n=>n>=43?{motion:settings.get(n)||{}}:({...initial(n),...edits.get(n)});
 const fields=[
  ['strength','Magnet force','磁吸强度',0,180,5,'%'],
  ['stiffness','Spring','弹簧刚度',80,480,10,''],
  ['damping','Damping','阻尼',6,42,1,''],
  ['hue','Hue shift','色相偏移',-180,180,1,'°'],
  ['saturation','Saturation','饱和度',0,160,5,'%'],
  ['radius','Corners','控件圆角',0,52,1,'px'],
  ['duration','Tap feedback','点按反馈',0,650,10,'ms']
 ];
 function bind(frame){
  if(!frame?.contentDocument?.body||frame!==document.querySelector('#screen iframe'))return;
  if(activeFrame!==frame){
   bridge?.destroy();
   activeFrame=frame;bridge=null
   if(number>=43){attach(frame.contentDocument.getElementById('premium'),number);return}
   bridge=prismBridge(frame.contentDocument,number,{})
  }
  bridge?.update({theme:tuned(number)})
 }
 function paint(){
  $('.tune').hidden=number>=43
  if(number>=43){host.dataset.custom=JSON.stringify(settings.get(number)||{});return}
  const values=tuned(number);
  const custom=edits.has(number);
  $('#reset').disabled=!custom;
  $('#custom').textContent=custom?t('Edited','已自定义'):t('Original','原版');
  for(const el of root.querySelectorAll('[data-knob]')){
   const key=el.dataset.knob;
   const value=values[key];
   el.closest('label').hidden=value===undefined;
   el.value=value??(key==='accent'?'#8cf7d6':0);
   const label=value==null?t('Auto','自动'):String(value)+(el.dataset.unit||'');
   el.closest('label').querySelector('output').textContent=label;
   if(el.type==='range')el.setAttribute('aria-valuetext',label)
  }
  root.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.color===values.accent));
  if(bridge&&activeFrame===document.querySelector('#screen iframe'))bridge.update({theme:values});
  host.dataset.custom=custom?JSON.stringify(edits.get(number)):''
 }
 function adjust(key,value){
  edits.set(number,{...edits.get(number),[key]:value});
  revision++;
  $('#floating').textContent='';
  paint()
 }
 if(isSite){
  const style=document.createElement('style');
  style.textContent=[
   '.tune{border:1px solid var(--line);border-radius:16px;margin:4px 0 14px;background:linear-gradient(110deg,color-mix(in srgb,var(--accent) 5%,transparent),transparent);padding:0 16px}',
   '.top,.swatches,.knobs label{display:flex;align-items:center;gap:10px}.top{min-height:54px}.top svg{color:var(--accent)}.top small{color:var(--dim)}',
   '#reset{margin-left:auto;font-size:13px;padding:0 6px;border:0;min-height:40px}#reset:disabled{opacity:.45;cursor:default}',
   '.knobs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 24px;padding:10px 0 16px}.knobs label{flex-wrap:wrap;gap:1px 6px;font-size:13px}',
   'output{margin-left:auto;color:var(--accent);font:12px ui-monospace,monospace}.knobs input{width:100%;height:30px;margin:0;accent-color:var(--accent);cursor:pointer}',
   '.swatches{flex-wrap:wrap;gap:4px;border-top:1px solid var(--line);padding:10px 0}.swatches label{display:flex;align-items:center;gap:10px;margin-right:auto;font-size:13px}.swatches input{width:38px;height:32px;cursor:pointer;border:0;background:transparent}',
   '.swatches button{border:0;padding:0;width:36px;height:38px;min-height:38px}.swatches button::after{content:"";border-radius:50%;width:20px;height:20px;background:var(--tone);box-shadow:0 0 0 1px var(--line)}.swatches button[aria-pressed=true]::after{outline:2px solid var(--ink);outline-offset:3px}',
   '@container(max-width:430px){.tune{padding:0 10px}.swatches label{width:100%}.knobs{gap:8px 14px}.top{gap:6px}.knobs label{font-size:12px}.top small{font-size:10px}.swatches button{width:40px}}'
  ].join('');
  root.append(style);
  const panel=document.createElement('section');
  panel.className='tune';
  panel.innerHTML='<div class="top"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 5h4m4 0h8M1 13h8m4 0h4"/><circle cx="7" cy="5" r="2"/><circle cx="11" cy="13" r="2"/></svg><strong id="tuneTitle"></strong><small id="custom"></small><button type="button" id="reset"></button></div><div class="swatches"><label><span id="accentLabel"></span><input type="color" data-knob="accent"><output></output></label>'+['#8cf7d6','#84c4ff','#c5a6ff','#ff91a5','#ffbc73'].map(c=>'<button type="button" style="--tone:'+c+'" data-color="'+c+'"></button>').join('')+'</div><div class="knobs">'+fields.map(([key,en,cn,min,max,step,u])=>'<label><span></span><output></output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" data-knob="'+key+'" data-unit="'+u+'"></label>').join('')+'</div>';
  $('#inline').prepend(panel);
  for(const el of root.querySelectorAll('[data-knob]'))el.oninput=()=>adjust(el.dataset.knob,el.type==='color'?el.value:+el.value);
  for(const b of root.querySelectorAll('[data-color]'))b.onclick=()=>adjust('accent',b.dataset.color);
  $('#reset').onclick=()=>{edits.delete(number);revision++;paint()};
  host.addEventListener('prism-ready',e=>bind(e.detail));
  const frame=document.querySelector('#screen iframe');
  if(frame?.dataset.ready)queueMicrotask(()=>bind(frame))
 }
 function tuneLabels(){
  if(!isSite)return;
  $('#tuneTitle').textContent=t('Live controls','实时调参');
  $('#reset').textContent=t('↺ Reset','↺ 重置');
  $('#accentLabel').textContent=t('Accent','主题色');
  for(const [key,en,cn] of fields){
   const el=$('[data-knob="'+key+'"]');
   el.ariaLabel=t(en,cn);el.closest('label').querySelector('span').textContent=t(en,cn)
  }
  for(const b of root.querySelectorAll('[data-color]'))b.ariaLabel=t('Use ','使用 ')+b.dataset.color;
  paint()
 }

 function render(){
  tuneLabels();
  revision++;$('#status').textContent='';$('#floating').textContent='';
  $('#open-code').textContent=t('‹/› Code','‹/› 代码');
  $('#heading').textContent=picker.hidden?pad(number)+' · '+data.names[number-1][zh()?1:0]:t('Code','代码');
  $('#close').ariaLabel=t('Close','关闭');picker.ariaLabel=t('Choose demo','选择交互');
  if(!picker.hidden){
   picker.replaceChildren();
   for(let i=lo;i<=hi;i++)picker.add(new Option(pad(i)+' · '+data.names[i-1][zh()?1:0],i));
   picker.value=number
  }
  root.querySelectorAll('.formats').forEach(el=>el.ariaLabel=t('Code format','代码格式'));
  root.querySelectorAll('[data-format]').forEach(b=>{
   const key=b.dataset.format;
   b.textContent=key==='react'?'React':key==='vue'?'Vue':t('Vanilla JS','原生 JS');
   b.setAttribute('aria-pressed',key===kind)
  });
  root.querySelectorAll('.copy span').forEach(el=>el.textContent=t('Copy code','复制代码'));
  if(!standalone)$('#preview').textContent=t('Preview code','查看代码');
  $('#select').textContent=t('Select all','全选');
  $('#download').textContent=t('Download ↓','下载文件 ↓');
  if(!modal.open)return;
  const {code,file}=pack(number,kind,zh());
  area.value=code;area.scrollTop=area.scrollLeft=0;area.ariaLabel=file;
  $('#file').textContent=file+' · '+code.split('\n').length+t(' lines',' 行');
  if(blobURL)URL.revokeObjectURL(blobURL);
  blobURL=URL.createObjectURL(new Blob([code],{type:'text/plain;charset=utf-8'}));
  $('#download').href=blobURL;$('#download').download=file;
  $('#tip').textContent=kind==='js'?t('Save as '+file+' and open in your browser. Works offline.','保存为 '+file+'，用浏览器打开即可离线运行。'):t('Save as '+file+' in your '+(kind==='react'?'React':'Vue 3')+' project, import Prism'+number+' and render <Prism'+number+' />.', '在 '+(kind==='react'?'React':'Vue 3')+' 项目中保存为 '+file+'，导入后使用 <Prism'+number+' />。')
  if(kind!=='js'){
   $('#tip').textContent+=t(' Use theme, disabled, busy and '+(kind==='react'?'onAction':'@action')+'.',' 支持 theme、disabled、busy 和 '+(kind==='react'?'onAction':'@action')+'。');
   if(number===21||number===25)$('#tip').textContent+=t(' Use compact for the control alone. Bind '+(kind==='react'?'checked + onCheckedChange':'v-model:checked')+' and pass commit to save asynchronously.',' 传 compact 仅显示控件，用 '+(kind==='react'?'checked + onCheckedChange':'v-model:checked')+' 绑定状态，传 commit 异步保存。')
  }
 }
 function choose(n){if(Number.isInteger(n)&&n>=lo&&n<=hi){number=n;render()}}
 function show(){
  if(!modal.open)modal.showModal();
  render()
 }
 function select(){area.focus();area.select();area.setSelectionRange(0,area.value.length)}
 async function copyNow(){
  const {code,file}=pack(number,kind,zh()),version=revision;
  try{await navigator.clipboard.writeText(code)}
  catch{
   if(version!==revision)return;
   show();select();$('#status').textContent=t('Selected. Copy manually or download.','代码已选中，请手动复制或下载。');return
  }
  if(version!==revision)return;
  const status=modal.open?$('#status'):$('#floating');
  status.textContent=t('Copied ','已复制 ')+file;
  clearTimeout(timer);timer=setTimeout(()=>status.textContent='',2100)
 }
 root.querySelectorAll('.copy').forEach(b=>b.onclick=copyNow);
 root.querySelectorAll('[data-format]').forEach(b=>b.onclick=()=>{
  kind=b.dataset.format;try{localStorage.setItem('prism.format',kind)}catch{/* 仅在本次使用 */}render()
 });
 $('#select').onclick=select;picker.onchange=()=>choose(Number(picker.value));
 $('#close').onclick=()=>modal.close();
 modal.onclose=()=>{if(blobURL)URL.revokeObjectURL(blobURL);blobURL=null;area.value='';revision++};
 if(standalone){
  const all=selector=>[...document.querySelectorAll(selector)];
  const locations=page==='studio'?all('prism-demo'):page==='motion'?all('article'):[];
  function activate(id){
   if(page==='lab')all('nav button')[id-1]?.click();
   if(page==='immersive')all('nav button')[[0,1,1,2,0,1,3,3][id-29]]?.click();
   if(page==='motion'&&id>=26)all('#modes button')[id-26]?.click();
   const card=locations[id-lo]||(page==='motion'&&id>=26?document.querySelector('.frame'):null);
   if(card)card.scrollIntoView({block:'center',behavior:'instant'})
  }
  if(requested===number)activate(number);
  // 跟随实际操作过的卡片，不用相邻卡片的屏幕位置来猜测目标。
  function follow(e){
   if(modal.open||e.composedPath().includes(host))return;
   const index=locations.findIndex(card=>e.composedPath().includes(card));
   if(index>=0)number=index+lo;
   if(page==='motion'&&e.target.closest('#modes,.frame')){
    const mode=all('#modes button').findIndex(b=>b.ariaPressed==='true');
    if(mode>=0)number=26+mode
   }
  }
  document.addEventListener('click',follow);
  document.addEventListener('focusin',follow);
  document.addEventListener('pointerdown',follow);
  $('#open-code').onclick=()=>{
   if(page==='lab')choose(all('nav button').findIndex(b=>b.ariaPressed==='true')+1);
   show()
  };
 }else{
  $('#preview').onclick=show;
  host.addEventListener('prism-select',e=>choose(e.detail));
  choose(Number(host.dataset.demo))
 }
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 render()
 }
})();
