/* 只增强交互方式，价格、报表与座位约束由 core.js 处理。 */
'use strict';
const motion=window.PrismMotion;
if(site!=='relay'){
 const panel=$('dialog');
 function reveal(){
  panel.showModal();
  if(!motion.reduced)panel.animate([{opacity:.15,transform:'translateY(30px) scale(.96)'},{opacity:1,transform:'none'}],{duration:310,easing:'cubic-bezier(.2,.8,.28,1)'})
 }
 $('.close').onclick=()=>panel.close();
 panel.addEventListener('click',e=>{if(e.target.id==='clear')panel.close()});
 form.addEventListener('submit',()=>{if($('#summary').textContent)reveal()});
 if(site==='fold'){
  const photo=$('#photo'),qty=$('#qty');
  photo.onclick=e=>{
   const active=photo.getAttribute('aria-pressed')==='true';
   const r=photo.getBoundingClientRect();
   photo.style.setProperty('--pos',e.detail?((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%':'50% 50%');
   photo.setAttribute('aria-pressed',!active);photo.querySelector('span').textContent=active?'＋':'−'
  };
  const bag=$('#bag'),bounce=motion.spring(value=>bag.style.transform='scale('+value+')',{initial:1});
  function count(){
   bag.textContent='购物袋 ('+[...cart.values()].reduce((s,i)=>s+i.qty,0)+')';bounce.to(1,3.8)
  }
  form.addEventListener('submit',count);
  $('#clear').addEventListener('click',count);
  bag.onclick=()=>{if(!cart.size)summary('还没有添加咖啡。');$('#clear').hidden=!cart.size;reveal()};
  for(const delta of [-1,1]){
   const b=document.createElement('button');b.type='button';b.ariaLabel=delta===1?'增加数量':'减少数量';b.textContent=delta===1?'＋':'−';
   qty.insertAdjacentElement(delta===1?'afterend':'beforebegin',b);
   b.onclick=()=>{qty.selectedIndex=motion.clamp(qty.selectedIndex+delta,0,8);qty.dispatchEvent(new Event('change',{bubbles:true}))};
   const sync=()=>b.disabled=qty.selectedIndex===(delta===1?8:0);qty.addEventListener('change',sync);sync()
  }
 }
 if(site==='vela'){
   const image=$('.retreat img');
   function drift(){image.style.transform=motion.reduced?'none':'translateY('+Math.min(scrollY*.22,220)+'px)'}
   window.addEventListener('scroll',drift,{passive:true});
   matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',drift);
   $('#clear').addEventListener('click',()=>requestAnimationFrame(()=>$('#date').focus()))
 }
 if(site==='phase'){
   const art=$('#pulse');
   art.innerHTML=Array.from({length:47},(_,i)=>'<ellipse rx="136" ry="57" fill="none" stroke="currentColor" stroke-width="2.3" transform="translate('+(i-23)*4+' '+Math.sin(i*.14)*46+') rotate('+(i*3-50)+')"/>').join('');
   const swing=motion.spring(angle=>art.style.transform='rotate('+angle+'deg)');
   $('.poster').onpointermove=e=>{if(!motion.reduced)swing.to((e.clientX/e.currentTarget.clientWidth-.6)*18)};
   $('.poster').onpointerleave=()=>swing.to(0);
   $('#pair').onclick=()=>{
    const options=[];
    for(const row of 'ABCDEF')for(const n of [5,4,6,3,7,2,8,1,9])if(!sold.has(row+n)&&!sold.has(row+(n+1)))options.push([row+n,row+(n+1)]);
    const i=options.findIndex(pair=>pair.every(id=>chosen.has(id)));chosen.clear();
    for(const id of options[(i+1)%options.length])chosen.add(id);
    summary('');redraw()
   }
   $('#seats').addEventListener('click',e=>{
    if(!motion.reduced&&e.target.matches('button'))e.target.animate([{transform:'scale(.8)'},{transform:'scale(1.11)'},{transform:'scale(1)'}],{duration:270})
   })
 }
}else{
 const day=$('#day'),graph=$('#graph'),table=$('tbody');
 let desc=true;
 graph.setAttribute('preserveAspectRatio','none');
 function focusDay(i){
  day.value=i;day.dispatchEvent(new Event('input'))
 }
 day.addEventListener('input',()=>{
  for(const row of table.rows)Number(row.dataset.i)===num('#day')?row.setAttribute('aria-current','date'):row.removeAttribute('aria-current');
 });
 function report(){
   const data=dataset();
   $('#periodText').textContent=data[0].date+' – '+data.at(-1).date;
   $('#ticks').innerHTML=Array.from({length:4},(_,i)=>'<span>'+data[Math.round(i*(data.length-1)/3)].date+'</span>').join('');
   const lines=data.map((d,i)=>'<tr data-i="'+i+'"><td><button type="button">'+d.date+'</button></td><td>'+money(d.sales)+'</td><td>'+d.orders+'</td></tr>');
   table.innerHTML=(desc?lines.reverse():lines).join('');
   [...$('#stats').children].forEach((item,j)=>{
    item.querySelector('svg')?.remove();
    const vals=data.map(d=>[d.sales,d.orders,d.sales/d.orders][j]),lo=Math.min(...vals),hi=Math.max(...vals);
    item.insertAdjacentHTML('beforeend','<svg viewBox="0 0 100 36" aria-hidden="true"><polyline stroke="currentColor" stroke-width="1.8" fill="none" points="'+vals.map((v,i)=>[i*99/(vals.length-1),33-(v-lo)*29/(hi-lo)].join(',')).join(' ')+'"/></svg>')
   });focusDay(num('#day'))
 }
 graph.onpointermove=graph.onclick=e=>{
  if(e.pointerType==='touch'&&e.type==='pointermove'&&!e.buttons)return;
  const box=graph.getBoundingClientRect();focusDay(Math.round((e.clientX-box.left)/box.width*Number(day.max)))
 };
 table.onclick=e=>{const row=e.target.closest('tr');if(row)focusDay(row.dataset.i)};
 $('#sort').onclick=()=>{desc=!desc;$('#sort').textContent=desc?'日期 ↓':'日期 ↑';report()};
 form.addEventListener('change',e=>{if(e.target!==day)report()});report()
}
