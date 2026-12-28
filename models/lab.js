// 给三个独立页面相同的布局视口，按容器实际宽度缩放，切换尺寸时保留交互状态。
(() => {
 const grid=document.querySelector('.model-grid');
 const sizes=document.querySelectorAll('#models [data-size]');
 const frames=[...grid.querySelectorAll('iframe')];
 function fit(){
   for(const frame of frames) {
     frame.style.setProperty('--fit',frame.parentElement.getBoundingClientRect().width/Number(frame.width));
   }
 }
 const observer=new ResizeObserver(fit);
 for(const frame of frames) observer.observe(frame.parentElement);
 for(const choice of sizes) choice.onclick=()=>{
   const wide=choice.dataset.size==='1280';
   for(const button of sizes)button.setAttribute('aria-pressed',button===choice);
   grid.classList.toggle('wide',wide);
   for(const frame of frames){
     frame.width=wide?1280:390;
     frame.height=wide?800:844;
   }
   fit();
 };
 fit();
})();
