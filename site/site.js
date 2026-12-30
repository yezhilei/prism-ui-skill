'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const paths={
 star:'M12 2 15 8.5 22 9.4 17 14.5 18 22 12 18.5 6 22 7 14.5 2 9.4 9 8.5Z',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M12 7a5 5 0 1 1 0 10 5 5 0 1 1 0-10Z',
 moon:'M20 15A9 9 0 0 1 9 3a9.2 9.2 0 1 0 11 12Z',
 terminal:'M4 5l7 7-7 7m9-1h7',down:'M12 3v17m-7-7 7 7 7-7',arrow:'M5 19 19 5M6 5h13v13',
 drag:'M3 12h18M6 9l-3 3 3 3m12-6 3 3-3 3M12 3v18M9 6l3-3 3 3m-6 12 3 3 3-3',
 pause:'M8 5v14M16 5v14',play:'M6 4v16l13-8Z',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 6 5 5',
 copy:'M9 8h11v13H9zM5 16H3V3h11v2',link:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2'
};
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n==='pause'?2.6:1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
let cn=/^zh/i.test(navigator.language),light=false;
try{cn=(localStorage.lang|| (cn?'zh':'en'))==='zh';light=localStorage.theme==='light'}catch{/* 在受限模式下只保留当前会话设置。 */}
const t=(en,zh)=>cn?zh:en;
window.paintIcon=b=>{
  if(b.dataset.icon){b.querySelector('svg')?.remove();b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon))}
  if(b.dataset.label)b.title=b.ariaLabel=t(...b.dataset.label.split('|'))
};
const groups=[['Essentials','基础交互',1,12,'#8dffe3'],['Buttons & gestures','按钮与手势',13,20,'#be9bff'],['Physics & transitions','物理与转场',21,28,'#ffc58b'],['Scroll & 3D','滚动与 3D',29,36,'#84c4ff'],['Tactile studies','触感实验',37,42,'#ffa5c1'],['Premium motion','精细动效',43,47,'#abe7cd']];
const pad=i=>String(i).padStart(2,'0');
// 用六组参数曲线区分导航类别。
function art(i){
 let nodes='';
 for(let j=0;j<18;j++){
   const f=j/17;
   nodes+= [
    `<ellipse cx="0" cy="0" rx="42" ry="17" transform="rotate(${j*7})"/>`,
    `<rect x="-30" y="-30" width="60" height="60" rx="13" transform="translate(${f*27-14} ${12-24*f}) rotate(${j*3})"/>`,
    `<ellipse rx="17" ry="31" transform="rotate(-32) translate(${f*55-25} ${Math.sin(j*.36)*10}) rotate(${j*5})"/>`,
    `<path d="M-43 ${j*2-23} Q-13 ${j*4-72} 0 ${j*2-16} T43 ${j*2-10}" transform="rotate(-25)"/>`,
    `<ellipse rx="${12+f*31}" ry="${6+f*20}" transform="translate(0 ${15-30*f}) rotate(-18)"/>`
   ,`<path d="M-46 32C${j*3-38} -54 30 ${j*4-40} 46 -29"/>`
   ][i]
 }
 return `<svg viewBox="-54 -54 108 108" class="art" fill="none" stroke="currentColor" stroke-width=".8" aria-hidden="true">${nodes}</svg>`
}
const demos=`Light dock|流光导航|Slide across the dock or use the arrow keys.|在导航栏上滑动或使用方向键。
Expanding player|播放器展开|Expand the cover to see the album. Silent demo.|展开封面查看专辑信息，无音频。
Hover lift|图标浮起|Select a tool and adjust icon spacing.|选择工具，拖动滑块调节图标间距。
Waveform|动态波形|Pause or resume the simulated waveform.|暂停或恢复模拟波形。
List density|列表密度|Change row spacing without losing the selection.|改变行间距并保留选择。
Elastic grid|弹性栅格|Select a cover to redistribute 24 columns.|选择封面，重新分配 24 栏空间。
Image reveal|前后对比|Drag the slider or use arrows to compare tones.|拖动滑块或用方向键比较色调。
Reorder|拖拽排序|Drag a row or use the up and down controls.|拖动条目或点击上下按钮排序。
Disclosure|折叠详情|Open a row to read its design notes.|展开条目查看设计说明。
Task progress|进度反馈|Advance a local task, then reset it.|推进模拟任务，再重置进度。
Command palette|命令面板|Open the palette and press Escape to dismiss.|打开面板后按 Esc 退出。
Undo archive|撤销操作|Archive an item and undo the action.|归档条目，再撤销恢复。
Card deck|层叠画册|Swipe through the cards or use the controls.|滑动卡片或用按钮翻页。
Progress button|按钮内进度|Generate a wallpaper. Cancel or download it.|生成壁纸，途中可取消，完成后可下载。
Liquid favorite|液态收藏|Move near the heart and click to toggle.|靠近爱心并点击切换收藏。
Morphing input|变形输入框|Expand the button and type a value.|展开按钮并输入内容。
Retry save|保存与重试|Simulate a failed save and retry.|模拟保存失败，点击重试。
Floating tools|浮动工具菜单|Expand the menu and pick an action.|展开菜单，选择一项工具。
Scrub to dim|弹性调光|Drag to adjust brightness.|拖动调整亮度。
Hold to unlock|长按解锁|Hold to unlock. Try releasing early.|长按解锁，试试提前松手。
Spring switch|弹簧开关|Drag the switch and release halfway.|拖动开关，在中途松手。
Collision lab|碰撞沙盘|Fling one ball into another or use arrows.|甩动小球撞击另一颗，也可用方向键。
Inertia dial|惯性选值|Flick through the numbers and let go.|快速滑动数字后松手。
Rubber band|越界回弹|Pull past the boundary and release.|拖出边界，再松手。
Magnetic button|磁吸按钮|Move close, then click to favorite.|移动指针靠近，再点击收藏。
Shared element|共享元素|Open a cover and watch it expand. Esc returns.|点封面展开详情，按 Esc 返回。
Slide transition|双向推入|Open a cover, then return to reverse the slide.|打开封面再返回，观察推入方向。
Iris reveal|圆形揭幕|Click a cover to reveal a detail page in a circle.|点击封面，以圆形揭开详情。
Sticky chapters|固定分章|Scroll inside the scene or select chapters.|在场景内滚动，或点击章节。
Parallax|分层视差|Scroll slowly and compare the background and lens.|缓慢滚动，观察背景与镜头移动的差异。
Camera rail|滚动视角|Scroll between chapters to move the camera.|在章节之间滚动，移动相机视角。
Exploded view|可逆拆解|Scroll inside the lens to separate the parts. Scroll back to reassemble them.|在镜头区域向下滚动拆开镜组，再向上滚动重新组装。
Orbit control|轨道旋转|Drag the lens sideways or use the arrow keys.|横拖镜头或使用方向键。
Local zoom|局部缩放|Adjust zoom to inspect the focus ring.|调节缩放，查看对焦环细节。
Material swap|材质换色|Try all three finishes.|点击色块切换三种材质。
Light sweep|可控光照|Move the light slider and watch the highlights.|移动光照滑块，观察高光变化。
Ripple poster|水波海报|Drag across the type or press Drop to bend the light.|划过字面，或按「滴水」让光线折射。
Scratch to reveal|刮开显影|Rub off the foil to uncover a print, or reveal it in one tap.|擦掉银箔揭开版画，也可以一键揭晓。
Vinyl scrubber|黑胶唱盘|Drag the record to scrub, or use the arrow keys. Silent demo.|转动唱片或用方向键定位进度。无音频。
Precision loupe|精密放大镜|Move the lens across the engraving. Toggle magnification to inspect fine lines.|移动镜片检查雕纹，点击切换放大倍率。
Split-flap timer|机械翻牌|Start a short countdown. Pause, resume or reset it.|启动短倒计时，试试暂停、继续和重置。
Folding atlas|立体翻书|Drag either page across the spine, or use the page buttons.|向书脊方向拖动左右书页，也可以按按钮翻页。
Liquid glass navigation|液态玻璃导航|Drag the grip and compare surfaces.|拖动手柄，切换背景和玻璃材质。
Number flow metrics|金额与数字滚动|Try a negative value or a currency change.|输入负数，试试进位和切换货币。
Reorder board|跨列拖拽看板|Hold a grip or use arrows. Test a failed save.|长按手柄或按方向键排序，试试保存失败。
Kinetic typography|标题入场与氛围背景|Edit the heading, group by line and replay.|编辑标题，逐行入场，暂停或重播。
Motion & easing studio|动效曲线实验室|Drag both points and compare the spring.|拖动两个控制点，对比真实弹簧与时间曲线。`.split('\n').map(line=>line.split('|'));
const repo='https://github.com/yezhilei/prism-ui-skill',assets='skills/prism-ui/assets/';
let group=-1,current=1,filtered=[],toastTimer;
const search=$('#search'),list=$('#list');
// 工具只影响安装与提示词。未知的链接参数不能进入命令。
// 豆包工作由宿主导入 ZIP，不作为终端安装器的目标目录。
const choices={...globalThis.prismTools,doubao:['豆包工作','', 'https://docs.volcengine.com/docs/veknow-private/knowledge-compilation-skill-guide?lang=zh']};
let tool=new URLSearchParams(location.search).get('tool');
if(!Object.hasOwn(choices,tool)){
 try{tool=localStorage.getItem('prism-tool')}catch{tool=null}
}
if(!Object.hasOwn(choices,tool))tool='codex';
let method='cli';
const prefix=()=>tool==='codex'?'$prism-ui':tool==='claude'?'/prism-ui':t('Use the prism-ui skill.','使用 prism-ui 技能。');
const picker=$('#toolPicker');
for(const [key,[name]] of Object.entries(choices)){
 const button=document.createElement('button');
 button.type='button';button.dataset.tool=key;button.textContent=name;
 button.onclick=()=>{
  tool=key;
  try{localStorage.setItem('prism-tool',tool)}catch{/* 隐私模式仅保留本次选择。 */}
  const url=new URL(location.href);url.searchParams.set('tool',tool);
  history.replaceState(history.state,'',url);
  renderSetup()
 };
 picker.append(button)
}
for(const b of all('[data-method]'))b.onclick=()=>{method=b.dataset.method;renderSetup()};
function renderSetup(){
 const [name,dir,docs]=choices[tool];
 const upload=tool==='doubao';
 $('#setupTitle').textContent=upload?t('Import a ZIP','导入技能包'):t('Install in your project','在项目内安装');
 $('#install .method').hidden=upload;
 $('#install .method').style.display=upload?'none':'';
 $('#clientZip').hidden=!upload;
 $('#clientZip').textContent=t('Download Doubao Work ZIP ↓','下载豆包工作专用 ZIP ↓');
 $('#clientZip').style.display=upload?'inline-block':'none';
 if(tool!=='codex'&&method==='agent')method='cli';
 for(const b of picker.children)b.setAttribute('aria-pressed',String(b.dataset.tool===tool));
 for(const b of all('[data-method]')){
  b.hidden=b.dataset.method==='agent'&&tool!=='codex';
  b.setAttribute('aria-pressed',String(b.dataset.method===method))
 }
 const dest=dir+'/skills/prism-ui/';
 $('#toolTitle').textContent=name;
 $('#scope').textContent=dest;
 $('#officialTool').href=docs;
 const command='npx -y --package=https://yezhilei.github.io/prism-ui-skill/downloads/prism-ui-skill-1.8.0.tgz prism-ui '+tool;
 const ask=t('Use $skill-installer to install skills/prism-ui from https://github.com/yezhilei/prism-ui-skill for my account and verify the files.','请用 $skill-installer 从 https://github.com/yezhilei/prism-ui-skill 安装 skills/prism-ui 到用户技能目录并核对文件。');
 const [help,content,label]={
  cli:[t('Run in your project root with Node.js 22+ and npm. Append --check to verify. Existing edits are protected.','在项目根目录运行，需要 Node.js 22+ 和 npm。末尾加 --check 可只读核验。不会覆盖已有改动。'),command,t('Copy command','复制命令')],
  upgrade:[t('Run in the project root for an unmodified official install. A backup stays in the project root. Append --dry-run to preview changes.','在已有官方版的项目根目录执行。旧版自动备份至项目根目录，手动改过的版本保留原样。可追加 --dry-run 预览差异。'),command+' --upgrade',t('Copy upgrade command','复制升级命令')],
  zip:[t('Download the ZIP below. Place the extracted prism-ui folder at this path in your project. Keep SKILL.md directly inside.','下载下方 ZIP。把解压出的 prism-ui 文件夹放在项目内以下位置，确保里面直接就是 SKILL.md。'),dest,t('Copy path','复制路径')],
  agent:[t('Send this to Codex for an account-wide installation. Skip this if you already installed a project copy.','发送给 Codex，在用户目录安装。已有项目副本时无需重复安装。'),ask,t('Copy instructions','复制安装指令')]
 }[method];
 $('#installHelp').textContent=help;
 $('#instructions').textContent=content;
 $('#copyLabel').textContent=label;
 $('#promptHelp').textContent=t('Open a new session in '+name+' and select prism-ui. Playground prompts also follow this selection.','在 '+name+' 新会话中选择 prism-ui。交互实验室复制的提示词也会随工具切换。');
 $('#example').textContent=prefix()+' '+t('Build a headphone product page with a scroll-driven exploded view. Keep mobile scrolling and offer chapter buttons for reduced motion.','做一个耳机产品页，滚动拆解零件，保留手机纵向滚动。减少动画时用章节按钮切换。');
 if(upload){
  $('#scope').textContent='SKILL.md  /  ZIP';
  $('#installHelp').textContent=t('In Doubao Work, import this ZIP without extracting it.','打开豆包工作电脑版，直接上传专用压缩包。');
  $('#instructions').textContent=t('Plugins & Skills → Add → Upload skill','插件 · 技能 → 添加 → 上传技能');
  $('#copyLabel').textContent=t('Copy steps','复制步骤');
  $('#promptHelp').textContent=t('Open a new work task. For ordinary chat, use the standalone prompt.','新建工作任务，选择 prism-ui。普通聊天请使用上方中文纯提示词。');
  $('#statusTool').textContent=t('ZIP structure checked. Client import not verified.','已验证 ZIP 结构，未验证客户端导入。');
  return
 }
 if(tool==='deepseek')$('#promptHelp').textContent=t('Open this project in Harness and start a fresh session.','用 Harness 打开当前项目并新建会话。普通聊天请使用中文纯提示词。');
 const listed=['gemini','copilot','codex','claude'].includes(tool);
 $('#statusTool').textContent=name+'　·　'+(tool==='deepseek'?t('Project skill discovered in Harness desktop','Harness 桌面端已识别项目技能'):tool==='codex'?t('Project detected and example built','项目识别与示例开发已验证'):listed?t('CLI discovery verified. Generation untested.','CLI 已识别，未测试生成。'):t('Install path tested. Client unverified.','已验证安装目录，客户端待实测。'))
}
function localize(){
 $('#studioLink').href=assets+'composer.html?lang='+t('en','zh');
 $('#briefLink').href=$('#studioLink').href+'&brief=1';
 renderSetup();
 $('.feature').href=assets+'immersive.html?lang='+t('en','zh');
 document.documentElement.lang=cn?'zh-CN':'en';document.documentElement.classList.toggle('light',light);
 for(const b of all('[data-cn]')){b.dataset.en??=b.textContent;b.textContent=t(b.dataset.en,b.dataset.cn)}
 $('#theme').dataset.icon=light?'moon':'sun';
 all('[data-icon],[data-label]').forEach(paintIcon);
 $('#lang').textContent=t('中','EN');$('#lang').ariaLabel=t('切换为中文','Switch to English');
 search.placeholder=search.ariaLabel=t('Try login or 3D','搜索场景，如登录按钮');list.ariaLabel=t('Demos','交互列表');
 $('#families').innerHTML=groups.map(([en,zh,a,b,c],i)=>`<a class="family" href="#demo-${a}" style="--tone:${c}"><small>${pad(a)} — ${b}</small>${art(i)}<strong>${t(en,zh)}</strong>${icon('arrow')}</a>`).join('');
 $('#filters').innerHTML=[t('All','全部'),...groups.map(g=>t(...g))].map((s,i)=>`<button data-group="${i-1}">${s}</button>`).join('');
}
function remember(){try{localStorage.lang=t('en','zh');localStorage.theme=light?'light':'dark'}catch{/* 浏览器禁用存储时不写入。 */}}
$('#lang').onclick=()=>{cn=!cn;localize();filter();describe();remember();syncDemo()};
$('#theme').onclick=()=>{light=!light;document.documentElement.classList.toggle('light',light);$('#theme').dataset.icon=light?'moon':'sun';paintIcon($('#theme'));remember();syncDemo()};
async function copy(value){
 try{await navigator.clipboard.writeText(value);$('#toast').textContent=t('Copied','已复制');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',1550)}
 catch{const area=$('textarea');area.value=value;$('dialog').showModal();area.select()}
}
all('[data-copy]').forEach(b=>b.onclick=()=>copy($('#'+b.dataset.copy).textContent));
// 仅分享示例编号，避免传递原访问链接中的渠道参数或其他内容。
$('#share-friend').onclick=()=>copy(t(
 'Try this ripple poster. Drag across the letters to bend the light. https://yezhilei.github.io/prism-ui-skill/#demo-37 — If you like Prism UI, a GitHub star would help! '+repo,
 '给你看个能玩的网页，手指划过字面就会泛起水波 👉 https://yezhilei.github.io/prism-ui-skill/#demo-37\n喜欢的话，帮忙在 GitHub 点个 Star ⭐ 吧！'+repo
));
$('#link').onclick=()=>copy(location.href.split(/[?#]/)[0]+'#demo-'+current);
$('#copy').onclick=()=>{const [en,zh,a,b]=demos[current-1];const custom=$('#prism-code').dataset.custom;copy(t(`${prefix()} Add the ${en} interaction (example ${pad(current)}) to my project. Behavior: ${a} Keep existing styles and support touch, keyboard and reduced motion.`,`${prefix()} 请在当前项目中加入「${zh}」（示例 ${pad(current)}）。操作方式为「${b}」保留原有视觉风格，支持触屏、键盘与减少动态效果，并用浏览器验证。`)+(custom?' '+t('Settings ','调参值 ')+custom:''))};
function syncDemo(){
 const lang=t('en','zh'),frame=$('#screen iframe');
 if(!frame)return;
 const link=new URL($('#open').href);link.searchParams.set('lang',lang);$('#open').href=link.href;
 frame.contentDocument?.defaultView?.setPrismLanguage?.(lang);frame.contentDocument?.defaultView?.setPrismTheme?.(light?'light':'dark')
}
function describe(){
 const codeBar=$('#prism-code');
 if(codeBar.dataset.demo!==String(current)){
   codeBar.dataset.demo=current;
   codeBar.dispatchEvent(new CustomEvent('prism-select',{detail:current}))
 }
 const [en,zh,a,b]=demos[current-1];$('#name').textContent=t(en,zh);$('#hint').textContent=t(a,b);
 $('#count').textContent=pad(current)+' / '+demos.length;if($('#screen iframe'))$('#screen iframe').title=t(en,zh)
}
function select(n){
 current=n;describe();
 for(const link of all('.quick-tour a')){
  if(link.hash==='#demo-'+n)link.setAttribute('aria-current','true');
  else link.removeAttribute('aria-current')
 }
 for(const b of list.children)b.toggleAttribute('aria-current',+b.dataset.id===n);
 const b=list.querySelector('[aria-current]');if(b){
   b.setAttribute('aria-current','true');const r=b.getBoundingClientRect(),s=list.getBoundingClientRect();
   if(r.left<s.left||r.right>s.right)list.scrollLeft+=r.left-s.left-10;
   if(r.top<s.top||r.bottom>s.bottom)list.scrollTop+=r.top-s.top-10
 }
}
function filter(){
 all('#filters button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.group===group));
 const q=search.value.trim();
 const ranked=window.prismRank(q,demos,groups);
 const inGroup=ranked.filter(x=>group<0||x.g===group);
 const fallback=q&&!inGroup.length&&ranked.length;
 filtered=(fallback?ranked:inGroup).map(x=>x.n);
 const matches=$('#matches');
 matches.textContent=q?(fallback?t('Showing all categories · ','当前分类无匹配，已跨分类搜索 · '):'')+filtered.length+t(' results',' 个结果'):'';
 list.innerHTML=filtered.map(n=>{
   const [en,zh]=demos[n-1];return '<button data-id="'+n+'"><b>'+pad(n)+'</b>'+t(en,zh)+'</button>'
 }).join('')||'<button id="clear">'+t('No matches · Clear','无匹配 · 清空')+'</button>';
 if($('#clear'))$('#clear').onclick=()=>{search.value='';filter();search.focus()};
 if(filtered.length&&(!filtered.includes(current)||(q&&document.activeElement===search&&current!==filtered[0])))show(filtered[0]);else select(current)
}
function show(n){
 select(n);if(location.hash.startsWith('#demo-')||location.hash==='#play')history.replaceState(null,'','#demo-'+n);
 const file=n===1?'dock':n<=12?'lab':n<=20?'studio':n<=28?'motion':n<=36?'immersive':n<=42?'tactile':'premium';
 $('#source').href=(['localhost','127.0.0.1'].includes(location.hostname)?'':repo+'/blob/main/')+assets+({studio:'interactions.js',motion:'playground.js',immersive:'showcase.js',premium:'premium.js',tactile:'tactile.js'}[file]||file+'.html');
 $('#open').href=assets+file+'.html?lang='+t('en','zh')+'&demo='+n;
 const frame=document.createElement('iframe');frame.title=$('#name').textContent;
 frame.onload=()=>{
  const d=frame.contentDocument;if(!d||!d.body){$('#hint').textContent=t('Offline preview shows the original file. Use the website to isolate this demo.','离线预览显示整份原版示例。请通过官网单独查看所选交互。');return}
  syncDemo();
  let css='';
  if(file==='lab'){
    d.querySelectorAll('nav button')[n-1].click();css='header,nav,footer{display:none}main{padding:0;width:100%}#stage{min-height:100dvh;border:0;border-radius:0}'
  }else if(file==='studio'){
    css=`header,footer,.line,prism-demo:not(:nth-child(${n-12})){display:none}main{padding:0;width:100%;min-width:0}section{display:block}prism-demo{width:min(100%,470px);margin:auto}body{display:grid;grid-template-columns:minmax(0,1fr);align-content:center;min-height:100dvh}`
  }else if(file==='motion'){
    css='header,footer,.line,.note{display:none}main{padding:0;width:100%;min-width:0}body{display:grid;grid-template-columns:minmax(0,1fr);align-content:center;min-height:100dvh}';
    if(n<=25)css+=`.frame,article:not(:nth-child(${n-20})){display:none}.grid{display:block;margin:0 auto;width:min(100%,480px)}article{border-radius:16px}`;
    else{css+='.grid{display:none}.frame{margin:0 auto}';d.querySelectorAll('#modes button')[n-26].click()}
  }else if(file==='immersive'){
    d.querySelectorAll('nav button')[[0,1,1,2,0,1,3,3][n-29]].click()
  }
  const style=d.createElement('style');style.textContent=css;d.head.append(style);
  frame.dataset.ready='1';
  $('#prism-code').dispatchEvent(new CustomEvent('prism-ready',{detail:frame}))
 };
 if(n>=43){
  const handle=frame.onload;frame.onload=()=>{
   handle()
   const main=frame.contentDocument?.querySelector('main')
   if(!main)return
   const ro=new ResizeObserver(()=>{if(frame.isConnected)frame.style.height=Math.ceil(main.getBoundingClientRect().height)+'px'})
   ro.observe(main);frame.contentWindow.addEventListener('pagehide',()=>ro.disconnect(),{once:true})
  }
 }
 $('#screen').classList.toggle('premium',n>=43)
 frame.src=$('#open').href;$('#screen').classList.toggle('tall',n>=29&&n<=36);$('#screen').replaceChildren(frame)
}
let started=false;
function start(){if(!started){started=true;show(current)}}
function route(){
 const n=Number(location.hash.match(/^#demo-(\d+)$/)?.[1]);if(!demos[n-1])return;
 group=-1;search.value='';current=n;filter();started=true;show(n);$(matchMedia('(max-width: 900px)').matches?'#viewer':'#play').scrollIntoView()
}
window.addEventListener('hashchange',route);
$('.quick-tour').onclick=$('#families').onclick=e=>{const a=e.target.closest('a');if(a&&a.hash===location.hash)route()};
$('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;group=+b.dataset.group;filter();start()};
list.onclick=e=>{const n=+e.target.closest('button')?.dataset.id;if(n)show(n)};
search.oninput=e=>{if(!e.isComposing)filter()};
search.oncompositionend=filter;
search.onkeydown=e=>{
 if(e.isComposing)return;
 if(e.key==='Enter'&&filtered.length){e.preventDefault();show(filtered[0]);search.blur();$('#viewer').scrollIntoView({block:'start'})}
 if(e.key==='Escape'){search.value='';filter()}
};
function step(d){if(filtered.length)show(filtered[(filtered.indexOf(current)+d+filtered.length)%filtered.length])}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
localize();filter();route();
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){start();o.disconnect()}},{rootMargin:'100px'}).observe($('#screen'));

// 对照实验只改变同一控件的运动与手势，不涉及生成质量评分。
const sw=$('#switch'),thumb=sw.firstElementChild,motion=matchMedia('(prefers-reduced-motion:reduce)');
let spring=true,grab=null,offset=0;
function move(x){offset=x;thumb.style.transform='translateX('+x+'px)'}
// 仅用户主动打开时创建音频上下文。声音对应吸附到新位置的瞬间。
const soundButton=$('#switch-sound');
let ctx;
if(!window.AudioContext)soundButton.hidden=true;
function latch(on){
 if(!ctx||soundButton.getAttribute('aria-pressed')!=='true')return;
 const now=ctx.currentTime;
 for(const [hz,delay,level] of [[on?1680:1250,0,.065],[on?428:320,.019,.095]]){
  const tone=ctx.createOscillator(),gain=ctx.createGain(),start=now+delay;
  tone.frequency.setValueAtTime(hz,start);
  tone.frequency.exponentialRampToValueAtTime(hz*.64,start+.04);
  gain.gain.setValueAtTime(.0001,start);
  gain.gain.exponentialRampToValueAtTime(level,start+.002);
  gain.gain.exponentialRampToValueAtTime(.0001,start+.055);
  tone.connect(gain).connect(ctx.destination);
  tone.start(start);tone.stop(start+.06)
 }
}
soundButton.onclick=async()=>{
 if(soundButton.getAttribute('aria-pressed')==='true'){
  soundButton.setAttribute('aria-pressed','false');return
 }
 try{
  ctx??=new AudioContext();
  await ctx.resume();
  soundButton.setAttribute('aria-pressed','true');latch(true)
 }catch{soundButton.disabled=true;soundButton.textContent=t('Sound unavailable','音频不可用')}
};
function commit(on){
 if(on!==enabled())latch(on);
 sw.setAttribute('aria-checked',on);
 thumb.style.transition=spring&&!motion.matches?'transform .48s cubic-bezier(.25,1.7,.36,1)':'none';move(on?52:0)
}
const enabled=()=>sw.getAttribute('aria-checked')==='true';
let dragged=false;
sw.onpointerdown=e=>{dragged=false;if(!spring||e.button!==0)return;sw.setPointerCapture(e.pointerId);grab={x:e.clientX,start:offset};thumb.style.transition='none'};
sw.onpointermove=e=>{if(!grab)return;const d=e.clientX-grab.x;if(Math.abs(d)>3)dragged=true;if(dragged)move(Math.min(52,Math.max(0,grab.start+d)))};
sw.onlostpointercapture=()=>{if(grab)commit(dragged?offset>26:enabled());grab=null};
sw.onpointercancel=()=>{grab=null;commit(enabled())};
sw.onclick=e=>{if(!dragged||!e.detail)commit(!enabled());dragged=false};
const modes=all('.comparison .row button');
modes.forEach((b,i)=>b.onclick=()=>{spring=Boolean(i);modes.forEach(v=>v.setAttribute('aria-pressed',v===b));commit(enabled())});
for(const b of all('.ctas a')){
 b.onpointermove=e=>{
   if(e.pointerType!=='mouse'||motion.matches)return;
   const r=b.getBoundingClientRect();
   b.style.transform='translate('+(e.clientX-r.x-r.width/2)*.13+'px,'+(e.clientY-r.y-r.height/2)*.24+'px)'
 };
 b.onpointerleave=()=>b.style.transform='';
}
