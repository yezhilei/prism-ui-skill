/* 原生滚动与轨道手势。每个实例独立管理观察器、事件及动画帧。 */
(()=>{
 'use strict';
 if(window.PrismImmersive)return;
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 // 只读原生滚动位置，无滚轮拦截。减少动态效果时允许按钮离散选章。
 function story(root,sticky,{count,render}){
  if(!Number.isInteger(count)||count<2)throw new RangeError('至少需要两章');
  let raf=0,last=0,alive=true,manual=0;
  const controller=new AbortController(),signal=controller.signal;
  function renderNow(){
   raf=0;if(!alive||document.hidden)return;
   const rect=root.getBoundingClientRect(),range=rect.height-sticky.offsetHeight;
   const pos=range>1&&!reduce.matches?clamp(-rect.top/range)*(count-1):manual;
   const index=Math.round(pos),a=Math.min(Math.floor(pos),count-2),t=pos-a;
   last=pos;manual=index;
   render({progress:pos/(count-1),index,from:a,to:a+1,mix:t*t*(3-2*t),reduced:reduce.matches})
  }
  function update(){if(alive&&!raf)raf=requestAnimationFrame(renderNow)}
  function go(n){
   if(!Number.isFinite(n)||!alive)return;
   manual=clamp(Math.round(n),0,count-1);
   const rect=root.getBoundingClientRect(),range=rect.height-sticky.offsetHeight;
   if(reduce.matches||range<=1){update();return}
   window.scrollTo({top:window.scrollY+rect.top+range*manual/(count-1),behavior:'smooth'})
  }
  const ro=new ResizeObserver(update);ro.observe(root);ro.observe(sticky);
  for(const name of ['scroll','resize','pageshow'])window.addEventListener(name,update,{passive:true,signal});
  reduce.addEventListener('change',update,{signal});
  document.addEventListener('visibilitychange',update,{signal});
  renderNow();
  return {go,update,get position(){return last},destroy(){alive=false;controller.abort();ro.disconnect();cancelAnimationFrame(raf)}}
 }
 // 水平触控拖动旋转，纵向滑动保留页面滚动。键盘和外部控件可复用 turn。
 function orbit(el,draw){
  const controller=new AbortController(),signal=controller.signal;
  let yaw=0,pitch=0,p=null;
  function turn(dx,dy=0){yaw=(yaw+dx)%(Math.PI*2);pitch=clamp(pitch+dy,-1.5,1.5);draw(yaw,pitch)}
  function reset(){yaw=pitch=0;turn(0)}
  function end(e){
   if(!p||(e.pointerId!=null&&e.pointerId!==p.id))return;
   const id=p.id;p=null;
   if(el.hasPointerCapture(id))el.releasePointerCapture(id);
   el.removeAttribute('data-dragging')
  }
  el.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||p)return;
   p={x:e.clientX,y:e.clientY,id:e.pointerId};el.setPointerCapture(p.id);el.setAttribute('data-dragging','')
  },{signal});
  el.addEventListener('pointermove',e=>{
   if(p?.id!==e.pointerId)return;
   const scale=Math.PI/Math.max(160,el.clientWidth*.62);
   turn((e.clientX-p.x)*scale,e.pointerType==='touch'?0:(e.clientY-p.y)*scale);
   p.x=e.clientX;p.y=e.clientY
  },{signal});
  for(const type of ['pointercancel','lostpointercapture','pointerup'])el.addEventListener(type,end,{signal});
  window.addEventListener('blur',end,{signal});
  el.addEventListener('keydown',e=>{
   const map={ArrowRight:[.22,0],ArrowLeft:[-.22,0],ArrowUp:[0,-.18],ArrowDown:[0,.18]};
   if(e.key==='Home'){e.preventDefault();reset()}
   else if(Object.hasOwn(map,e.key)){e.preventDefault();turn(...map[e.key])}
  },{signal});
  return {turn,reset,destroy(){end({});controller.abort()}}
 }
 window.PrismImmersive={story,orbit,clamp};
})();
