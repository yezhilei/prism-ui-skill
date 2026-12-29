// 官网站点和下载包共用同一份源代码。剪贴板 API 必须在用户点击时调用。
(() => {
 'use strict';
 const data=window.PrismRecipes;
 if(!data)return;
 const isSite=!!document.getElementById('prism-code');
 if(!isSite&&self!==top)return;
 const standalone=!isSite;
 const host=document.getElementById('prism-code')||document.createElement('div');
 if(standalone){host.id='prism-code';document.body.append(host)}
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
 const limits={lab:[1,12],studio:[13,20],motion:[21,28],immersive:[29,36],dock:[1,1],tactile:[37,42]};
 const [lo,hi]=standalone?limits[page]||[1,42]:[1,42];
 const requested=Number(new URL(location.href).searchParams.get('demo'));
 let number=Number.isInteger(requested)&&requested>=lo&&requested<=hi?requested:lo;
 function pack(n,type,cn){
  const title=data.names[n-1][cn?1:0], symbol='Prism'+n;
  const content=data.items[n-1][cn?1:0].map(i=>data.lines[i]).join('\n');
  const license='/*\n'+data.license+'\n*/';
  const notice='// Prism UI · '+pad(n)+' · '+title+'\n';
  const core=notice+content+'\n'+license+'\n';
  if(type==='react')return {file:symbol+'.jsx',code:`'use client';

import * as React from 'react';

export default function ${symbol}() {
  const host = React.useRef(null);
  React.useEffect(() => mount${symbol}(host.current), []);
  return <div ref={host} lang="${cn?'zh-CN':'en'}" />;
}

${core}`};
  if(type==='vue')return {file:symbol+'.vue',code:`<template>
  <div ref="host" lang="${cn?'zh-CN':'en'}"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

const host = ref(null);
let dispose;
onMounted(() => { dispose = mount${symbol}(host.value); });
onBeforeUnmount(() => dispose?.());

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
const dispose = mount${symbol}(document.getElementById('prism-${n}'));
window.addEventListener('pagehide', event => {
  if (!event.persisted) dispose();
});

${core}  </script>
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
 picker.hidden=!standalone||lo===hi;
 let blobURL,timer,revision=0;
 function render(){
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
})();
