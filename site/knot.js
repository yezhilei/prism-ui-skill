/* 用闭合曲线的局部坐标生成管面，材质与光带在片元着色器内计算。 */
(()=>{
 const canvas=document.querySelector('#knot'),box=canvas.parentElement,controls=box.querySelector('.tools'),pause=box.querySelector('#pause'),chips=[...box.querySelectorAll('.finishes button')];
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true}),reduced=matchMedia('(prefers-reduced-motion:reduce)');
 function onFailure(){canvas.setAttribute("aria-hidden","true")}
 function fallback(){onFailure();controls.hidden=true;controls.style.display='none';canvas.style.display='none';box.style.background='center / contain no-repeat url("site/opal.webp")'}
 if(!gl)return fallback();
 const program=gl.createProgram();
 function shader(type,source){
   const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
   gl.attachShader(program,s)
 }
 shader(gl.VERTEX_SHADER,`
 attribute vec3 position,normal;
 attribute vec2 uv;
 uniform vec2 ratio;
 uniform vec3 angle;
 varying vec3 N,P;
 varying vec2 T;
 mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 vec3 turn(vec3 p){p.xy=rot(angle.z)*p.xy;p.yz=rot(angle.x)*p.yz;p.xz=rot(angle.y)*p.xz;return p;}
 void main(){P=turn(position);N=turn(normal);T=uv;
 gl_Position=vec4((P.xy+vec2(.10,.12))*ratio,-P.z*.14,1.-P.z*.037);}`);
 shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec3 N,P;
 varying vec2 T;
 uniform float finish,phase;
 float band(float x,float w){return exp(-x*x/(w*w));}
 void main(){
 vec3 n=normalize(N),eye=normalize(vec3(-P.xy,27.-P.z));
 float f=clamp(1.-abs(dot(n,eye)),0.,1.);
 vec3 r=reflect(-eye,n);
 float wave=T.y*46.+T.x*3.;
 float rib=sin(wave);
 float y=r.y+.28*r.x+.24*sin(3.*r.x+phase+P.y*.73)+.012*rib;
 float h=.36+.10*P.x-.072*P.y+.075*r.z+.12*sin(y*3.+phase)+.17*f;
 vec3 hue=.54+.46*cos(4.3*h+vec3(1.2,-.58,-1.75));
 hue=mix(hue,vec3(.14,.92,.79),smoothstep(.5,1.,-r.x)*.8);
 hue=mix(hue,vec3(.95,.49,.95),band(h-1.03,.15)*.72);
 if(finish>1.5)hue=mix(vec3(.92,.11,.018),vec3(1.,.81,.32),.55+.45*cos(h*5.));
 else if(finish>.5)hue=vec3(.76,.82,.89);
 float lobe=.14+.23*n.y+.47*band(y-.52,.46)+.28*band(y+.75,.33);
 vec3 color=hue*max(.1,lobe);
 color+=hue*(.64*band(y+.18,.2)+.37*band(r.x-.77,.2)+.34*f);
 color*=.35+.65*smoothstep(.0,.35,abs(y-.1));
 color+=mix(hue,vec3(1.),.65)*(.65*band(y-.64,.14)+.82*band(y+.25,.045)+.64*band(r.x+.82,.064));
 color+=vec3(.85,.95,1.)*(.84*band(y-.15,.022)+.76*band(y+.94,.055)+.47*band(r.x-.48,.03));
 color+=mix(hue,vec3(1.),.52)*pow(f,3.)+.045*hue*sin(wave)+.07*pow(.5+.5*rib,8.);
 color*=.55+.52*smoothstep(-1.65,1.45,P.z);
 gl_FragColor=vec4(pow(max(color,vec3(0.)),vec3(.92)),1.);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return fallback();
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
 const {cos,sin,PI}=Math,tau=2*PI;
 const unit=a=>a.map(n=>n/Math.hypot(...a)),cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
 const point=t=>[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.13*sin(3*t)];
 const v=[],idx=[],m=400,k=104;
 for(let i=0;i<=m;i++){
   const t=i/m*tau,p=point(t),q=point(t-.001),a=unit(point(t+.001).map((x,j)=>x-q[j])),b=unit(cross(a,[0,0,1])),c=cross(a,b);
   for(let j=0;j<=k;j++){
     const u=j/k*tau,n=b.map((x,d)=>x*cos(u)+c[d]*sin(u)),radius=.782+.065*cos(3*t);
     v.push(...p.map((x,d)=>x+n[d]*radius),...n,t,u);
     const s=i*(k+1)+j;if(i<m&&j<k)idx.push(s,s+1,s+k+1,s+1,s+k+2,s+k+1)
   }
 }
 function buffer(type,arr){gl.bindBuffer(type,gl.createBuffer());gl.bufferData(type,arr,gl.STATIC_DRAW)}
 buffer(gl.ARRAY_BUFFER,new Float32Array(v));buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx));
 for(const [key,size,offset] of [['position',3,0],['normal',3,12],['uv',2,24]]){
   const a=gl.getAttribLocation(program,key);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,size,gl.FLOAT,false,32,offset)
 }
 const loc=s=>gl.getUniformLocation(program,s),angle=loc('angle'),ratio=loc('ratio'),phase=loc('phase'),finish=loc('finish');
 let playing=!reduced.matches,onScreen=true,frame=0,time=0,pitch=0,yaw=0,x=0,y=0,dx=0,dy=0,vx=0,vy=0,last=0,hold=null;
 function queue(){if(!frame&&onScreen&&!document.hidden)frame=requestAnimationFrame(render)}
 function render(now){
   frame=0;if(!onScreen)return;
   const dt=Math.min((now-last)/1000,.04);last=now;
   if(playing)time+=dt;
   if(!hold){yaw+=vx*dt;pitch+=vy*dt;vx*=Math.exp(-5*dt);vy*=Math.exp(-5*dt)}
   x+=(dx-x)*.12;y+=(dy-y)*.12;
   const w=canvas.width,h=canvas.height,s=Math.min(w,h)*.237;
   const scroll=playing?Math.min(1,scrollY/h):0;
   gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform2f(ratio,s/w,s/h);
   gl.uniform3f(angle,pitch-.23+y+.24*sin(time*.57),yaw+.26+x+.4*sin(time*.37)+scroll*.66,.66+.19*sin(time*.43)+scroll*.48);
   gl.uniform1f(phase,time*.45);
   gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);
   if(playing||Math.abs(vx)+Math.abs(vy)+Math.abs(dx-x)+Math.abs(dy-y)>.002)queue()
 }
 new ResizeObserver(()=>{const d=Math.min(devicePixelRatio,2,1500/canvas.clientWidth);canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d;queue()}).observe(canvas);
 new IntersectionObserver(([e])=>{onScreen=e.isIntersecting;queue()}).observe(canvas);
 document.addEventListener('visibilitychange',queue);
 canvas.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;hold=e;vx=vy=0;canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{
   if(hold&&e.pointerId===hold.pointerId){
    const a=(e.clientX-hold.clientX)*.011,b=(e.clientY-hold.clientY)*.011;
    yaw-=a;pitch-=b;
    const rate=1000/Math.max(16,e.timeStamp-hold.timeStamp);
    if(playing){vx=-a*rate;vy=-b*rate}hold=e;queue()
   }else if(playing&&e.pointerType==='mouse'){dx=(.5-e.offsetX/canvas.clientWidth)*.5;dy=(.5-e.offsetY/canvas.clientHeight)*.5}
 };
 canvas.onpointerleave=()=>{dx=dy=0};
 canvas.onlostpointercapture=()=>{hold=null;queue()};
 canvas.onkeydown=e=>{if(!['Home','ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return;
   e.preventDefault();vx=vy=0;if(e.key==='Home')yaw=pitch=time=0;
   yaw+=({ArrowLeft:.28,ArrowRight:-.28})[e.key]||0;pitch+=({ArrowUp:.28,ArrowDown:-.28})[e.key]||0;queue()};
 chips.forEach((chip,i)=>chip.onclick=()=>{chips.forEach(b=>b.setAttribute('aria-pressed',b===chip));gl.uniform1f(finish,i);document.documentElement.dataset.finish=i;queue()});
 function toggle(on){playing=on;vx=vy=0;pause.dataset.icon=on?'pause':'play';pause.dataset.label=on?'Pause|暂停':'Play|播放';window.paintIcon(pause);queue()}
 pause.onclick=()=>toggle(!playing);reduced.onchange=e=>toggle(!e.matches);toggle(playing);
 canvas.addEventListener('webglcontextlost',fallback)
})();
