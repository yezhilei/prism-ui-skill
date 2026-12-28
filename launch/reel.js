(()=>{
 const film=document.querySelector('#film');
 const player=film.querySelector('video');
 const buttons=[...film.querySelectorAll('.cue button')];
 const cuts=[...film.querySelectorAll('[data-cut]')];
 const versions={
  en:['prism-ui-en','cover-en','English'],
  zh:['prism-ui','cover','中文'],
  vertical:['vertical','cover-vertical','中文 9:16']
 };
 let pinned=false;
 function active(){
  const current=buttons.filter(b=>Number(b.dataset.at)<=player.currentTime).pop();
  buttons.forEach(b=>b===current?b.setAttribute('aria-current','time'):b.removeAttribute('aria-current'))
 }
 async function play(){
  try{await player.play()}catch(error){if(error.name!=='AbortError')player.focus()}
 }
 function select(key){
  if(film.dataset.edition===key)return;
  const [file,cover,label]=versions[key];
  const time=player.ended?0:player.currentTime, resume=!player.paused;
  film.dataset.edition=key;
  cuts.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cut===key)));
  player.poster='launch/'+cover+'.jpg';
  player.setAttribute('aria-label','Prism UI · '+label+' · 32 s');
  const src='launch/'+file+'.mp4';
  film.querySelector('#film-download').href=src;
  if(player.getAttribute('src')!==src){
   player.pause();
   player.src=src;
   if(time>0||resume)player.load();
   // 浏览器会在新版本可以定位时跳到同一帧。
   if(time>0)player.currentTime=time;
   if(resume)play()
  }
 }
 const automatic=()=>select(document.documentElement.lang.startsWith('zh')?'zh':'en');
 function route(){
  const match=location.hash.match(/^#film-(en|zh|vertical)$/);
  if(match){
   pinned=true;
   select(match[1]);
   film.scrollIntoView({behavior:'instant'})
  }else if(!pinned)automatic()
 }
 for(const b of cuts)b.onclick=()=>{
  pinned=true;
  select(b.dataset.cut);
  history.replaceState(history.state,'','#film-'+b.dataset.cut)
 };
 for(const b of buttons)b.onclick=()=>{player.currentTime=Number(b.dataset.at);play()};
 player.addEventListener('timeupdate',active);
 document.querySelector('#lang').addEventListener('click',()=>{if(!pinned)automatic()});
 film.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>player.pause()));
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)player.pause()}).observe(film);
 window.addEventListener('hashchange',route);
 route()
})();
