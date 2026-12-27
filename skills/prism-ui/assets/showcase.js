/* 同一场景按进度重绘。手动偏移叠加到章节轨道上，滚动不会抢走视角。 */
(()=>{
 'use strict';
 const $=s=>document.querySelector(s),M=window.PrismImmersive;
 const canvas=$('#optic'),stage=$('#stage'),diagram=$('#diagram');
 const steps=[
  ['镜身轮廓','向下滚动，逐层探索镜头。也可以直接选择上方章节。',-.64,-.42,0,1.01],
  ['刻度与滚花','转到镜身侧面，观察调焦环的细密纹路。拖动光向滑块，看看反光如何变化。',-1.36,-.15,0,1.23],
  ['镜组拆解','前环、前镜片、调焦环、后镜片与卡口沿光轴展开。向上滚动即可重新组装。',-1.03,-.48,1,.96],
  ['材质调校','切换镜身颜色，调节光照方向。拖动镜头查看背面，按 ↺ 恢复初始设置。',-.29,-.24,0,1.14]
 ];
 const tones=[[.178,.19,.202],[.75,.764,.772],[.265,.356,.287]];
 const tabs=[...document.querySelectorAll('nav button')],chips=[...document.querySelectorAll('.swatches button')];
 const zoom=$('#zoom'),light=$('#light'),reduce=matchMedia('(prefers-reduced-motion:reduce)'),short=matchMedia('(max-height:540px)');
 let gl=null,renderer=null,frame=0,visible=true,dead=false;
 let idx=-1,yaw=0,pitch=0,mat=0,view=steps[0].slice(2);
 function schedule(){if(!frame&&visible&&!document.hidden&&!dead)frame=requestAnimationFrame(draw)}
 function draw(){
  frame=0;if(dead||!visible||document.hidden)return;
  const [az,el,gap,magnify]=view;
  const w=stage.clientWidth,h=stage.clientHeight;
  if(w<1||h<1)return;
  if(renderer){
   const ratio=Math.min(devicePixelRatio||1,2,1800/Math.max(w,h));
   const width=Math.round(w*ratio),height=Math.round(h*ratio);
   if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
   renderer.draw({yaw:az+yaw,pitch:el+pitch,explode:gap,zoom:magnify*zoom.valueAsNumber/100,color:tones[mat],angle:light.valueAsNumber*Math.PI/180})
  }else{
   for(const g of diagram.querySelectorAll('[data-k]'))g.setAttribute('transform','translate('+(Number(g.dataset.k)*95*gap)+' 0)');
   $('#diagramParts').setAttribute('transform','scale('+zoom.valueAsNumber/100+')');
   $('#alloy stop:nth-child(2)').setAttribute('stop-color',['#777c80','#e5e5e2','#89a68a'][mat])
  }
 }
 function describe(){
  const fixed=reduce.matches||short.matches;
  $('#cue').textContent=fixed?'点击选章':'向下滚动　↓';
  const text=steps[idx][1];
  $('#desc').textContent=!renderer?'当前使用二维结构示意图。可切换章节、颜色和缩放，旋转及调光不可用。':
   fixed&&idx===0?'点击章节按钮探索镜头。拖动画面旋转，或使用下方的方向按钮。':
   fixed&&idx===2?'五个部件沿光轴展开。选择其他章节即可重新组装。':text;
  if(idx===3&&!fixed)$('#cue').textContent='浏览更多　↓'
 }
 function availability(ready){
  canvas.hidden=!ready;diagram.toggleAttribute('hidden',ready);light.disabled=$('#left').disabled=$('#right').disabled=!ready;
  $('#hint').textContent=ready?'↔　拖动旋转　·　方向键微调':'二维结构示意　/　WebGL 不可用';
  if(idx>=0)describe();schedule()
 }
 function init(){
  try{
   gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});
   if(gl)renderer=window.PrismOptic.build(gl)
  }catch(error){console.warn('三维视图初始化失败，使用结构示意图',error);renderer=null}
  availability(!!renderer)
 }
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();renderer=null;availability(false)});
 canvas.addEventListener('webglcontextrestored',init);
 init();
 const orbit=M.orbit(canvas,(a,b)=>{yaw=a;pitch=b;schedule()});
 function swatch(i){
  mat=i;chips.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));$('#finish').textContent=chips[i].getAttribute('aria-label');schedule()
 }
 chips.forEach((b,i)=>b.onclick=()=>swatch(i));
 function values(){
  zoom.nextElementSibling.textContent=zoom.value+'%';light.nextElementSibling.textContent=light.value+'°';schedule()
 }
 zoom.oninput=light.oninput=values;
 $('#left').onclick=()=>orbit.turn(-.4);$('#right').onclick=()=>orbit.turn(.4);
 $('#reset').onclick=()=>{orbit.reset();swatch(0);zoom.value='100';light.value='-42';values()};
 let lastIndex=-1,lastReduced,lastShort;
 const story=M.story($('#journey'),$('#pin'),{count:steps.length,render({progress,index,from,to,mix,reduced}){
  view=steps[from].slice(2).map((v,k)=>v+(steps[to][k+2]-v)*mix);
  if(index!==idx){
   idx=index;$('#title').textContent=steps[idx][0];$('#number').textContent='0'+(idx+1)+' / 04';
   $('#next').textContent=idx===3?'回到开头　↑':'下一章　→';
   tabs.forEach((b,i)=>i===idx?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))
  }
  if(idx!==lastIndex || reduced!==lastReduced || short.matches!==lastShort){describe();lastIndex=idx;lastReduced=reduced;lastShort=short.matches}
  const depth=reduced||short.matches?0:progress;
  stage.style.setProperty('--drift',-depth*44+'px');stage.style.setProperty('--offset',depth*94+'px');
  $('#fill').style.transform='scaleX('+progress+')';schedule()
 }});
 tabs.forEach((b,i)=>b.onclick=()=>story.go(i));$('#next').onclick=()=>story.go((idx+1)%steps.length);
 const ro=new ResizeObserver(schedule);ro.observe(stage);
 const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)schedule()});io.observe(stage);
 document.addEventListener('visibilitychange',schedule);
 window.addEventListener('pagehide',e=>{
  if(e.persisted)return;
  dead=true;cancelAnimationFrame(frame);io.disconnect();ro.disconnect();orbit.destroy();story.destroy();renderer?.dispose();
  document.removeEventListener('visibilitychange',schedule)
 });
})();
