/* 原创旋转曲面镜头。截面坐标为示意单位，与真实光学参数无关。 */
(()=>{
'use strict';
const TAU=Math.PI*2;
const vs=`
attribute vec3 aPos,aNormal;
attribute vec2 aUV;
attribute float aShift,aKind;
uniform vec2 uRot,uSize;
uniform float uExplode;
varying vec3 n,p;
varying vec2 uv;
varying float kind;
vec3 rotate(vec3 v){
 vec2 c=cos(uRot),s=sin(uRot);
 v.yz=mat2(c.y,s.y,-s.y,c.y)*v.yz;
 v.xz=mat2(c.x,-s.x,s.x,c.x)*v.xz;
 return v;
}
void main(){
 vec3 v=aPos;v.z+=uExplode*aShift;
 p=rotate(v);n=rotate(aNormal);uv=aUV;kind=aKind;
 float w=1.-p.z/10.;
 gl_Position=vec4(p.xy*uSize,-p.z*.13,w);
}`;
const fs=`
precision highp float;
varying vec3 n,p;
varying vec2 uv;
varying float kind;
uniform vec3 uMetal;
uniform float uLight;
uniform sampler2D uMark;
float bell(float x,float center,float width){float t=(x-center)/width;return exp(-t*t);}
void main(){
 vec3 N=normalize(n),V=normalize(vec3(0.,0.,10.)-p),R=reflect(-V,N);
 vec3 L=normalize(vec3(sin(uLight),.65,cos(uLight)));
 float nl=dot(N,L),f=pow(1.-clamp(abs(dot(N,V)),0.,1.),3.);
 float white=bell(dot(R,L),1.,.20)+.48*bell(dot(R,vec3(-.47,.75,-.45)),.9,.15);
 float strip=bell(dot(R,normalize(vec3(cos(uLight),.08,-sin(uLight)))),.43,.105);
 float rim=bell(R.y,.62,.12)+.55*bell(R.y,-.78,.12);
 float rough=fract(sin(dot(floor(uv*vec2(2200.,800.)),vec2(12.9898,78.233)))*43758.54)-.5;
 vec3 metal=uMetal;
 if(kind>0.5 && kind<1.5)metal=vec3(.105,.115,.127);
 if(kind>1.5 && kind<2.5)metal=vec3(.65,.66,.66);
 if(kind>2.5 && kind<3.5)metal=vec3(.94,.33,.065);
 if(kind>7.5)metal=vec3(.9,.65,.26);
 float gloss=kind>1.5&&kind<3.5?.9:.49;
 if(kind>3.5&&kind<4.5){
   float grooves=cos(uv.x*6.283185*128.);
   metal*=.78+.21*grooves;gloss*=.6+.35*sin(uv.x*6.283185*128.);
 }
 vec3 col=metal*(.55+.52*max(nl,0.)+.18*N.y+rough*.08);
 col+=gloss*(white*.45+strip*.31+rim*.11+f*.24)*vec3(.93,.97,1.);
 if(kind>4.5&&kind<5.5){
   vec2 q=uv*2.-1.;float r=length(q);
   float d=length(q-vec2(.07,-.04));
   vec3 glass=vec3(.017,.024,.038);
   glass+=vec3(.018,.13,.16)*bell(r,.74,.22)+vec3(.07,.022,.16)*bell(d,.52,.15);
   glass+=vec3(.07,.046,.02)*bell(r,.94,.016);
   float a=atan(q.y,q.x)+.35;
   float iris=.38/cos(mod(a, .6981317)-.349066);
   glass*=.25+.75*smoothstep(iris-.005,iris+.009,r);
   glass+=vec3(.02,.035,.05)*smoothstep(iris,iris+.01,r)*(.5+.5*cos(9.*a+10.*r));
   vec2 h=q+vec2(-.43*sin(uLight),-.35);
   glass+=vec3(.22,.55,.81)*exp(-dot(h,h)*13.)+vec3(.39,.54,.56)*exp(-dot(h,h)*108.);
   glass+=vec3(.22,.09,.33)*bell(length(q+vec2(.22,.19)),.65,.13);
   glass+=vec3(.74,.98,1.)*bell(dot(R,L),1.,.038)*.48+vec3(.25,.12,.07)*white;
   col=glass*(.54+.46*(1.-smoothstep(.78,1.,r)));
 }
 if(kind>5.5&&kind<7.5){
   vec4 ink=texture2D(uMark,vec2(uv.x,uv.y*.5+(kind>6.5?.5:0.)),kind>6.5?-2.4:-.6);
   col=mix(col,ink.rgb,ink.a*.96);
 }
 gl_FragColor=vec4(col,1.);
}`;
// 同一张图集同时容纳正面环形字与侧面刻线。
function markings(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=2048;
 const c=canvas.getContext('2d');
 c.fillStyle='#f1eee6';c.textAlign='center';c.textBaseline='middle';
 c.save();c.translate(1024,512);c.scale(2,1);c.font='bold 42px Arial';
 for(const [txt,start] of [['P R I S M    O P T I C S',0],['5 0  m m    1 : 1 . 4',Math.PI],['Ø 7 2',1.57],['O R B I T',-1.57]]){
  c.save();c.rotate(start-(txt.length-1)*.054/2);
  for(const ch of txt){c.fillText(ch,0,-435);c.rotate(.054)}c.restore()
 }
 c.restore();c.font='bold 51px Arial';
 c.save();c.translate(0,1024);c.scale(1,5.2);
 for(let i=0;i<120;i++){let x=i*2048/120;c.fillRect(x,24,4,i%5===0?34:15)}
 const marks=['1.4','2','2.8','4','5.6','8','11','16','22','A','∞','0.8','1','1.2','1.5','2','3','5','10','∞'];
 marks.forEach((t,i)=>{c.fillStyle=t==='A'?'#ff7537':'#f2efe7';c.fillText(t,(i+.5)*2048/marks.length,98)});
 c.fillStyle='#ff6739';c.fillRect(440,137,9,54);c.fillRect(1460,137,9,54);c.restore();return canvas
}
function geometry(){
 const data=[];
 // 有序截面绕局部 Z 轴旋转。每段独立法线保留真实倒角。
 function lathe(points,kind,shift){
  const steps=160;
  for(let j=1;j<points.length;j++){
   const [r0,z0]=points[j-1],[r1,z1]=points[j];
   const length=Math.hypot(z1-z0,r1-r0);if(!length)continue;
   const nr=(z0-z1)/length,nz=(r1-r0)/length;
   function vertex(i,edge){
    const u=i/steps,angle=u*TAU,x=Math.cos(angle),y=Math.sin(angle);
    const r=edge?r1:r0,z=edge?z1:z0;
    const face=kind===5||kind===6,div=kind===6?2.1:points.at(-1)[0]*2;
    data.push(r*x,r*y,z,nr*x,nr*y,nz,face?.5+r*x/div:u,face?.5-r*y/div:edge,shift,kind)
   }
   for(let i=0;i<steps;i++){
    vertex(i,0);vertex(i,1);vertex(i+1,1);
    vertex(i,0);vertex(i+1,1);vertex(i+1,0)
   }
  }
 }
 function ring(outer,inner,front,back,kind,shift,bevel=.016){
  const e=Math.min(bevel,(front-back)*.33,(outer-inner)*.32);
  lathe([[inner,front-e],[inner+e,front],[outer-e,front],[outer,front-e],[outer,back+e],[outer-e,back],[inner+e,back],[inner,back+e],[inner,front-e]],kind,shift)
 }
 function glass(radius,z,depth,shift){
  const points=[];
  for(let i=0;i<=28;i++){const t=i/28;points.push([radius*t,z-depth*t*t])}
  lathe(points,5,shift);
  lathe([[radius,z-depth],[radius,z-depth-.07],[0,z-depth-.07]],1,shift)
 }
 // 前部遮光圈和铭牌
 ring(1.058,.978,1.06,.885,0,1.28);
 ring(1.05,.725,.99,.875,1,1.28);
 lathe([[.75,.996],[.977,.996]],6,1.28);
 for(let i=0;i<5;i++)ring(.765,.716+i*.006,1.002-i*.021,.986-i*.021,1,1.28,.004);
 ring(1.06,1.02,.958,.938,2,1.28);
 // 镀膜镜片和聚焦环
 glass(.74,.932,.124,.58);
 ring(.777,.708,.834,.688,1,.58);
 ring(.783,.766,.799,.764,2,.58);
 ring(1.057,.797,.87,.757,0,0);
 ring(1.072,.796,.747,.105,1,0);
 lathe([[1.075,.724],[1.075,.132]],4,0);
 for(let i=0;i<3;i++)ring(1.069,1.02,.10-i*.029,.082-i*.029,1,0,.004);
 ring(1.055,.74,.009,-.058,3,0);
 ring(1.053,.735,-.06,-.46,0,0);
 lathe([[1.054,-.087],[1.054,-.413]],7,0);
 ring(1.059,.757,-.444,-.479,1,0);
 // 后组与卡口
 glass(.682,-.15,.08,-.63);
 ring(.746,.648,-.204,-.531,1,-.63);
 ring(.748,.69,-.292,-.325,2,-.63);
 ring(1.01,.61,-.5,-.717,0,-1.18);
 ring(.966,.6,-.72,-.811,1,-1.18);
 ring(.94,.53,-.798,-.948,2,-1.18);
 ring(.834,.47,-.94,-1.04,1,-1.18);
 ring(.824,.725,-1.033,-1.064,8,-1.18);
 ring(.71,.445,-1.042,-1.10,2,-1.18);
 lathe([[.46,-1.06],[0,-1.06]],1,-1.18);
 return new Float32Array(data)
}
function build(gl){
 let program=gl.createProgram(),buffer=gl.createBuffer(),tex=gl.createTexture();
 const shaders=[];
 function dispose(){gl.deleteBuffer(buffer);gl.deleteTexture(tex);gl.deleteProgram(program);shaders.forEach(s=>gl.deleteShader(s))}
 try{
  for(const [type,code] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
   const shader=gl.createShader(type);shaders.push(shader);gl.shaderSource(shader,code);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(program,shader)
  }
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const arr=geometry();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);
  for(const [name,size,off] of [['aPos',3,0],['aNormal',3,3],['aUV',2,6],['aShift',1,8],['aKind',1,9]]){
   const id=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,size,gl.FLOAT,false,40,off*4)
  }
  gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,markings());gl.generateMipmap(gl.TEXTURE_2D);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
  const uni=name=>gl.getUniformLocation(program,name);
  const rot=uni('uRot'),size=uni('uSize'),explosion=uni('uExplode'),metal=uni('uMetal'),light=uni('uLight');
  function draw({yaw,pitch,explode,zoom,color,angle}){
   const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
   const fit=Math.min(w,h)*zoom/(1.85+.64*explode+Math.max(0,1-w/h)*.34*explode);
   gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform2f(rot,yaw,pitch);gl.uniform2f(size,fit/w,fit/h);
   gl.uniform1f(explosion,explode);gl.uniform3fv(metal,color);gl.uniform1f(light,angle);
   gl.drawArrays(gl.TRIANGLES,0,arr.length/10)
  }
  return {draw,dispose}
 }catch(e){dispose();throw e}
}
window.PrismOptic={build};
})();
