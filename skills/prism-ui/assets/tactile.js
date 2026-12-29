// 触感实验。每次只初始化所选场景，无需请求媒体文件。
(() => {
'use strict';
const $=s=>document.querySelector(s), art=$('#art'), bar=$('.controls');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const W=860,H=500, tau=2*Math.PI,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const demos=[["水波海报","划过字面，或按「滴水」让光线折射。"],["刮开显影","擦掉银箔揭开版画，也可以一键揭晓。"],["黑胶唱盘","转动唱片或用方向键定位进度。无音频。"],["精密放大镜","移动镜片检查雕纹，点击切换放大倍率。"],["机械翻牌","启动短倒计时，试试暂停、继续和重置。"],["立体翻书","向书脊方向拖动左右书页，也可以按按钮翻页。"]];
const requested=Number(new URL(location.href).searchParams.get('demo'));
const id=Number.isInteger(requested)&&requested>=37&&requested<=42?requested:37;
if(self===top){
 document.body.className='standalone';
 // 滑动画布后浏览器可能省略下一次合成 click。仅在同一链接上短按且没有滚动时直接激活。
 const nav=$('nav');
 let tap=null;
 nav.addEventListener('touchstart',e=>{
   const a=e.target.closest('a'),t=e.touches[0];
   tap=a&&e.touches.length===1?{a,x:t.clientX,y:t.clientY,at:e.timeStamp}:null;
 },{passive:true});
 nav.addEventListener('touchmove',e=>{
   const t=e.touches[0];
   if(tap&&(e.touches.length!==1||Math.hypot(t.clientX-tap.x,t.clientY-tap.y)>9))tap=null
 },{passive:true});
 nav.addEventListener('touchcancel',()=>{tap=null});
 nav.addEventListener('touchend',e=>{
   const origin=tap,t=e.changedTouches[0];tap=null;
   if(!origin||e.touches.length||!e.cancelable||e.timeStamp-origin.at>500)return;
   if(Math.hypot(t.clientX-origin.x,t.clientY-origin.y)>9||document.elementFromPoint(t.clientX,t.clientY)?.closest('a')!==origin.a)return;
   e.preventDefault();
   if(!origin.a.hasAttribute('aria-current'))origin.a.click();
 },{passive:false});
}
demos.forEach(([name],i)=>{
 const a=document.createElement('a');a.href='?demo='+(37+i);a.textContent=name;
 if(id===37+i)a.setAttribute('aria-current','page');
 $('nav').append(a);
});
$('h1').textContent=demos[id-37][0];$('.meta small').textContent=id+' / 42';
$('p').textContent=demos[id-37][1];
function canvas(w=W,h=H,root=art){
 const el=document.createElement('canvas');el.width=w;el.height=h;el.ariaHidden='true';
 root?.append(el);return el.getContext('2d');
}
function control(name,action){
 const b=document.createElement('button');b.textContent=name;b.onclick=action;
 if(!bar.querySelector('button'))b.className='primary';bar.append(b);return b;
}
function meter(){
 const o=document.createElement('output');o.setAttribute('aria-live','off');bar.append(o);return o
}
function label(c,text,x,y,size,color,align='left',face='Arial'){
 c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.font='bold '+size+'px '+face;c.fillText(text,x,y)
}
function dot(c,x,y,r,fill){c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function wash(c,a,b){const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)}
function line(c,x,y,x2,y2,width,color){c.lineWidth=width;c.strokeStyle=color;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke()}
function noise(c,opacity=.11){
 let s=29;c.save();c.globalAlpha=opacity;
 for(let n=0;n<24000;n++){s=s*16807%2147483647;c.fillStyle=n%2?'#fff':'#000';c.fillRect(s%W,Math.floor(s/W)%H,1.4,1.4)}
 c.restore()
}
function interactive(name,key,grab=false){
 art.className=grab?'grab':'interactive';art.tabIndex=0;art.setAttribute('role','group');art.ariaLabel=name;
 art.onkeydown=e=>{if(e.target===art&&key(e.key))e.preventDefault()}
}
// 指针捕获保证手指离开画布后仍能收到松开事件。中断时由场景决定回退策略。
function drag(start,move,end=()=>{},hover){
 let active=null;
 function point(e){
   const r=art.getBoundingClientRect();return [clamp((e.clientX-r.left)/r.width,0,1)*W,clamp((e.clientY-r.top)/r.height,0,1)*H]
 }
 art.onpointerdown=e=>{
   if(active!==null||e.button!==0||start(...point(e))===false)return;
   active=e.pointerId;art.setPointerCapture(active);
 };
 art.onpointermove=e=>{
   if(active===e.pointerId)move(...point(e));
   else if(active===null&&e.pointerType==='mouse')hover?.(...point(e));
 };
 const release=e=>{if(e.pointerId!==active)return;active=null;end(e.type!=='pointerup')};
 art.onpointerup=art.onpointercancel=art.onlostpointercapture=release;
}
// 37 以两张低分辨率高度图传播波纹，用梯度偏移原图采样位置。
function ripple(){
 const c=canvas(),paper=canvas(W,H,null);
 wash(paper,'#041334','#1046c7');
 for(let j=0;j<78;j++){
  paper.beginPath();
  for(let x=0;x<=W;x+=4)paper.lineTo(x,272+j*4.7-154*Math.exp(-(((x-660)/250)**2))+24*Math.sin(j*.077+x*.009));
  paper.strokeStyle='rgba(104,227,255,'+(.26+.21*Math.cos(j*.13))+')';paper.lineWidth=2.2;paper.stroke();
 }
 label(paper,'37    /    FLUID STUDIES',42,48,19,'#b8fafa');
 label(paper,'PRISM   ✳',815,48,19,'#b8fafa','right');
 paper.save();paper.translate(430,258);paper.scale(.95,1.25);label(paper,'TIDAL',0,0,236,'#ecfcf6','center');paper.restore();
 label(paper,'01   —   PACIFIC',42,454,20,'#adffff');
 for(let i=0;i<7;i++)dot(paper,706+i*18,451,3+i*.5,'#c7ffff');
 noise(paper);const source=paper.getImageData(0,0,W,H),frame=c.createImageData(W,H);
 const w=W/2,h=H/2;let a=new Float32Array(w*h),b=a.slice(),raf=0,left=0,last=0;
 function clear(){cancelAnimationFrame(raf);raf=0;a.fill(0);b.fill(0);c.drawImage(paper.canvas,0,0)}
 function draw(now){
  if(reduce.matches||document.hidden||left<=0){clear();return}
  raf=requestAnimationFrame(draw);if(now-last<22)return;last=now;left--;
  for(let y=1;y<h-1;y++)for(let x=1,i=y*w+1;x<w-1;x++,i++)
   b[i]=((a[i-1]+a[i+1]+a[i-w]+a[i+w])*.5-b[i])*.968;
  [a,b]=[b,a];const src=source.data,dst=frame.data;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const i=(y>>1)*w+(x>>1),dx=clamp((a[i]-a[i+1])*2.2,-52,52)||0,dy=clamp((a[i]-a[i+w])*2.2,-52,52)||0;
    const k=4*(y*W+x),s=4*((clamp(y+dy,0,H-1)|0)*W+(clamp(x+dx,0,W-1)|0)),v=(dx+dy)*2;
    dst[k]=src[s]+v;dst[k+1]=src[s+1]+v;dst[k+2]=src[s+2]+v;dst[k+3]=255
  }
  c.putImageData(frame,0,0)
 }
 function drop(x=500,y=250){
  if(reduce.matches){c.drawImage(paper.canvas,0,0);for(const r of [20,45,78]){c.beginPath();c.arc(x,y,r,0,tau);c.strokeStyle='#74f9ea';c.lineWidth=4;c.stroke()}return}
  const px=x/2,py=y/2;
  for(let iy=Math.max(1,Math.floor(py-13));iy<Math.min(h-1,py+14);iy++)
   for(let ix=Math.max(1,Math.floor(px-13));ix<Math.min(w-1,px+14);ix++){
    const k=iy*w+ix;a[k]=Math.min(95,a[k]+67*Math.exp(-((ix-px)**2+(iy-py)**2)/48))
   }
  left=86;if(!raf)raf=requestAnimationFrame(draw)
 }
 clear();drag(drop,drop,undefined,drop);
 control('滴水',()=>drop());control('平复水面',clear);
 interactive('水波海报',k=>{if(k===' '||k==='Enter'){drop();return true}});
 reduce.onchange=clear;document.onvisibilitychange=clear;
}
// 38 独立透明层只擦除遮罩，按实际覆盖像素计算进度。
function scratch(){
 const c=canvas(),foil=canvas();foil.canvas.style.cssText='position:absolute;inset:0';
 wash(c,'#ffd39c','#fc643e');dot(c,610,200,145,'#fff0b5');
 for(let i=0;i<20;i++){
  c.beginPath();for(let x=0;x<=W;x+=5)c.lineTo(x,220+i*16+45*Math.sin(x*.009+i*.095)+18*Math.cos(x*.014));
  c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fillStyle='hsl('+(340-i*6)+' 55% '+(57-i*2)+'%)';c.fill();c.strokeStyle='#ffd8be99';c.stroke()
 }
 label(c,'SOLAR',36,103,118,'#652234');label(c,'PRINT   /   038',43,190,23,'#652234');
 label(c,'AFTERGLOW    —    PRISM EDITIONS',42,452,23,'#fff5dc');noise(c);
 let x0,y0,done=false,pending=0;
 function reset(){
  done=false;foil.globalCompositeOperation='source-over';
  const g=foil.createLinearGradient(0,0,820,390);
  ['#ad9dd5','#beebf3','#f8d9ea','#e5ffb8','#eee6fc','#a4a9f0'].forEach((color,i)=>g.addColorStop(i/5,color));
  foil.fillStyle=g;foil.fillRect(0,0,W,H);
  for(let i=-460;i<W;i+=9)line(foil,i,0,i+435,H,1.5,'#fff7');
  for(let i=0;i<28;i++){foil.beginPath();foil.ellipse(430,243,180,54,i*.112,0,tau);foil.strokeStyle='#292046a0';foil.stroke()}
  label(foil,'SCRATCH   /   038',40,45,22,'#272343');label(foil,'✳',808,47,42,'#272343','center');
  label(foil,'PRISM     •     LIMITED PRINT',430,451,23,'#272343','center');noise(foil,.18);
  out.textContent='0%';show.disabled=false;art.ariaLabel='刮开显影'
 }
 function reveal(){done=true;foil.clearRect(0,0,W,H);out.textContent='100%';show.disabled=true;art.ariaLabel='日落版画已揭晓'}
 function sample(){
  pending=0;if(done)return;
  const pix=foil.getImageData(0,0,W,H).data;let n=0;
  for(let y=3;y<H;y+=8)for(let x=3;x<W;x+=8)if(pix[4*(y*W+x)+3]<80)n++;
  const pct=Math.round(n*100/(Math.ceil(W/8)*Math.ceil(H/8)));
  if(pct>=48)reveal();else out.textContent=pct+'%'
 }
 function stroke(x,y){
  if(done)return;foil.globalCompositeOperation='destination-out';foil.lineCap='round';
  line(foil,x0,y0,x,y,88,'#000');dot(foil,x,y,44,'#000');x0=x;y0=y;
  if(!pending)pending=requestAnimationFrame(sample)
 }
 drag((x,y)=>{x0=x;y0=y;stroke(x,y)},stroke);
 const show=control('一键揭晓',reveal);control('重新刮开',reset);const out=meter();
 interactive('刮开显影',k=>{if(k==='Enter'||k===' '){reveal();return true}});reset()
}
// 39 对相邻指针角度求最短弧差，越过零度不会跳到另一端。只模拟进度。
function vinyl(){
 const c=canvas(),deck=canvas(W,H,null),disc=canvas(400,400,null);
 wash(deck,'#e3e0d7','#adaea9');noise(deck);
 label(deck,'ARC  /  33',525,82,47,'#292925');label(deck,'SILENT   •   DEMO',528,128,19,'#393932');
 dot(deck,248,231,205,'#777975');dot(deck,248,227,205,'#292928');
 const sheen=disc.createConicGradient(.27,200,200);
 ['#0a0a0b','#42444c','#17171c','#08090a','#55565d','#17171c','#0a0a0b'].forEach((col,i)=>sheen.addColorStop(i/6,col));
 dot(disc,200,200,199,sheen);
 for(let r=86;r<198;r+=2.7){disc.beginPath();disc.arc(200,200,r,0,tau);disc.strokeStyle=r%55<5?'#070709':'#ffffff30';disc.stroke()}
 dot(disc,200,200,77,'#f25124');label(disc,'SIDE A',200,163,21,'#201714','center');dot(disc,200,200,8,'#eee');dot(disc,200,200,4,'#333');
 for(let i=0;i<9;i++)line(disc,160+i*10,235,160+i*10,249,4,'#2e201e');
 let pos=0,run=false,raf=0,prev=0,startPos=0,wasOn=false,angle=0,hold=false;
 const seek=document.createElement('input');seek.type='range';seek.max=60;seek.step=1;seek.ariaLabel='唱片进度';art.append(seek);
 const play=control('转动唱片',()=>setRun(!run)),out=meter();
 control('归零',()=>{pos=0;setRun(false)});
 function paint(){
  c.drawImage(deck.canvas,0,0);c.save();c.translate(248,227);
  c.rotate(reduce.matches&&run?0:pos*tau/6);c.drawImage(disc.canvas,-200,-200);c.restore();
  dot(c,530,232,42,'#474747');dot(c,530,228,36,'#e9e6d9');
  const x=437-1.55*pos,y=365-1.12*pos;
  line(c,530,230,x+14,y-25,16,'#0005');line(c,530,225,x+14,y-29,13,'#626360');
  line(c,528,222,x+13,y-32,6,'white');line(c,x+18,y-37,x,y,26,'#212128');line(c,x+4,y-9,x,y,23,'#fd623a');
  for(let i=0;i<21;i++){
   const h=15+61*Math.abs(Math.sin(i*2+pos*.5)*Math.cos(i*.29-pos*.39));line(c,604+9*i,255-h/2,604+9*i,255+h/2,5,i<pos*.35?'#e44b17':'#43453e')
  }
  label(c,'01    /    60 SEC',603,357,21,'#222326');
  seek.value=Math.floor(pos);out.textContent=String(Math.floor(pos)).padStart(2,'0')+' / 60 s'
 }
 function tick(now){
  if(!run||hold)return;pos=Math.min(60,pos+(now-prev)/1000);prev=now;
  if(pos===60)return setRun(false);
  if(!reduce.matches||+seek.value!==Math.floor(pos))paint();
  raf=requestAnimationFrame(tick)
 }
 function setRun(on){
  cancelAnimationFrame(raf);if(on&&pos>=60)pos=0;
  run=on;play.textContent=run?'暂停唱片':'转动唱片';paint();prev=performance.now();if(run)raf=requestAnimationFrame(tick)
 }
 seek.oninput=()=>{pos=+seek.value;prev=performance.now();paint()};
 seek.onpointerdown=e=>e.stopPropagation();
 function turn(x,y){return Math.atan2(y-227,x-248)}
 drag((x,y)=>{
   const distance=Math.hypot(x-248,y-227);if(distance<18||distance>200)return false;
   hold=true;wasOn=run;startPos=pos;angle=turn(x,y);setRun(false)
 },(x,y)=>{
   if(Math.hypot(x-248,y-227)<18)return;
   const next=turn(x,y),d=next-angle;angle=next;pos=clamp(pos+Math.atan2(Math.sin(d),Math.cos(d))*6/tau,0,60);paint()
 },cancel=>{hold=false;if(cancel)pos=startPos;setRun(wasOn&&pos<60)});
 interactive('黑胶唱盘',k=>{if(k==='ArrowLeft'||k==='ArrowRight'){pos=clamp(pos+(k==='ArrowLeft'?-1:1),0,60);paint();return true}});
 document.onvisibilitychange=()=>{if(document.hidden)setRun(false)};paint()
}
// 40 高分辨率底稿与镜片共享同一坐标原点，放大时边缘不越界。
function loupe(){
 const c=canvas(),paper=canvas(W*3,H*3,null);paper.scale(3,3);wash(paper,'#ece4c4','#b4dbc1');
 const ink='#12453f';paper.strokeStyle=ink;
 for(let j=0;j<5;j++){const n=17+j*6;paper.strokeRect(n,n,W-n*2,H-n*2)}
 for(let i=0;i<56;i++){
  paper.beginPath();
  for(let j=0;j<=780;j++){
   const a=j*tau/780,r=124+40*Math.cos(a*9+i*.066)+i*.92;
   paper.lineTo(600+Math.cos(a)*r,250+Math.sin(a)*r)
  }
  paper.strokeStyle=i%4?'#145448aa':'#a84f26';paper.lineWidth=.9;paper.stroke()
 }
 dot(paper,600,250,76,ink);label(paper,'P',600,252,114,'#e1edc2','center','Georgia');
 label(paper,'PRISM',76,169,86,ink,'left','Georgia');
 label(paper,'FINE LINE    /    040',81,246,24,ink);
 for(let i=0;i<7;i++)label(paper,'PRISM STUDIO   •   MICROPRINT   •   EDITION 040',82,298+i*13,10,ink);
 const seal='#ad4a29';dot(paper,385,372,43,seal);label(paper,'✳',385,373,52,'#f3edcb','center');
 let x=217,y=334,zoom=3;
 function draw(px=x,py=y){
  x=clamp(px,0,W);y=clamp(py,0,H);
  c.drawImage(paper.canvas,0,0,W,H);
  const u=clamp(x,113,W-113),v=clamp(y,113,H-113);
  c.save();c.shadowBlur=25;c.shadowColor='#17322888';c.shadowOffsetY=13;dot(c,u,v,112,'#1f2724');c.restore();
  dot(c,u,v,106,'#d4d4b5');dot(c,u,v,103,ink);
  c.save();c.beginPath();c.arc(u,v,98,0,tau);c.clip();
  c.drawImage(paper.canvas,clamp(x-98/zoom,0,W-196/zoom)*3,clamp(y-98/zoom,0,H-196/zoom)*3,588/zoom,588/zoom,u-98,v-98,196,196);
  const light=c.createLinearGradient(u-80,v-88,u+45,v+55);light.addColorStop(0,'#fff9');light.addColorStop(.5,'#fff0');c.fillStyle=light;c.fillRect(u-99,v-99,198,198);c.restore()
 }
 drag(draw,draw,undefined,draw);
 const change=control('放大倍率',()=>{zoom=zoom===3?5:zoom===5?2:3;out.textContent=zoom+'×';draw()});
 const out=meter();out.textContent='3×';control('镜片居中',()=>draw(430,250));
 interactive('精密放大镜',k=>{const d={ArrowLeft:[-22,0],ArrowRight:[22,0],ArrowUp:[0,-22],ArrowDown:[0,22]}[k];if(d){draw(x+d[0],y+d[1]);return true}if(k==='Enter'){change.click();return true}});
 draw()
}
// 41 从截止时间重算剩余时长。翻牌动画只负责显示。
function timer(){
 const c=canvas();wash(c,'#f26938','#c54016');noise(c);
 label(c,'PRISM    /    TIMER',66,419,24,'#321f17');label(c,'SPLIT FLAP   041',788,419,23,'#321f17','right');
 for(const y of [172,238])dot(c,430,y,10,'#251f1d');
 const cards=[10,28,56,74].map(left=>{
  const el=document.createElement('div');el.className='blade';el.style.left=left+'%';el.ariaHidden='true';art.append(el);return el
 });
 let remain=15000,until=0,timeout=0,active=false;
 const play=control('开始计时',()=>{
  if(active){remain=Math.max(0,until-performance.now());active=false;clearTimeout(timeout);show()}
  else{if(remain===0)remain=15000;until=performance.now()+remain;active=true;step()}
 });
 control('重置',()=>{active=false;clearTimeout(timeout);remain=15000;show(true)});
 const out=meter();out.setAttribute('role','timer');
 function show(instant=false){
  const seconds=Math.ceil(remain/1000),digits=String(seconds).padStart(4,'0');
  out.textContent='00:'+digits.slice(2);
  play.textContent=active?'暂停计时':!remain?'再来一次':remain<15000?'继续计时':'开始计时';
  cards.forEach((el,i)=>{
   const old=el.firstChild?.textContent,now=digits[i];if(old===now&&!instant)return;
   const base=document.createElement('span');base.textContent=now;el.replaceChildren(base);
   if(old==null||old===now||instant||reduce.matches)return;
   for(const up of [true,false]){
    const face=document.createElement('i');face.textContent=up?old:now;face.className=up?'up':'down';el.append(face);
    const anim=face.animate([{transform:'rotateX('+(up?0:90)+'deg)'},{transform:'rotateX('+(up?-90:0)+'deg)'}],{duration:215,delay:up?0:205,fill:'both',easing:up?'ease-in':'ease-out'});
    anim.onfinish=()=>face.remove()
   }
  })
 }
 function step(){
  remain=Math.max(0,until-performance.now());if(remain===0)active=false;
  show();if(active)timeout=setTimeout(step,Math.max(15,(remain-1)%1000+3))
 }
 document.onvisibilitychange=()=>{if(active){clearTimeout(timeout);step()}};
 reduce.onchange=()=>show(true);show()
}
// 42 只翻动一片双面纸。底页在手势开始时就位，取消时恢复原跨页。
function book(){
 const c=canvas();art.style.perspective='1400px';
 const tones=[['#197982','#ff7644','COAST'],['#4d4b95','#ffb441','ALPINE'],['#bf4929','#f7cf75','DUNES'],['#185047','#b1c74f','FOREST']];
 function spread(i){
  const [ink,accent,title]=tones[i],p=canvas(W,H,null);
  wash(p,'#fffae9','#d9d4c6');p.fillStyle=ink;p.fillRect(430,0,430,H);
  label(p,'FIELD NOTES    /    0'+(i+1),40,56,18,ink);
  label(p,title,38,186,77,ink,'left','Georgia');line(p,40,257,385,257,2,ink);
  label(p,['12° N','46° N','23° N','60° N'][i],40,299,26,ink);label(p,'PRISM   /   ATLAS',40,450,20,ink);
  for(let j=0;j<15;j++)line(p,295+j*6,424,295+j*6,465,2+j%3,ink);
  dot(p,647,175,113,accent);
  p.save();p.beginPath();p.rect(430,0,430,H);p.clip();
  for(let j=0;j<22;j++){
   p.beginPath();
   for(let x=420;x<872;x+=2){
    const a=x*.017+j*.052;
    p.lineTo(x,270+j*12+[24*Math.sin(a),-98*Math.abs(Math.sin(a))+(x%23)*.43,46*Math.cos(.6*a),-70*Math.abs(Math.cos(a*5))][i])
   }
   p.lineTo(870,500);p.lineTo(420,500);p.closePath();p.fillStyle=j%2?ink:'#f3e9d8';p.fill()
  }
  p.restore();noise(p,.14);const shade=p.createLinearGradient(375,0,477,0);
  ['#0000','#0002','#0007','#0002','#0000'].forEach((v,j)=>shade.addColorStop(j/4,v));
  p.fillStyle=shade;p.fillRect(375,0,102,H);return p.canvas
 }
 const sheets=tones.map((_,i)=>spread(i));let page=0,leaf=null,dir=1,start=0,amount=0,busy=false;
 const back=control('上一页',()=>flip(-1)),out=meter(),next=control('下一页',()=>flip(1));
 function rest(){
  leaf?.remove();leaf=null;busy=false;amount=0;c.drawImage(sheets[page],0,0);
  out.textContent=(page+1)+' / '+sheets.length;back.disabled=page===0;next.disabled=page===sheets.length-1;
  art.ariaLabel='立体翻书 '+(page+1)+' / '+sheets.length
 }
 function prepare(direction){
  if(leaf||busy||!sheets[page+direction])return false;
  dir=direction;const side=dir>0?430:0;
  leaf=document.createElement('div');leaf.className='leaf';leaf.style.left=dir>0?'50%':'0';leaf.style.transformOrigin=dir>0?'0 50%':'100% 50%';art.append(leaf);
  c.drawImage(sheets[page+dir],side,0,430,H,side,0,430,H);
  canvas(430,H,leaf).drawImage(sheets[page],side,0,430,H,0,0,430,H);
  canvas(430,H,leaf).drawImage(sheets[page+dir],430-side,0,430,H,0,0,430,H);return true
 }
 function finish(commit){
  if(!leaf||busy)return;busy=true;
  const done=()=>{if(commit)page+=dir;rest()};
  if(reduce.matches)return done();
  const angle=n=>'rotateY('+(-dir*n*180)+'deg)';
  const anim=leaf.animate([{transform:angle(amount)},{transform:angle(commit?1:0)}],{duration:160+330*Math.abs((commit?1:0)-amount),easing:'cubic-bezier(.23,.68,.21,1)',fill:'forwards'});
  anim.onfinish=done
 }
 function flip(direction){if(prepare(direction))finish(true)}
 drag(x=>{start=x;return prepare(x>430?1:-1)},x=>{
  amount=clamp(dir*(start-x)/490,0,1);
  if(!reduce.matches)leaf.style.transform='rotateY('+(-dir*amount*180)+'deg)'
 },cancel=>finish(!cancel&&amount>.32));
 interactive('立体翻书',k=>{if(k==='ArrowLeft'||k==='ArrowRight'){flip(k==='ArrowLeft'?-1:1);return true}},true);rest()
}
[ripple,scratch,vinyl,loupe,timer,book][id-37]();
})();
