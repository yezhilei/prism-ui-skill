// 只翻译示例的文字和辅助标签。保留现有控件、焦点、滚动位置和动画。
(() => {
 const words = {
  "水波海报": "Ripple poster",
  "刮开显影": "Scratch to reveal",
  "黑胶唱盘": "Vinyl scrubber",
  "精密放大镜": "Precision loupe",
  "机械翻牌": "Split-flap timer",
  "立体翻书": "Folding atlas",
  "划过字面，或按「滴水」让光线折射。": "Drag across the type or press Drop to bend the light.",
  "擦掉银箔揭开版画，也可以一键揭晓。": "Rub off the foil to uncover a print, or reveal it in one tap.",
  "转动唱片或用方向键定位进度。无音频。": "Drag the record to scrub, or use the arrow keys. Silent demo.",
  "移动镜片检查雕纹，点击切换放大倍率。": "Move the lens across the engraving. Toggle magnification to inspect fine lines.",
  "启动短倒计时，试试暂停、继续和重置。": "Start a short countdown. Pause, resume or reset it.",
  "向书脊方向拖动左右书页，也可以按按钮翻页。": "Drag either page across the spine, or use the page buttons.",
  "触感实验": "Tactile studies",
  "滴水": "Drop",
  "平复水面": "Clear",
  "一键揭晓": "Reveal",
  "重新刮开": "Start over",
  "日落版画已揭晓": "Sunset print revealed",
  "唱片进度": "Record position",
  "转动唱片": "Spin",
  "暂停唱片": "Pause",
  "归零": "Reset",
  "放大倍率": "Magnify",
  "镜片居中": "Center",
  "开始计时": "Start",
  "暂停计时": "Pause",
  "继续计时": "Resume",
  "再来一次": "Again",
  "上一页": "Previous",
  "下一页": "Next",
  "流光导航": "Light dock",
  "播放器展开": "Expanding player",
  "图标浮起": "Hover lift",
  "动态波形": "Waveform",
  "列表密度": "List density",
  "弹性栅格": "Elastic grid",
  "前后对比": "Image reveal",
  "拖拽排序": "Reorder",
  "折叠详情": "Disclosure",
  "进度反馈": "Task progress",
  "命令面板": "Command palette",
  "撤销操作": "Undo archive",
  "层叠画册": "Card deck",
  "按钮内进度": "Progress button",
  "液态收藏": "Liquid favorite",
  "变形输入框": "Morphing input",
  "保存与重试": "Retry save",
  "浮动工具菜单": "Floating tools",
  "弹性调光": "Scrub to dim",
  "长按解锁": "Hold to unlock",
  "弹簧开关": "Spring switch",
  "碰撞沙盘": "Collision lab",
  "惯性选值": "Inertia dial",
  "越界回弹": "Rubber band",
  "磁吸按钮": "Magnetic button",
  "共享元素": "Shared element",
  "双向推入": "Slide transition",
  "圆形揭幕": "Iris reveal",
  "声波": "Wave",
  "搜索": "Search",
  "应用": "Apps",
  "调节": "Adjust",
  "导航动效预览": "Navigation preview",
  "悬停预览，点击选中": "Hover to preview, click to select",
  "左右滑动，松开选中": "Swipe and release to select",
  "暂停光带": "Pause light trail",
  "播放光带": "Play light trail",
  "交互实验室": "Playground",
  "按钮与手势": "Controls",
  "物理与转场": "Physics",
  "选择交互": "Choose a demo",
  "交互演示": "Interaction preview",
  "上一组": "Previous example",
  "下一组": "Next example",
  "沉浸滚动与 3D 交互": "Scroll & 3D",
  "打开独立全屏示例，试试滑动和方向键。": "Open the full-screen dock and try swiping or using the arrow keys.",
  "展开封面查看信息。仅演示界面，无音频。": "Expand the cover to see the album. This demo is silent.",
  "悬停或选择工具，拖动下方滑块调节间距。": "Hover or select a tool. Drag the slider to change the spacing.",
  "切换模拟波形的运动状态，数据由公式生成。": "Pause or resume the simulated waveform.",
  "切换间距，保留当前选中项。": "Change row spacing while keeping your selection.",
  "选择一张封面，观察 24 栏如何重新分配。": "Pick a cover to redistribute the 24 columns.",
  "拖动滑块或按方向键，比较两种色调。": "Drag or use the arrow keys to compare tones.",
  "拖动条目，或用上下按钮改变顺序。": "Drag a row or use the up and down buttons to reorder.",
  "展开一个条目，查看它的设计依据。": "Open a question to see the reasoning.",
  "逐步推进本地模拟任务，可随时重置。": "Advance a simulated task. Reset at any step.",
  "打开面板后选择目标，按 Esc 取消。": "Open the palette and choose a destination. Press Esc to cancel.",
  "归档示例条目，再撤销恢复。仅影响当前演示。": "Archive the draft, then undo. Changes stay in this demo.",
  "打开流光导航": "Open light dock",
  "体验全屏导航": "Open full-screen dock",
  "余晖": "Afterglow",
  "琥珀系列": "Amber series",
  "展开播放器": "Expand player",
  "收起播放器": "Collapse player",
  "图标间距": "Icon spacing",
  "主页": "Home",
  "网格": "Grid",
  "收藏": "Favorite",
  "时间": "Time",
  "选项": "Options",
  "暂停波形": "Pause waveform",
  "继续波形": "Resume waveform",
  "已按系统偏好静止": "Reduced motion on",
  "宽松间距": "Roomy rows",
  "晨雾": "Mist",
  "潮汐": "Tide",
  "晚风": "Breeze",
  "霞": "Sky",
  "澜": "Sea",
  "森": "Fir",
  "蓝色占比": "Blue share",
  "蓝色": "Blue",
  "草图": "Sketch",
  "配色": "Color",
  "交付": "Ship",
  "上移": "Move up: ",
  "下移": "Move down: ",
  "为什么要留安全区？": "Why leave a safe area?",
  "让底部操作避开系统手势区域。": "Keep actions clear of system gestures.",
  "如何确定断点？": "Where should layouts change?",
  "把内容逐步收窄，观察哪里开始拥挤或遮挡。": "Narrow the view until content starts to crowd or overlap.",
  "动效关闭后怎么办？": "What if motion is off?",
  "直接显示终态，用文字和选中标记反馈结果。": "Show the final state with text and selection marks.",
  "模拟进度": "Simulated progress",
  "下一步": "Next step",
  "重置": "Reset",
  "准备": "Ready",
  "读取": "Reading",
  "处理": "Processing",
  "检查": "Checking",
  "完成": "Done",
  "打开命令面板": "Open command palette",
  "前往示例": "Jump to example",
  "取消": "Cancel",
  "初版草图": "First draft",
  "归档": "Archive",
  "撤销归档": "Undo archive",
  "已归档初版草图": "Draft archived",
  "初版草图已恢复": "Draft restored",
  "基础交互 12 组": "12 essentials",
  "基础交互": "Essentials",
  "八个独立交互示例": "Eight interactive controls",
  "所有操作均在本页生效，刷新后重置。": "Local demo. Reload to reset.",
  "物理交互与页面转场": "Physics & transitions",
  "左右拖动画面，或使用左右方向键": "Swipe or use the left and right arrow keys",
  "上一张": "Previous card",
  "下一张": "Next card",
  "作品画册": "Art collection",
  "熔金": "Gold",
  "深海": "Deep sea",
  "绿洲": "Oasis",
  "，第 ": ", card ",
  " 张，共 3 张": " of 3",
  "生成一张渐变壁纸，中途可取消": "Create a gradient wallpaper or cancel midway",
  "生成壁纸": "Create wallpaper",
  "取消生成": "Cancel export",
  "下载 PNG": "Download PNG",
  "重新生成": "Start over",
  "已取消，未保存": "Canceled. Nothing saved.",
  "正在生成": "Rendering",
  "正在编码 PNG": "Encoding PNG",
  "生成失败，请重试": "Export failed. Try again.",
  "已生成，点击下载": "Ready to download",
  "靠近按钮边缘，再点击收藏或取消": "Move to the edge, then click to toggle",
  "收藏作品": "Favorite",
  "已收藏": "Favorited",
  "添加一个标签，按 Esc 可收起": "Add a tag. Press Esc to close",
  "添加标签": "Add tag",
  "标签名": "Tag name",
  "输入标签": "Enter a tag",
  "添加": "Add",
  "收起": "Close",
  "移除标签": "Remove tag",
  "灵感": "Inspiration",
  "请输入标签": "Enter a tag",
  "标签已存在": "Tag already exists",
  "最多 4 个，请先移除一个": "Four tags max. Remove one first.",
  "已添加": "Added",
  "勾选失败选项，体验错误恢复": "Simulate a failed save and retry",
  "保存草稿": "Save draft",
  "模拟下一次失败": "Fail next save",
  "仅在本页模拟": "Local simulation",
  "正在保存": "Saving",
  "模拟请求中": "Simulating request",
  "重新保存": "Retry",
  "再保存一次": "Save again",
  "保存失败，草稿仍保留": "Save failed. Draft kept.",
  "已保存到本次演示": "Saved in this demo",
  "点加号切换图层、描边或标记": "Tap + to toggle layers, outline or star",
  "画布工具": "Canvas tools",
  "图层": "Layers",
  "描边": "Outline",
  "标记": "Star",
  "原始图形": "Original shape",
  "拖动刻度或按方向键，实时调节亮度": "Drag or use arrow keys to adjust brightness",
  "亮度百分比": "Brightness in percent",
  "按住约 1 秒，或点击两次确认": "Hold for a second or click twice",
  "按住解锁": "Hold to unlock",
  "预览已锁定": "Preview locked",
  "重新锁定": "Lock again",
  "预览已解锁": "Preview unlocked",
  "按住继续，移出取消": "Keep holding. Slide away to cancel.",
  "已取消，仍处于锁定状态": "Canceled. Preview locked.",
  "确认解锁": "Confirm",
  "再点一次确认，移开焦点取消": "Click again to confirm. Blur to cancel.",
  "请选择有效的 Prism 组件": "Choose a valid Prism control",
  "页面转场": "Page transitions",
  "选择转场": "Choose transition",
  "选一种转场，再点作品进入详情。按 Esc 或用浏览器后退返回画廊。": "Choose a transition and open an artwork. Press Esc or go back to return.",
  "物理交互": "Physics",
  "轻点或横拖，感受松手后的回弹": "Tap or drag, then release",
  "三颗可碰撞的球": "Three bouncing balls",
  "拖住小球甩向另一颗，或选中后按方向键": "Fling a ball or focus it and use the arrow keys",
  "选择数字": "Choose a number",
  "左右甩动，或按方向键逐格调节": "Flick or step with the arrow keys",
  "拖动回弹卡片，点击切换方向": "Drag the card or click to reverse",
  "把卡片拉过虚线，越往外阻力越大": "Pull past the line to feel resistance",
  "移动指针或触摸吸附，点击切换收藏": "Hover or touch, then tap to favorite",
  "紫球": "Purple ball",
  "橙球": "Orange ball",
  "绿球": "Green ball",
  "暮潮": "Dusk tide",
  "层层斜线在暖色天际交叠，像退潮时留在岸上的水纹。": "Slanting lines cross a warm horizon like ripples left by the tide.",
  "回声": "Echoes",
  "蓝色弧线围绕偏离中心的圆心展开，间距从紧密逐渐变得疏朗。": "Blue arcs radiate from an offset center. The gaps grow wider at the edges.",
  "浮岛": "Floating isles",
  "半透明的山脊从墨绿过渡到薄荷色，远处的山峰藏在雾里。": "Translucent ridges fade from pine to mint. Distant peaks vanish into mist.",
  "返回画廊": "Back to gallery",
  "下一件作品": "Next artwork",
  "沉浸滚动与三维交互": "Scroll & 3D",
  "镜头探索": "Lens explorer",
  "产品章节": "Product chapters",
  "外观": "Form",
  "刻度": "Dial",
  "拆解": "Parts",
  "调校": "Finish",
  "概念镜头": "Concept lens",
  "镜身轮廓": "Silhouette",
  "向下滚动，逐层探索镜头。也可以直接选择上方章节。": "Scroll to explore the lens or choose a chapter above.",
  "三维概念镜头，左右拖动或用方向键旋转，Home 键重置视角": "3D concept lens. Drag or use arrow keys to turn. Press Home to reset.",
  "镜头结构侧视示意图，左侧为前环，中间为调焦环，右侧为卡口": "Lens side view with front ring on the left, focus ring in the center and mount on the right",
  "拖动旋转": "Drag to turn",
  "方向键微调": "Arrow keys to fine-tune",
  "选择镜身材质": "Choose finish",
  "石墨黑": "Graphite",
  "雾银色": "Silver",
  "苔绿色": "Moss",
  "缩放": "Zoom",
  "光向": "Light",
  "向左旋转": "Turn left",
  "向右旋转": "Turn right",
  "重置视角、材质和光照": "Reset view, finish and light",
  "向下滚动": "Scroll",
  "下一章": "Next",
  "刻度与滚花": "Knurled dial",
  "转到镜身侧面，观察调焦环的细密纹路。拖动光向滑块，看看反光如何变化。": "See the ridges on the focus ring. Move the light to shift the highlights.",
  "镜组拆解": "Exploded view",
  "前环、前镜片、调焦环、后镜片与卡口沿光轴展开。向上滚动即可重新组装。": "Five parts separate along the optical axis. Scroll up to reassemble.",
  "材质调校": "Surface finish",
  "切换镜身颜色，调节光照方向。拖动镜头查看背面，按 ↺ 恢复初始设置。": "Pick a finish and move the light. Drag to see the back. Tap ↺ to reset.",
  "点击选章": "Pick a chapter",
  "当前使用二维结构示意图。可切换章节、颜色和缩放，旋转及调光不可用。": "2D diagram. Chapters, color and zoom work. Rotation and light are unavailable.",
  "点击章节按钮探索镜头。拖动画面旋转，或使用下方的方向按钮。": "Choose a chapter. Drag or use the buttons below to rotate.",
  "五个部件沿光轴展开。选择其他章节即可重新组装。": "Five parts separate along the axis. Choose another chapter to reassemble.",
  "浏览更多": "Explore more",
  "二维结构示意": "2D diagram",
  "不可用": "unavailable",
  "回到开头": "Start over"
};
 const pattern = new RegExp(Object.keys(words).sort((a,b)=>b.length-a.length)
   .map(key=>key.replace(/[.*+?^$\{\}()|[\]\\]/g,'\\$&')).join('|'),'g');
 const originals = new WeakMap();
 const attributes = ['aria-label','aria-description','title','placeholder','alt'];
 let lang, toggle;
 function translate(node,key) {
   const value = key ? node.getAttribute(key) : node.data;
   if (!value) return;
   const cache = originals.get(node);
   const previous = cache?.get(key);
   const raw = previous?.rendered === value ? previous.raw : value;
   if (!/[\u3400-\u9fff]/.test(raw)) return;
   // 用户输入即使与词条同名，也始终原样显示。
   let rendered = raw;
   if (lang==='en') {
     if (key && node.hasAttribute('data-user-tag')) rendered=raw.replace(/^移除标签 /,'Remove tag ');
     else if (raw.startsWith('已添加 ')) rendered='Added '+raw.slice(4);
     else rendered=raw.replace(pattern,word=>words[word]);
   }
   if (value===rendered) return;
   if (!cache) originals.set(node,new Map());
   originals.get(node).set(key,{raw,rendered});
   if (key) node.setAttribute(key,rendered);
   else node.data=rendered;
 }
 const observer=new MutationObserver(records=>{
   for (const change of records) {
     if (change.type==='attributes') translate(change.target,change.attributeName);
     else if (change.type==='characterData') visit(change.target);
     else change.addedNodes.forEach(visit);
   }
 });
 function visit(node) {
   if (node.nodeType===3) {
     if (!node.parentElement?.matches('script,style,[data-user-tag],.prism-language')) translate(node,null);
     return;
   }
   if (node.nodeType===1) {
     if (node.matches('script,style,.prism-language,#prism-code')) return;
     for (const key of attributes) if(node.hasAttribute(key)) translate(node,key);
     if (node.matches('a[href$=".html"],a[href^="?demo="],a[data-prism-file]')) {
       node.dataset.prismFile ||= node.getAttribute('href');
       node.href=node.dataset.prismFile+(node.dataset.prismFile.includes('?')?'&':'?')+'lang='+lang;
     }
     if (node.shadowRoot) watch(node.shadowRoot);
   }
   node.childNodes.forEach(visit);
 }
 function watch(root) {
   visit(root);
   observer.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});
 }
 function apply(next) {
   if (!['en','zh'].includes(next) || lang===next) return;
   lang=next;
   observer.disconnect();
   document.documentElement.lang=lang==='zh'?'zh-CN':'en';
   if (toggle) {
     toggle.textContent=lang==='zh'?'EN':'中文';
     toggle.ariaLabel=lang==='zh'?'Switch to English':'切换为中文';
   }
   watch(document.documentElement);
 }
 const url=new URL(location.href);
 let initial=url.searchParams.get('lang');
 if (!initial) try {initial=localStorage.getItem('prism.demo.lang')} catch { /* 允许本地只读预览。 */ }
 if (self===top) {
   toggle=document.createElement('button');
   toggle.className='prism-language';
   document.querySelector('header').append(toggle);
   toggle.onclick=()=>{
     apply(lang==='en'?'zh':'en');
     try {localStorage.setItem('prism.demo.lang',lang)} catch { /* 仅在当前文档生效。 */ }
     if (/^https?:$/.test(location.protocol)) {
       const target=new URL(location.href);
       target.searchParams.set('lang',lang);
       history.replaceState(history.state,'',target);
     }
   };
 }
 window.setPrismLanguage=apply;
 apply(['en','zh'].includes(initial)?initial:/^zh/i.test(navigator.language)?'zh':'en');
})();
