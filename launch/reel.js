/* 时间码定位影片，文字链接打开对应的可操作示例。 */
(()=>{
 const player=document.querySelector('#film video');
 const buttons=[...document.querySelectorAll('.cue button')];
 function active(){
  const current=buttons.filter(b=>Number(b.dataset.at)<=player.currentTime).pop();
  buttons.forEach(b=>b===current?b.setAttribute('aria-current','time'):b.removeAttribute('aria-current'))
 }
 for(const b of buttons)b.onclick=async()=>{
   player.currentTime=Number(b.dataset.at);
   try{await player.play()}catch{player.focus()}
 };
 player.addEventListener('timeupdate',active);
 document.querySelectorAll('#film a,.watch').forEach(a=>a.addEventListener('click',()=>player.pause()));
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)player.pause()}).observe(player)
})();
