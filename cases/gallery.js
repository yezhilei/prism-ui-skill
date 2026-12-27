/* 对比窗直接加载网页，不保存访客操作。 */
(()=>{
 const studies=[
  ['fold','FOLD','Commerce','精品咖啡','Inspect the bag, choose a grind and review the cart.','放大包装，选择研磨度，核对购物袋。',
   'The first version uses a quantity menu and inline receipt. The redesign adds point zoom, quantity steppers and a cart you can reopen without losing your choices.',
   '初版用下拉框选数量，在表单下方显示合计。改造版支持点击局部放大、加减数量、随时重开购物袋，保留已选规格。'],
  ['vela','VELA','Hospitality','山间旅宿','Choose a stay and check the departure date.','选择人数和晚数，查看离店日期与费用。',
   'The same photo now fills the opening scene. Check the stay length, preview a quote and return to the dates to edit it. Try two nights for three people.',
   '同一张湖景照铺满首屏。试选三人两晚，核对离店日期和试算金额，再从摘要返回日期修改。滚动可查看入住说明。'],
  ['relay','RELAY','Analytics','电商分析','Scrub the trend line and export a CSV.','沿曲线查看明细，导出 CSV。',
   'The original time slider remains keyboard accessible. Point at the chart or select a date in the sortable table to inspect the same daily values.',
   '保留原有键盘时间轴，加入趋势小图与日期排序。沿曲线移动指针，或点表中日期，核对同一天的成交额与订单。'],
  ['phase','PHASE','Ticketing','演出票务','Find adjacent seats and preview a ticket.','试试连座推荐，生成模拟票根。',
   'Both builds enforce the same sold seats and four-seat limit. The new layout marks the stage and price bands. Try another adjacent pair with one click.',
   '两版的已售座位与四席上限相同。改造版增加舞台方向、分区票价和相邻座位推荐。再次点击推荐可更换组合。']
 ];
 const range=$('#reveal'),split=$('#split'),device=all('#device button');
 let selected=0,mobile=matchMedia('(max-width:600px)').matches,loaded=false;
 function words(){
  $('#caseGrid').innerHTML=studies.map(([id,name,en,zh,a,b],i)=>`<article class="study"><a href="cases/${id}.html"><img width="1280" height="800" loading="lazy" alt="${name}" src="cases/${id}.jpg"><span>↗</span></a><div><div><small>0${i+1}　/　${t(en,zh)}</small><h3>${name}</h3></div><a class="btn" href="#compare-${id}">${t('Compare','前后对比')} ↔</a></div><p>${t(a,b)}</p></article>`).join('');
  range.ariaLabel=t('Drag to compare the two pages','拖动比较两版页面');
  $('#caseTabs').innerHTML=studies.map(([,name],i)=>`<button data-i="${i}">${name}</button>`).join('');
  notes();slide()
 }
 function notes(){
  const [id,name,en,zh,a,b,x,y]=studies[selected];
  $('#caseLabel').textContent=t(en,zh);$('#caseTitle').textContent=name;
  $('#changes').textContent=t(x,y);
  $('#first').href='cases/'+id+'-before.html';$('#second').href='cases/'+id+'.html';
  all('#caseTabs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===selected));
  device.forEach((b,i)=>b.setAttribute('aria-pressed',Boolean(i)===mobile));
 }
 function slide(){
  split.style.setProperty('--cut',range.value+'%');range.setAttribute('aria-valuetext',t('First build ','初版 ')+range.value+'% · Prism UI '+(100-range.value)+'%')
 }
 function fit(){
  split.classList.toggle('phone',mobile);
  const width=mobile?390:1280;
  split.style.setProperty('--scale',split.clientWidth/width)
 }
 function render(){
  notes();fit();loaded=true;
  for(const [target,link] of [['#original','#first'],['#redesign','#second']]){
   const el=document.createElement('iframe');el.tabIndex=-1;el.title=$(link).textContent;el.src=$(link).href;el.setAttribute('scrolling','no');$(target).replaceChildren(el)
  }
 }
 function pick(i){
   selected=i;range.value=39;slide();render()
 }
 function route(){
   const i=studies.findIndex(([id])=>location.hash==='#compare-'+id);
   if(i!==-1){pick(i);$('#compare').scrollIntoView()}
 }
 range.oninput=slide;
 device.forEach((b,i)=>b.onclick=()=>{mobile=Boolean(i);notes();fit()});
 $('#caseTabs').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  pick(Number(b.dataset.i));history.replaceState(null,'','#compare-'+studies[selected][0])
 };
 $('#copyCase').onclick=()=>{
   const [id,name,en,zh,a,b,x,y]=studies[selected];
   copy(t('$prism-ui Redesign the '+name+' '+en+' page. '+x+' Preserve pricing, data and keyboard access. Test at desktop and mobile widths.','$prism-ui 改造 '+name+' 的'+zh+'页面。'+y+' 保留原始数据和业务规则，支持键盘与减少动态效果，实测桌面与手机布局。'))
 };
 $('#caseGrid').onclick=e=>{if(e.target.closest('a')?.hash===location.hash&&location.hash.startsWith('#compare-'))route()};
 // 语言切换会改变上方列表的高度，保留当前阅读位置。
 let anchor,previousY;
 $('#lang').addEventListener('click',()=>{
  anchor=[$('#install'),$('#compare'),$('#show'),$('#play')].find(el=>el.getBoundingClientRect().top<innerHeight*.4);
  previousY=anchor?.getBoundingClientRect().top;
 },true);
 $('#lang').addEventListener('click',()=>{
  words();
  if(anchor){
   const offset=scrollY+anchor.getBoundingClientRect().top-previousY;
   scrollTo({top:offset,behavior:'instant'});
   requestAnimationFrame(()=>scrollTo({top:offset,behavior:'instant'}))
  }
 });
 window.addEventListener('hashchange',route);
 new ResizeObserver(fit).observe(split);
 words();fit();route();
 window.addEventListener('load',()=>{
  if(location.hash==='#show')$('#show').scrollIntoView({behavior:'instant'});
  if(/^#compare(?:-|$)/.test(location.hash))$('#compare').scrollIntoView({behavior:'instant'})
 },{once:true});
 new IntersectionObserver(([e],o)=>{if(e.isIntersecting){if(!loaded)render();o.disconnect()}},{rootMargin:'400px'}).observe(split)
})();
