/* Prism UI 独立交互组件。使用普通 script 标签，可在 file:// 下运行。 */
(()=>{
'use strict';
if(customElements.get('prism-demo'))return;
const shapes={
 arrow:'M5 12h14m-6-6 6 6-6 6',plus:'M12 4v16M4 12h16',check:'m4 12 5 5L20 6',
 heart:'M12 21C8 17 2 14 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 6-6 9-10 13Z',
 star:'m12 2 3 6.6 7 .8-5.2 5 1.5 7-6.3-3.6-6.3 3.6 1.5-7-5.2-5 7-.8Z',
 tag:'M3 3h9l9 9-9 9-9-9ZM8 8h.1',close:'m6 6 12 12M18 6 6 18',
 down:'M12 3v13m-6-6 6 6 6-6M4 19v2h16v-2',
 pen:'m4 16 12-12a2.8 2.8 0 0 1 4 4L8 20l-5 1Z M14 6l4 4',
 stack:'m12 3-10 5 10 5 10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v1',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M12 7a5 5 0 1 1 0 10 5 5 0 1 1 0-10Z'
};
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${shapes[k]}"/></svg>`;
const base=`
:host{display:block;min-width:0;font:15px/1.45 system-ui,"Microsoft YaHei",sans-serif;color:var(--prism-ink,#20232b)}
*{box-sizing:border-box} [hidden]{display:none!important}
article{container-type:inline-size;position:relative;isolation:isolate;display:grid;grid-template-rows:auto 1fr auto;min-height:318px;border-radius:22px;padding:21px 22px 17px;background:var(--prism-bg,var(--bg,#e5e7f1));overflow:hidden}
header,.row,.pill,button,a,.center{display:flex;align-items:center;justify-content:center;gap:9px}
header{justify-content:space-between;position:relative;z-index:2;pointer-events:none}header b{font-size:15px}small{font:12px/1.5 ui-monospace,Consolas,monospace;letter-spacing:1px;opacity:.72}
.center{position:relative;flex-direction:column;min-width:0;padding-block:12px}
footer{font-size:12px;line-height:18px;opacity:.82;text-align:center}
button,a{font:inherit;font-weight:600;min-width:44px;min-height:44px;cursor:pointer;color:inherit;background:transparent;border:0;padding:0;border-radius:99px;text-decoration:none;-webkit-tap-highlight-color:transparent;transition:transform .2s,background .25s}
button:active,a:active{transform:scale(.956)}
button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid var(--prism-focus,#0b57d0);outline-offset:4px}
svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}
.pill{min-height:56px;padding:0 23px;border-radius:40px;background:#17191c;color:white;box-shadow:inset 0 1px 1px #ffffff54,0 6px 14px #10161d1b,0 2px 3px #0002}
.white{background:white;color:#161821;box-shadow:0 6px 16px #28203912,0 1px 3px #26292c2a}
output{font-size:13px}.sub{font-size:12px;text-align:center}.wrap{flex-wrap:wrap}
:host([bare]) article{border-radius:0;background:transparent;min-height:0;padding:8px;display:block;overflow:visible}
:host([bare]) header,:host([bare]) footer{display:none}
@media(max-width:400px){article{padding-inline:14px}}
`;
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
function animate(node,frames,ms=360){
 if(!reduced.matches)node.animate(frames,{duration:ms,easing:'cubic-bezier(.17,.82,.28,1)'});
}
const demos={
// 13. 只拖动视觉层，保留按钮和键盘的替代操作。
deck:{
 title:'层叠画册',hint:'左右拖动画面，或使用左右方向键',bg:'#e4e4df',
 css:`.deck{position:relative;width:min(60cqw,230px);height:148px;touch-action:pan-y;cursor:grab;user-select:none;border-radius:16px;outline-offset:6px}
 .deck:active{cursor:grabbing}.print{position:absolute;inset:0;border-radius:15px;box-shadow:0 9px 15px #28211e29,0 1px 4px #0002;overflow:hidden;display:flex;align-items:end;padding:14px 16px;color:white;font:bold 15px/1.3 system-ui;isolation:isolate;border:1px solid #ffffff5f}
 .print:before{content:'';position:absolute;inset:-100%;background:repeating-radial-gradient(ellipse at 39% 60%,#16090b 0%,var(--lo) 5%,var(--hi) 7%,#fff5c8 7.7%,var(--hi) 8.3%,var(--lo) 10%,#190e16 13%);transform:rotate(-38deg) skewY(-9deg) scaleY(.56);z-index:-2}
 .print:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 45%,#0009);z-index:-1}
 .print:nth-child(1){transform:translate(-15%,-1%) rotate(-11deg)}.print:nth-child(2){transform:translate(15%,-1%) rotate(11deg)}
 .print:last-child{transform:translateY(3%)}
 .prev svg{transform:rotate(180deg)}.gallery{width:100%;justify-content:space-between;gap:0}
 .gallery button{z-index:1;background:#ffffffcf}.gallery button:hover{background:white}
 @container(max-width:320px){.deck{width:52cqw;height:122px}}`,
 html:`<div class="row gallery"><button class="prev" aria-label="上一张">${icon('arrow')}</button><div class="deck" role="group" aria-label="作品画册" tabindex="0"></div><button class="next" aria-label="下一张">${icon('arrow')}</button></div>`,
 init({$,emit}){
  const deck=$('.deck'),colors=[['#8f2808','#ff823b','熔金'],['#093772','#497bff','深海'],['#005943','#2ae6b3','绿洲']];
  let index=0,drag=null;
  function paint(dir){
   index=(index+dir+3)%3;deck.replaceChildren();
   for(const offset of [2,1,0]){
    const [lo,hi,label]=colors[(index+offset)%3],el=document.createElement('div');
    el.className='print';el.style.setProperty('--lo',lo);el.style.setProperty('--hi',hi);el.textContent=offset===0?label:'';
    el.setAttribute('aria-hidden',offset!==0);deck.append(el);
   }
   const label=colors[index][2];deck.setAttribute('aria-label',label+'，第 '+(index+1)+' 张，共 3 张');
   if(dir){animate(deck.lastChild,[{transform:'translateX('+dir*45+'%) rotate('+dir*13+'deg)',opacity:.55},{transform:'translateY(3%)',opacity:1}]);emit({index,label})}
  }
  paint(0);
  $('.prev').onclick=()=>paint(-1);$('.next').onclick=()=>paint(1);
  deck.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();paint(e.key==='ArrowRight'?1:-1)}};
  deck.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;drag={x:e.clientX,id:e.pointerId};deck.setPointerCapture(e.pointerId)};
  deck.onpointermove=e=>{if(drag?.id!==e.pointerId||reduced.matches)return;const d=Math.max(-100,Math.min(100,e.clientX-drag.x));deck.lastChild.style.transform='translateX('+d+'px) rotate('+d/8+'deg)'};
  deck.onpointerup=e=>{if(drag?.id!==e.pointerId)return;const d=e.clientX-drag.x;drag=null;if(Math.abs(d)>35)paint(d<0?1:-1);else deck.lastChild.style.transform=''};
  deck.onpointercancel=deck.onlostpointercapture=()=>{if(drag){drag=null;deck.lastChild.style.transform=''}};
 }
},
// 14. 进度来自已经画完的行数。点击下载后才会保存 PNG。
progress:{
 title:'按钮内进度',hint:'生成一张渐变壁纸，中途可取消',bg:'#cde1ff',
 css:`.sheet{position:relative;width:80px;height:68px;margin-bottom:8px}
 .sheet:before,.sheet:after,canvas{content:'';border-radius:10px;position:absolute;inset:0;width:100%;height:100%;box-shadow:0 5px 9px #14244826;border:2px solid white}
 .sheet:before{transform:rotate(-15deg) translate(-11px,-3px);background:#7eaaef}.sheet:after{transform:rotate(12deg) translate(10px,-5px);background:#aac8fe}
 canvas{z-index:1;background:linear-gradient(135deg,#062887,#58acfd 45%,#cef6ff 60%,#1c62ef)}
 .run{background:linear-gradient(90deg,#9ecaff var(--pct,0%),white var(--pct,0%));color:#1456b9;font-variant-numeric:tabular-nums;min-width:158px}.stop,.again{background:#fffd;color:#1456b9}.center{gap:18px}`,
 html:`<div class="sheet"><canvas aria-hidden="true" width="960" height="816"></canvas></div><div class="row"><button class="pill run">${icon('down')}<span>生成壁纸</span></button><button class="stop" hidden aria-label="取消生成">${icon('close')}</button><a hidden class="pill" download="prism.png">${icon('down')}下载 PNG</a><button class="again" hidden aria-label="重新生成">↻</button></div><output class="sub" aria-live="polite">960 × 816 px</output>`,
 init({$,emit}){
  const c=$('canvas'),ctx=c.getContext('2d'),run=$('.run'),stop=$('.stop'),link=$('a'),again=$('.again'),label=$('output');
  let frame=0,version=0,url='',busy=false;
  function reset(message){
   version++;busy=false;cancelAnimationFrame(frame);if(url)URL.revokeObjectURL(url);url='';
   link.removeAttribute('href');link.hidden=again.hidden=stop.hidden=true;run.hidden=false;run.removeAttribute('aria-disabled');run.style.setProperty('--pct','0%');$('span').textContent='生成壁纸';ctx.clearRect(0,0,c.width,c.height);label.textContent=message;run.focus({preventScroll:true})
  }
  stop.onclick=()=>{reset('已取消，未保存');emit({state:'cancelled'})};
  again.onclick=()=>reset('960 × 816 px');
  run.onclick=()=>{
   if(busy)return;
   const id=++version;let y=0;busy=true;stop.hidden=false;run.setAttribute('aria-disabled','true');label.textContent='正在生成';emit({state:'running'});
   function tick(){
    if(version!==id)return;
    const end=Math.min(y+7,c.height);
    for(;y<end;y++){
     const line=ctx.createLinearGradient(0,0,c.width,0);
     const mid=.48+.23*Math.sin(y/185)-.13*Math.cos(y/90);
     for(const [pos,color] of [[0,'#132047'],[mid-.09,'#4575ff'],[mid,'#a9edff'],[mid+.08,'#f0ffff'],[mid+.13,'#4f9fed'],[1,'#152b8e']])line.addColorStop(pos,color);
     ctx.fillStyle=line;ctx.fillRect(0,y,c.width,1);
    }
    const pct=Math.floor(100*y/c.height)+'%';run.style.setProperty('--pct',pct);$('span').textContent=pct;
    if(y<c.height){frame=requestAnimationFrame(tick);return}
    label.textContent='正在编码 PNG';
    c.toBlob(blob=>{
     if(version!==id)return;
     if(!blob){reset('生成失败，请重试');return}
     busy=false;url=URL.createObjectURL(blob);link.href=url;link.hidden=again.hidden=false;
     const focused=run.matches(':focus')||stop.matches(':focus');run.hidden=stop.hidden=true;if(focused)link.focus({preventScroll:true});
     label.textContent='已生成，点击下载';emit({state:'ready',bytes:blob.size})
    },'image/png')
   }
   frame=requestAnimationFrame(tick);
  };
  return ()=>{version++;cancelAnimationFrame(frame);if(url)URL.revokeObjectURL(url)}
 }
},
// 15. 让液滴靠近按钮，点击区域和系统指针保持原位。
magnet:{
 title:'液态收藏',hint:'靠近按钮边缘，再点击收藏或取消',bg:'#ffc6b8',
 css:`.field{position:relative;display:grid;place-items:center;width:100%;min-height:168px}
 .liquid{position:absolute;inset:0;pointer-events:none;display:grid;place-items:center;filter:blur(4px) contrast(22);background:#fff;mix-blend-mode:multiply}
 .liquid:before,.dot{content:'';background:#000;border-radius:60px;width:158px;height:62px}.dot{width:25px;height:25px;position:absolute;opacity:0;transition:opacity .18s}
 .field button{position:relative;color:white;width:158px;height:62px;background:#121212}
 .field button[aria-pressed=true] svg{fill:#ff876e;stroke:#ff876e}
 .burst{position:absolute;width:7px;height:7px;border-radius:50%;pointer-events:none;background:#d83e21}
 :host([bare]) .field{background:var(--prism-bg,#ffc6b8);border-radius:14px}
 @media(prefers-reduced-motion:reduce){.liquid{display:none}}`,
 html:`<div class="field"><div class="liquid" aria-hidden="true"><div class="dot"></div></div><button aria-label="收藏" aria-pressed="false">${icon('heart')}<span>收藏作品</span></button></div>`,
 init({$,emit}){
  const f=$('.field'),b=$('button'),dot=$('.dot');
  f.onpointermove=e=>{
   if(e.pointerType==='touch'||reduced.matches)return;
   const r=b.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
   dot.style.opacity=1;dot.style.transform='translate('+x+'px,'+y+'px)'
  };
  f.onpointerleave=()=>dot.style.opacity=0;
  b.onclick=()=>{
   const value=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',value);$('span').textContent=value?'已收藏':'收藏作品';emit({value});
   animate($('svg'),[{transform:'scale(.7)'},{transform:'scale(1.55)'},{transform:'none'}]);
   if(!value||reduced.matches)return;
   for(let i=0;i<12;i++){
    const d=i*Math.PI/6,p=document.createElement('i');p.className='burst';f.append(p);
    const v=a=>'translate('+Math.cos(d)*105*a+'px,'+Math.sin(d)*65*a+'px) scale('+(1.7-a)+')';
    const fx=p.animate([{transform:v(.65)},{transform:v(1.2),opacity:0}],{duration:530,easing:'ease-out'});fx.onfinish=fx.oncancel=()=>p.remove()
   }
  }
 }
},
// 16. 输入、校验、提交和回退都留在同一区域。
morph:{
 title:'变形输入框',hint:'添加一个标签，按 Esc 可收起',bg:'#d6f1da',
 css:`form{display:flex;max-width:100%;width:152px;align-items:center;border-radius:40px;background:#fcfffa;box-shadow:0 6px 14px #243a2321;transition:width .38s cubic-bezier(.2,.9,.2,1);padding:6px}
 form.open{width:min(100%,330px)}input{background:transparent;border:0;min-width:0;flex:1;font:inherit;padding-left:12px;height:40px;border-radius:24px}
 .add{flex:1}.ok{background:#16392e;color:white}.tags{min-height:44px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:100%}
 .tags button{font-size:13px;background:#ffffff99;min-height:44px;padding:0 13px;overflow-wrap:anywhere}.tags svg{width:15px}output{min-height:20px}`,
 html:`<div class="tags"></div><form><button class="add" type="button" aria-expanded="false">${icon('tag')}添加标签</button><input hidden autocomplete="off" aria-label="标签名" maxlength="14" placeholder="输入标签"><button hidden class="ok" aria-label="添加" type="submit">${icon('check')}</button><button hidden type="button" class="cancel" aria-label="收起">${icon('close')}</button></form><output></output>`,
 init({$,emit}){
  const f=$('form'),input=$('input'),add=$('.add'),tags=$('.tags'),msg=$('output'),items=new Set();
  function open(on){f.classList.toggle('open',on);add.hidden=on;add.setAttribute('aria-expanded',on);input.hidden=$('.ok').hidden=$('.cancel').hidden=!on;msg.textContent='';input.value='';(on?input:add).focus({preventScroll:true})}
  add.onclick=()=>open(true);$('.cancel').onclick=()=>open(false);
  f.onkeydown=e=>{if(e.key==='Escape'&&!e.isComposing)open(false)};
  function insert(name,sample=false){
   const b=document.createElement('button');if(!sample)b.dataset.userTag='';b.append(document.createTextNode(name));b.insertAdjacentHTML('beforeend',icon('close'));b.setAttribute('aria-label','移除标签 '+name);
   tags.append(b);items.add(name);animate(b,[{transform:'scale(.6)',opacity:0},{transform:'none',opacity:1}]);
   b.onclick=()=>{items.delete(name);b.remove();(input.hidden?add:input).focus({preventScroll:true});emit({tags:[...items]})}
  }
  insert('灵感',true);
  f.onsubmit=e=>{e.preventDefault();const name=input.value.trim();const error=!name?'请输入标签':(items.has(name)||[...tags.children].some(b=>b.textContent===name))?'标签已存在':items.size>=4?'最多 4 个，请先移除一个':'';
   if(error){msg.textContent=error;input.focus();return}
   insert(name);open(false);msg.textContent='已添加 '+name;emit({tags:[...items]})
  }
 }
},
// 17. 本地模拟保存。同步防重入，只有成功时才改变已保存状态。
save:{
 title:'保存与重试',hint:'勾选失败选项，体验错误恢复',bg:'#e7dcff',
 css:`.save{position:relative;min-width:158px;background:#38266a;transition:min-width .3s,background .3s}.save[data-state=busy]{min-width:182px}
 .badge{display:grid;place-items:center;position:absolute;right:-4px;top:-6px;width:27px;height:27px;border-radius:50%;background:white;color:#38266a;box-shadow:0 2px 4px #0002}
 .badge svg{width:16px;stroke-width:3}.busy{border:2px solid #ded6ee;border-top-color:#38266a;border-radius:50%;width:16px;height:16px;animation:spin .8s linear infinite}
 @keyframes spin{to{transform:rotate(1turn)}}label{font-size:13px;display:flex;align-items:center;gap:6px;cursor:pointer;min-height:44px}input{accent-color:#38266a;width:17px;height:17px}
 .center{padding-top:39px;gap:13px}.save[data-state=error]{background:#922f3c}`,
 html:`<button class="pill save">${icon('pen')}<span>保存草稿</span><i class="badge" hidden></i></button><label><input type="checkbox">模拟下一次失败</label><output>仅在本页模拟</output>`,
 init({$,emit}){
  const b=$('button'),mark=$('.badge'),text=$('span'),fail=$('input'),out=$('output');let timer;
  b.onclick=()=>{
   if(b.dataset.state==='busy')return;
   const reject=fail.checked;fail.checked=false;fail.disabled=true;b.dataset.state='busy';b.setAttribute('aria-disabled','true');
   text.textContent='正在保存';out.textContent='模拟请求中';mark.hidden=false;mark.innerHTML='<i class="busy"></i>';emit({state:'busy'});
   timer=setTimeout(()=>{
    fail.disabled=false;b.removeAttribute('aria-disabled');b.dataset.state=reject?'error':'saved';text.textContent=reject?'重新保存':'再保存一次';mark.innerHTML=icon(reject?'close':'check');
    out.textContent=reject?'保存失败，草稿仍保留':'已保存到本次演示';animate(mark,[{transform:'scale(.35)'},{transform:'scale(1.3)'},{transform:'none'}]);
    emit({state:b.dataset.state})
   },1150)
  };
  return ()=>clearTimeout(timer)
 }
},
// 18. 展开后仍可通过 Tab 访问，Esc、外部点击或失焦均收起。
actions:{
 title:'浮动工具菜单',hint:'点加号切换图层、描边或标记',bg:'#d1e9ed',
 css:`.pad{position:relative;width:min(100%,285px);height:198px;border-radius:18px;background:radial-gradient(#45597833 .8px,transparent .9px) 0 0/12px 12px,#f2f9fa;box-shadow:0 6px 15px #1c3e511a}
 .tile{position:absolute;left:21%;top:24%;width:107px;height:107px;border-radius:24px;background:linear-gradient(150deg,#90b8ff,#4365f1 64%,#2849ba);transform:rotate(-12deg);transition:box-shadow .32s,transform .32s;box-shadow:0 5px 9px #2e469944}
 .tile.layer{transform:rotate(8deg) translate(-6px,-6px);box-shadow:6px 6px white,12px 12px #5c7aed,18px 18px white,24px 24px #9ab7ff}
 .tile.outline{outline:2px dashed #192857;outline-offset:5px}.tile svg{width:60px;height:60px;stroke:white;fill:#ffe057}
 .launcher{position:absolute;bottom:12px;right:12px;background:#192634;color:white;box-shadow:0 3px 9px #0003;z-index:2}.launcher svg{transition:transform .25s}.launcher[aria-expanded=true] svg{transform:rotate(135deg)}
 .choices{position:absolute;bottom:59px;right:12px;display:grid;gap:2px}.choices button{font-size:13px;background:white;border:1px solid #0001;box-shadow:0 1px 4px #0001;padding-inline:12px}.choices svg{width:16px}.choices [aria-pressed=true]{background:#193d6d;color:white}`,
 html:`<div class="pad"><div class="tile row" aria-hidden="true"></div><button class="launcher" aria-expanded="false" aria-controls="choices" aria-label="画布工具">${icon('plus')}</button><div class="choices" id="choices" role="group" aria-label="画布工具" hidden>${['图层','描边','标记'].map((t,i)=>`<button aria-pressed="false">${icon(['stack','pen','star'][i])}${t}</button>`).join('')}</div></div><output>原始图形</output>`,
 init({$,emit,host}){
  const pad=$('.pad'),b=$('.launcher'),list=$('.choices'),tile=$('.tile'),items=[...list.children];
  function open(on,focus=true){list.hidden=!on;b.setAttribute('aria-expanded',on);
   if(on){items.forEach((v,i)=>animate(v,[{transform:'translateY('+(3-i)*10+'px) scale(.8)',opacity:0},{transform:'none',opacity:1}],360-i*60));items[0].focus({preventScroll:true})}
   else if(focus)b.focus({preventScroll:true})
  }
  b.onclick=()=>open(list.hidden);
  items.forEach((item,i)=>item.onclick=()=>{
   const active=tile.classList.toggle(['layer','outline','star'][i]);item.setAttribute('aria-pressed',active);if(i===2)tile.innerHTML=active?icon('star'):'';
   const labels=['图层','描边','标记'].filter((_,i)=>items[i].getAttribute('aria-pressed')==='true');$('output').textContent=labels.join(' · ')||'原始图形';emit({labels});open(false)
  });
  pad.onkeydown=e=>{if(list.hidden)return;if(e.key==='Escape')open(false);if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();items[(items.indexOf(e.target)+(e.key==='ArrowDown'?1:2))%3].focus()}};
  const outside=e=>{if(!list.hidden&&!e.composedPath().includes(pad))open(false,false)};
  document.addEventListener('pointerdown',outside);document.addEventListener('focusin',outside);
  return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('focusin',outside)}
 }
},
// 19. 原生滑块负责数值，刻度与光源只是投影。
scrub:{
 title:'弹性调光',hint:'拖动刻度或按方向键，实时调节亮度',bg:'#222531',
 css:`article{color:#f6f6fa;--prism-focus:#fbd48c;background:radial-gradient(ellipse at 50% -20%,rgb(247 172 69 / var(--glow,.39)),transparent 67%),var(--prism-bg,#1b1d24)}
 .lamp{width:52px;height:52px;display:grid;place-items:center;border-radius:50%;color:#251701;background:#ffda8d;box-shadow:0 0 calc(86px * var(--glow,.6)) calc(26px * var(--glow,.6)) #ffb83e85;opacity:calc(.33 + .67 * var(--glow,.6))}
 .lamp svg{width:31px;height:31px}.reading{display:flex;gap:18px;align-items:center}
 output{font:bold 38px/1.4 system-ui;font-variant-numeric:tabular-nums;letter-spacing:-1px}
 .rail{position:relative;width:min(95%,310px);height:70px;margin-top:12px}
 .ticks{display:flex;position:absolute;inset:0 9px;justify-content:space-between;align-items:center;pointer-events:none}
 .ticks i{height:15px;width:2px;background:#ffffff4a;border-radius:5px;transition:height .14s,background .15s}
 input{position:absolute;inset:0;width:100%;height:100%;margin:0;appearance:none;background:transparent;cursor:ew-resize}
 input::-webkit-slider-thumb{appearance:none;width:18px;height:56px;border:5px solid #1b1d24;border-radius:12px;background:#ffe6ac}
 input::-moz-range-thumb{box-sizing:border-box;width:18px;height:56px;border:5px solid #1b1d24;border-radius:12px;background:#ffe6ac}`,
 html:`<div class="reading"><div class="lamp">${icon('sun')}</div><output></output></div><div class="rail"><div class="ticks" aria-hidden="true">${'<i></i>'.repeat(41)}</div><input type="range" value="64" aria-label="亮度百分比"></div>`,
 init({$,emit}){
  const r=$('input'),v=$('output'),ticks=[...$('.ticks').children];
  function paint(){const n=Number(r.value);$('article').style.setProperty('--glow',n/100);v.textContent=n+'%';r.setAttribute('aria-valuetext',v.textContent);
   ticks.forEach((el,i)=>{const d=Math.abs(i-n*.4);el.style.height=((i%5?14:25)+27*Math.exp(-d*d/6))+'px';el.style.background=i<=n*.4?'#ffda8d':'#ffffff4a'})
  }
  r.oninput=()=>{paint();emit({value:Number(r.value)})};r.onchange=()=>animate(v,[{transform:'scale(1.06)'},{transform:'none'}],260);paint()
 }
},
// 20. 提前松开、移出、焦点丢失和后台切换均取消。普通点击提供等价路径。
hold:{
 title:'长按解锁',hint:'按住约 1 秒，或点击两次确认',bg:'#f7dfad',
 css:`.hold{position:relative;overflow:hidden;min-width:212px;isolation:isolate;user-select:none;touch-action:none;-webkit-touch-callout:none;box-shadow:0 5px 0 #0003,0 10px 16px #63320026}
 .hold:before{content:'';position:absolute;inset:0;background:#32664f;z-index:-1;transform-origin:left;transform:scaleX(var(--fill,0))}.hold:active{transform:translateY(3px)}.hold[aria-pressed=true]{background:#32664f}
 .center{gap:18px}output{min-height:20px}
 @media(prefers-reduced-motion:reduce){.hold:before{display:none}}`,
 html:`<button class="pill hold" aria-pressed="false">${icon('lock')}<span>按住解锁</span></button><output>预览已锁定</output>`,
 init({$,emit}){
  const b=$('button'),msg=$('output'),txt=$('span');let raf,armed=false,locked=true,press=null,skip=false;
  function clear(){cancelAnimationFrame(raf);press=null;b.style.setProperty('--fill','0')}
  function rest(){clear();armed=false;txt.textContent=locked?'按住解锁':'重新锁定';msg.textContent=locked?'预览已锁定':'预览已解锁'}
  function change(){locked=!locked;rest();b.setAttribute('aria-pressed',!locked);$('svg').outerHTML=icon(locked?'lock':'check');emit({unlocked:!locked})}
  function cancel(){if(press)skip=true;rest()}
  function begin(id){
   skip=false;if(!locked||armed||press)return;
   press={id,t:performance.now()};msg.textContent='按住继续，移出取消';
   function step(now){if(!press)return;const n=Math.min(1,(now-press.t)/1050);b.style.setProperty('--fill',n);
    if(n===1){skip=true;change()}else raf=requestAnimationFrame(step)}
   raf=requestAnimationFrame(step)
  }
  b.onpointerdown=e=>{if(e.button!==0||!e.isPrimary)return;b.setPointerCapture(e.pointerId);begin(e.pointerId)};
  b.onpointermove=e=>{if(press?.id!==e.pointerId)return;const r=b.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cancel()};
  b.onpointerup=e=>{const r=b.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){cancel();skip=true;return}if(press?.id!==e.pointerId)return;const elapsed=performance.now()-press.t;clear();if(elapsed>280){skip=true;rest();msg.textContent='已取消，仍处于锁定状态'}};
  b.onlostpointercapture=e=>{if(press?.id===e.pointerId)cancel()};b.onpointercancel=cancel;b.onblur=cancel;
  b.onkeydown=e=>{if(e.key==='Escape')cancel();if(e.key===' '||e.key==='Enter'){if(e.repeat)e.preventDefault();else skip=false}};
  b.onclick=()=>{if(skip){skip=false;return}if(!locked||armed){change();return}armed=true;txt.textContent='确认解锁';msg.textContent='再点一次确认，移开焦点取消'};
  window.addEventListener('blur',cancel);document.addEventListener('visibilitychange',cancel);
  return ()=>{clear();window.removeEventListener('blur',cancel);document.removeEventListener('visibilitychange',cancel)}
 }
}
};
class PrismDemo extends HTMLElement{
 static get observedAttributes(){return ['kind']}
 connectedCallback(){this.render()}
 disconnectedCallback(){this.cleanup?.();this.cleanup=null}
 attributeChangedCallback(){if(this.isConnected)this.render()}
 render(){
  this.disconnectedCallback();
  const root=this.shadowRoot||this.attachShadow({mode:'open'}),kind=this.getAttribute('kind'),demo=Object.hasOwn(demos,kind)?demos[kind]:null;
  if(!demo){root.textContent='请选择有效的 Prism 组件';return}
  const num=13+Object.keys(demos).indexOf(kind);
  root.innerHTML=`<style>${base}article{--bg:${demo.bg}}${demo.css}
   @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
   @media(forced-colors:active){button,a{border:1px solid ButtonText}.liquid{display:none}input[type=range]{appearance:auto}}
   </style><article aria-label="${demo.title}"><header><b>${demo.title}</b><small>${num} / 36</small></header><div class="center">${demo.html}</div><footer>${demo.hint}</footer></article>`;
  const emit=detail=>this.dispatchEvent(new CustomEvent('prism-change',{detail:{kind,...detail},bubbles:true,composed:true}));
  this.cleanup=demo.init({$:s=>root.querySelector(s),emit,host:this})
 }
}
customElements.define('prism-demo',PrismDemo);
})();
