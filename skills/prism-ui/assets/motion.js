/* 原生运动工具。时间单位为秒，速度为每秒移动的 CSS 像素。 */
(() => {
  'use strict';
  if (window.PrismMotion) return;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (x,min,max) => Math.max(min,Math.min(max,x));
  const rubber = (d,limit=60) => Math.sign(d)*limit*(1-1/(1+Math.abs(d)/limit));
  // 用小步长积分，使低帧率时的弹簧与碰撞保持稳定。
  function loop(step,paint,finish) {
    let id=0,last=0;
    function stop(){cancelAnimationFrame(id);id=0}
    function settle(){stop();finish();paint()}
    function tick(now){
      id=0;
      if(media.matches || document.hidden){settle();return}
      const dt=clamp((now-last)/1000,0,.05);
      last=now;
      const n=Math.max(1,Math.ceil(dt*120));
      for(let i=0;i<n;i++)if(!step(dt/n)){settle();return}
      paint();id=requestAnimationFrame(tick)
    }
    function start(){
      if(media.matches || document.hidden){settle();return}
      if(!id){last=performance.now();id=requestAnimationFrame(tick)}
    }
    function sync(){if(id && (media.matches||document.hidden))settle()}
    media.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    function destroy(){stop();media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)}
    return {start,stop,settle,destroy}
  }
  function spring(render,{initial=0,stiffness=230,damping=20}={}){
    let x=initial,v=0,target=x;
    const runner=loop(dt=>{
      v+=((target-x)*stiffness-damping*v)*dt;
      x+=v*dt;
      return Math.abs(target-x)>.015 || Math.abs(v)>.07
    },()=>render(x),()=>{x=target;v=0});
    render(x);
    return {
      get value(){return x},
      jump(value){target=value;runner.settle()},
      to(value,speed=v){target=value;v=speed;runner.start()},
      destroy:runner.destroy
    }
  }
  // 指针捕获配合触屏原生滚动。松手长时间静止时不继承旧速度。
  function drag(el,{start,move,end}){
    let active=null;
    const controller=new AbortController();
    const on=(type,fn)=>el.addEventListener(type,fn,{signal:controller.signal});
    on('pointerdown',e=>{
      if(active || e.button!==0 || !e.isPrimary)return;
      const state={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,vx:0,vy:0,dx:0,dy:0};
      if(start?.(e)===false)return;
      active=state;el.setPointerCapture(e.pointerId)
    });
    on('pointermove',e=>{
      const p=active;if(p?.id!==e.pointerId)return;
      const dt=Math.max(5,e.timeStamp-p.t)/1000,dx=e.clientX-p.x,dy=e.clientY-p.y;
      p.vx=clamp(.4*p.vx+.6*dx/dt,-1700,1700);
      p.vy=clamp(.4*p.vy+.6*dy/dt,-1700,1700);
      p.dx+=dx;p.dy+=dy;p.x=e.clientX;p.y=e.clientY;p.t=e.timeStamp;
      move(p,e)
    });
    function finish(cancelled,e){
      const p=active;
      if(!p || (e && e.pointerId!==p.id))return;
      active=null;
      if(cancelled || e.timeStamp-p.t>90)p.vx=p.vy=0;
      if(el.hasPointerCapture(p.id))el.releasePointerCapture(p.id);
      end(p,cancelled)
    }
    on('pointerup',e=>finish(false,e));
    for(const type of ['pointercancel','lostpointercapture'])on(type,e=>finish(true,e));
    window.addEventListener('blur',()=>finish(true),{signal:controller.signal});
    return ()=>{controller.abort();finish(true)}
  }
  // 两个等质量圆盘，先清除重叠，只在互相接近时计算法向冲量。
  function collide(a,b,restitution=.82){
    const dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy),overlap=a.r+b.r-dist;
    if(overlap<=0)return false;
    const nx=dist?dx/dist:1,ny=dist?dy/dist:0;
    a.x-=nx*overlap/2;a.y-=ny*overlap/2;b.x+=nx*overlap/2;b.y+=ny*overlap/2;
    const relative=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
    if(relative>=0)return false;
    const impulse=-(1+restitution)*relative/2;
    a.vx-=impulse*nx;a.vy-=impulse*ny;b.vx+=impulse*nx;b.vy+=impulse*ny;
    return true
  }
  // 由宿主同步提交新视图。动画只增强已经可操作的终态。
  function navigatorFor(stage){
    let running=[],previous=null;
    function stop(){for(const anim of running)anim.cancel();running=[];previous?.remove();previous=null}
    function play(el,frames,duration=480){
      if(!el || !el.animate)return;
      const anim=el.animate(frames,{duration,easing:'cubic-bezier(.2,.76,.23,1)'});
      running.push(anim);
      anim.onfinish=anim.oncancel=()=>{running=running.filter(a=>a!==anim);if(!running.length){previous?.remove();previous=null}}
    }
    function change({mode='shared',from,commit,back=false,backdrop}){
      stop();
      const first=from?.getBoundingClientRect();
      // 只接收宿主提供的静态副本，不复制业务表单或活动控件。
      if(mode!=='shared' && backdrop && !media.matches && !document.hidden && stage.animate){
        previous=backdrop();
        if(previous){previous.inert=true;previous.setAttribute('aria-hidden','true');stage.before(previous)}
      }
      const {to,focus,content}=commit()||{};
      focus?.focus({preventScroll:true});
      if(media.matches||document.hidden){stop();return}
      const last=to?.getBoundingClientRect();
      if(mode==='shared'&&first?.width&&first.height&&last?.width&&last.height){
        const x=first.left-last.left,y=first.top-last.top;
        play(to,[{transformOrigin:'0 0',transform:`translate(${x}px,${y}px) scale(${first.width/last.width},${first.height/last.height})`},{transformOrigin:'0 0',transform:'none'}],560);
        if(content!==to)play(content,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],390)
      }else if(mode==='iris'){
        const r=stage.getBoundingClientRect(),origin=back?last:first;
        const x=origin?origin.left+origin.width/2-r.left:r.width/2;
        const y=origin?origin.top+origin.height/2-r.top:r.height/2;
        const radius=Math.ceil(Math.hypot(Math.max(Math.abs(x),Math.abs(r.width-x)),Math.max(Math.abs(y),Math.abs(r.height-y))));
        play(stage,[{clipPath:`circle(4px at ${x}px ${y}px)`},{clipPath:`circle(${radius}px at ${x}px ${y}px)`}],570)
      }else{
        if(previous)play(previous,[{transform:'none'},{transform:`translateX(${back?1:-1}28%)`}],430);
        play(stage,[{opacity:previous?1:.18,transform:`translateX(${back?-1:1}00%)`},{opacity:1,transform:'none'}],430)
      }
    }
    function sync(){if(media.matches||document.hidden)stop()}
    media.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
    window.addEventListener('resize',stop);
    return {change,stop,destroy(){stop();media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);window.removeEventListener('resize',stop)}}
  }
  window.PrismMotion={loop,spring,rubber,drag,clamp,collide,navigatorFor,get reduced(){return media.matches}};
})();
