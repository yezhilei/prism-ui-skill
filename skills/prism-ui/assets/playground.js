/* 本地演示。画廊使用同一文档内的哈希地址，物理控件使用独立工具。 */
(()=>{
'use strict';
const M=window.PrismMotion,$=s=>document.querySelector(s);
const cleanup=[];
function track(x){cleanup.push(x.destroy||x);return x}
function observe(el,fn){const ro=new ResizeObserver(fn);ro.observe(el);cleanup.push(()=>ro.disconnect())}
function listen(el,type,fn){el.addEventListener(type,fn);cleanup.push(()=>el.removeEventListener(type,fn))}
// 21. 触摸不接管纵向滚动，状态与弹簧的位置分开。
{
 const el=$('#spring'),knob=el.firstElementChild;
 const axis=track(M.spring(x=>knob.style.transform='translateX('+x+'px)',{control:el,stiffness:290,damping:22}));
 let on=false,base=0,moved=false;
 const max=()=>el.clientWidth-78;
 function set(next,speed=0){on=next;knob.textContent=on?'ON':'OFF';el.setAttribute('aria-checked',on);axis.to(on?max():0,speed)}
 el.prismSet=value=>{if(on!==value)set(value)};
 function request(next,speed){
  if(next!==on&&!el.disabled)el.prismRequest?.(next);
  set(el.prismControl||el.disabled?on:next,speed)
 }
 el.onclick=e=>{if(e.detail&&moved){moved=false;return}request(!on)};
 track(M.drag(el,{start(){base=axis.value;moved=false},move(p){
  if(Math.abs(p.dx)>4)moved=true;
  if(moved)axis.jump(M.clamp(base+p.dx,0,max()))
 },end(p,cancel){if(moved)request(cancel?on:axis.value+p.vx*.08>max()/2,M.clamp(p.vx,-450,450))}}));
 observe(el,()=>axis.jump(on?max():0))
}
// 22. 固定尺寸圆盘，边界碰撞、相互碰撞与拖动投掷。
{
 const box=$('#arena');
 const balls=['#7751f5','#ff7149','#1cae91'].map((color,i)=>{
  const btn=document.createElement('button');box.append(btn);btn.style.setProperty('--ball',color);btn.setAttribute('aria-label',['紫球','橙球','绿球'][i]);
  return {btn,r:25,x:0,y:0,vx:0,vy:0}
 });
 let width,height,grab=null;
 function edge(b){
  for(const [pos,vel,end] of [['x','vx',width],['y','vy',height]]){
   if(b[pos]<b.r){b[pos]=b.r;b[vel]=Math.abs(b[vel])*.83}
   if(b[pos]>end-b.r){b[pos]=end-b.r;b[vel]=-Math.abs(b[vel])*.83}
  }
 }
 function paint(){for(const b of balls)b.btn.style.transform=`translate(${b.x-b.r}px,${b.y-b.r}px)`}
 function solve(){
  for(let k=0;k<4;k++){
   for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++)M.collide(balls[i],balls[j]);
   balls.forEach(edge)
  }
 }
 const sim=track(M.loop(dt=>{
  for(const b of balls){
   b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=Math.exp(-1.75*dt);b.vy*=Math.exp(-1.75*dt)
  }
  solve();return balls.some(b=>Math.hypot(b.vx,b.vy)>2)
 },paint,()=>{solve();for(const b of balls)b.vx=b.vy=0}));
 function resize(){width=box.clientWidth;height=box.clientHeight;balls.forEach((b,i)=>{b.x=width*(.2+.3*i);b.y=height*[.6,.35,.62][i]});sim.settle()}
 resize();observe(box,resize);
 for(const b of balls){
  let x,y,moved=false;
  function impulse(vx,vy){
   if(M.reduced){b.x+=Math.sign(vx)*32;b.y+=Math.sign(vy)*32}
   b.vx=vx;b.vy=vy;sim.start()
  }
  track(M.drag(b.btn,{start(){if(grab)return false;sim.settle();grab=b;x=b.x;y=b.y;moved=false},
   move(p){if(Math.hypot(p.dx,p.dy)>3)moved=true;b.x=M.clamp(x+p.dx,b.r,width-b.r);b.y=M.clamp(y+p.dy,b.r,height-b.r);solve();paint()},
   end(p,cancel){grab=null;if(cancel){sim.settle();return}if(moved){b.vx=p.vx;b.vy=p.vy;sim.start()}}
  }));
  b.btn.onclick=e=>{if(e.detail&&moved)return;impulse(b.x>width/2?-520:520,0)};
  b.btn.onkeydown=e=>{
   const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
   if(dir){e.preventDefault();impulse(dir[0]*480,dir[1]*480)}
  }
 }
}
// 23. 指针速度估计落点，随后先滑行再吸附整数。
{
 const el=$('#reel'),pitch=86;
 let x=12,v=0,goal=x,start=x;
 const nums=Array.from({length:25},(_,i)=>{const n=document.createElement('span');n.setAttribute('aria-hidden','true');n.textContent=('0'+i).slice(-2);el.append(n);return n});
 function paint(){
  el.setAttribute('aria-valuenow',Math.round(x));
  nums.forEach((n,i)=>{const off=i-x;n.hidden=Math.abs(off)>5;if(n.hidden)return;
   n.style.transform=`translate(-50%,-50%) translateX(${off*pitch}px) scale(${Math.max(.57,1-Math.abs(off)*.26)})`;
   n.style.opacity=Math.max(.22,1-Math.abs(off)*.46)
  })
 }
 const runner=track(M.loop(dt=>{
  v+=(95*(goal-x)-19*v)*dt;x+=v*dt;
  if(x<0||x>24){x=M.clamp(x,0,24);v=0}
  return Math.abs(x-goal)>.001||Math.abs(v)>.01
 },paint,()=>{x=goal;v=0}));
 paint();
 track(M.drag(el,{start(){runner.stop();start=x},move(p){x=M.clamp(start-p.dx/pitch,0,24);paint()},
  end(p,cancel){v=cancel||M.reduced?0:-p.vx/pitch;goal=M.clamp(Math.round(cancel?start:x+v*.165),0,24);runner.start()}
 }));
 el.onkeydown=e=>{
  const dest={ArrowLeft:goal-1,ArrowDown:goal-1,ArrowRight:goal+1,ArrowUp:goal+1,Home:0,End:24,PageUp:goal+5,PageDown:goal-5}[e.key];
  if(dest===undefined)return;e.preventDefault();goal=M.clamp(dest,0,24);v=0;runner.start()
 }
}
// 24. 越界位移有上限，按键也能触发同一回弹。
{
 const el=$('#pull'),card=el.firstElementChild;
 const axis=track(M.spring(x=>card.style.transform=`translateX(${x}px) rotate(${x/13}deg)`,{control:el,stiffness:240,damping:14}));
 let moved=false,side=-1;
 track(M.drag(el,{start(){moved=false;axis.jump(0)},move(p){if(Math.abs(p.dx)>4)moved=true;axis.jump(M.rubber(p.dx,el.clientWidth*.24))},end(){axis.to(0)}}));
 el.onclick=e=>{if(e.detail&&moved)return;side*=-1;card.textContent=side>0?'→':'←';if(!M.reduced){axis.jump(side*el.clientWidth*.16);axis.to(0)}}
}
// 25. 只移动内部图形，按钮区域与焦点环固定。
{
 const el=$('#mag'),face=el.firstElementChild;
 let x=0,y=0;
 const draw=()=>face.style.transform=`translate(${x}px,${y}px)`;
 const sx=track(M.spring(v=>{x=v;draw()},{control:el})),sy=track(M.spring(v=>{y=v;draw()},{control:el}));
 function rest(){sx.to(0);sy.to(0)}
 function follow(e){if(M.reduced)return;const r=el.getBoundingClientRect();const force=(el.prismMotion?.strength??100)/100;sx.to(force*M.rubber(e.clientX-r.left-r.width/2,45));sy.to(force*M.rubber(e.clientY-r.top-r.height/2,32))}
 el.onpointermove=el.onpointerdown=follow;el.onpointerleave=el.onpointercancel=el.onblur=rest;
 el.onpointerup=e=>{if(e.pointerType!=='mouse')rest()};
 el.prismSet=value=>{el.setAttribute('aria-pressed',value);face.textContent=value?'♥':'♡'};
 el.onclick=()=>{
  if(el.disabled)return;
  const next=el.getAttribute('aria-pressed')!=='true';
  el.prismRequest?.(next);
  if(!el.prismControl)el.prismSet(next)
 };
 listen(window,'blur',rest);listen(matchMedia('(prefers-reduced-motion: reduce)'),'change',rest)
}
// 26–28. 对同一份数据切换过渡手法，复用封面保持视觉连续性。
const works=[
 ['暮潮','DUSK','层层斜线在暖色天际交叠，像退潮时留在岸上的水纹。','#351123','#ff5d36','#ffe593'],
 ['回声','ECHO','蓝色弧线围绕偏离中心的圆心展开，间距从紧密逐渐变得疏朗。','#0c2254','#2460ff','#93f9ff'],
 ['浮岛','ISLE','半透明的山脊从墨绿过渡到薄荷色，远处的山峰藏在雾里。','#05352f','#00ae87','#e0fb9a']
];
function poster(i){
 const [,title,,shade,mid,light]=works[i];
 let art='';
 if(i===0){
  art=`<circle cx="416" cy="143" r="81" fill="${light}"/>`;
  for(let j=0;j<62;j++)art+=`<path d="M-20 ${320+j*3} Q170 ${-10+j*6} 345 ${213+j*4} T660 ${125+j*7} V550H-20Z" stroke="${light}" stroke-opacity=".65" stroke-width="1.6" fill="url(#tone0)"/>`
 }else if(i===1){
  for(let j=0;j<64;j++)art+=`<ellipse cx="${310+Math.sin(j*.073)*100}" cy="${195+Math.cos(j*.076)*50}" rx="${38+j*6}" ry="${21+j*4}" transform="rotate(${j*1.4-78} 330 210)" stroke="url(#tone1)" stroke-width="4" fill="none"/>`
 }else{
  for(let j=0;j<15;j++)art+=`<path d="M-10 ${240+j*20} C120 ${-120+j*35} 190 ${415+j*22} 340 ${132+j*18} S540 ${238+j*12} 640 ${40+j*26} V510H-10Z" fill="url(#tone2)" stroke="${light}" stroke-width="1.1" transform="translate(0 ${20*Math.sin(j*.7)})"/>`
 }
 return `<span class="poster" aria-hidden="true"><svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice"><defs>
 <linearGradient id="tone${i}" x2=".4" y2="1"><stop stop-color="${light}"/><stop offset=".3" stop-color="${mid}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
 </defs><rect width="600" height="440" fill="${i===1?shade:'url(#tone'+i+')'}"/>${art}
 <text x="300" y="249" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-size="85" font-weight="900" letter-spacing="-5" style="filter:drop-shadow(0 1px 7px #0004)">${title}</text></svg></span>`
}
const stage=$('#stage'),nav=track(M.navigatorFor(stage));
let mode='shared',index=-2;
for(const b of document.querySelectorAll('#modes button'))b.onclick=()=>{
 mode=b.dataset.mode;for(const v of b.parentNode.children)v.setAttribute('aria-pressed',v===b);nav.stop()
};
function route(){
 const next=/^#work-[123]$/.test(location.hash)?Number(location.hash.slice(-1))-1:-1;
 if(next===index)return;
 nav.stop();
 const old=index,first=old===-2,back=next===-1;
 const from=first?null:old===-1?stage.querySelectorAll('.poster')[next]:stage.querySelector('.poster');
 index=next;
 function commit(){
  if(back){
   stage.innerHTML='<div class="covers">'+works.map(([name],i)=>`<button class="cover" data-id="${i}">${poster(i)}<span class="caption">${name}<span>0${i+1} ↗</span></span></button>`).join('')+'</div>';
   const focus=stage.querySelectorAll('.cover')[old];
   return {to:focus?.querySelector('.poster'),focus}
  }
  const [name,title,desc]=works[next];
  stage.innerHTML=`<div class="detail">${poster(next)}<div class="words"><button class="back">← 返回画廊</button><h3 tabindex="-1">${name}</h3><b>0${next+1} / ${title}</b><p>${desc}</p><button class="next" data-id="${(next+1)%3}">下一件作品　→</button></div></div>`;
  return {to:stage.querySelector('.poster'),focus:stage.querySelector('h3'),content:stage.querySelector('.words')}
 }
 function backdrop(){
  const layer=stage.cloneNode(true);
  layer.inert=true;layer.setAttribute('aria-hidden','true');layer.removeAttribute('id');layer.className='previous';layer.style.height=stage.offsetHeight+'px';
  // 使用单独的渐变 ID，避免与当前作品的 SVG 冲突。
  for(const grad of layer.querySelectorAll('linearGradient'))grad.id='old-'+grad.id;
  for(const node of layer.querySelectorAll('[fill],[stroke]')){
   for(const attr of ['fill','stroke']){
    const val=node.getAttribute(attr);
    if(val?.startsWith('url(#'))node.setAttribute(attr,val.replace('url(#','url(#old-'))
   }
  }
  return layer
 }
 if(first)commit();else nav.change({mode,from,back,commit,backdrop})
}
// 从列表进详情增加一项历史。详情内部切换替换这一项，返回只需一次。
function returnHome(){
 if(history.state?.prismDetail)history.back();
 else {history.replaceState(null,'',location.pathname+location.search+'#gallery');route()}
}
stage.onclick=e=>{
 const button=e.target.closest('button');if(!button)return;
 if(button.classList.contains('back')){returnHome();return}
 const url='#work-'+(Number(button.dataset.id)+1);
 if(index===-1)history.pushState({prismDetail:true},'',url);
 else history.replaceState(history.state,'',url);
 route()
};
listen(window,'popstate',route);listen(window,'hashchange',route);
listen(window,'keydown',e=>{if(e.key==='Escape'&&index>=0&&!e.repeat)returnHome()});
route();
window.addEventListener('pagehide',e=>{if(!e.persisted)for(const dispose of cleanup.reverse())dispose()});
})();
