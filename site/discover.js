// 索引只在用户设备上查询。编号与示例顺序一致，前两项为名称，后两项为操作说明。
window.prismRank = (() => {
 const tags = [
 '底部菜单 导航栏 图标 栏目 tabs navbar dock',
 '音乐 专辑 播放器 封面 music album audio',
 '悬停 鼠标 放大 动效 hover icons',
 '音频 音乐 声音 声波 audio waveform',
 '表格 间距 紧凑 table compact density',
 '布局 网格 画廊 图片 grid gallery',
 '对比图 拖动 图片 比较 before after image slider',
 '列表 排序 拖动 drag drop sortable',
 '手风琴 问答 展开 收起 faq accordion',
 '任务 步骤 进度条 steps progress',
 '搜索 弹窗 命令 快捷键 dialog search commands',
 '删除 恢复 消息 提示 toast undo delete',
 '卡片 图片 轮播 横滑 carousel swipe cards',
 '下载 加载 生成 提交 按钮 loading submit download',
 '爱心 点赞 收藏 按钮 like heart liquid',
 '搜索框 输入框 展开 搜索 search field form',
 '登录 登陆 注册 保存 失败 重试 提交 按钮 表单 login sign in signup form submit save retry',
 '悬浮 菜单 工具 按钮 fab menu actions',
 '亮度 调光 拖动 slider brightness',
 '长按 确认 解锁 按钮 防误触 hold unlock confirm',
 '弹簧 切换 按钮 设置 switch toggle settings',
 '小球 碰撞 甩球 弹球 重力 物理 ball balls throw bounce',
 '滚轮 选择 数字 刻度 picker numeric wheel',
 '弹性 反弹 拖动 卡片 bounce overscroll',
 '磁性 磁吸 按钮 鼠标 跟随 点赞 收藏 爱心 cta magnet magnetic button heart favorite hover',
 '页面转场 图片 详情 卡片 expand gallery page transition',
 '页面转场 返回 路由 推入 page navigation slide',
 '页面转场 揭幕 圆形 路由 切换 circle page transition',
 '镜头 吸顶 吸附 章节 滚动叙事 scroll story pin lens',
 '镜头 视差 滚动 深度 parallax layers lens',
 '镜头 运镜 滚动 摄影机 camera lens',
 '镜头 拆开 爆炸图 零件 耳机 产品 滚动 拆解 组装 lens explosion product scroll assembly',
 '镜头 展示 旋转 拖动 产品 模型 orbit spin lens product rotate',
 '镜头 缩放 焦距 zoom lens',
 '镜头 产品 颜色 材质 换肤 colors product finish lens',
 '镜头 灯光 光影 高光 lighting lens',
 '水波 水纹 涟漪 海报 扭曲 水面 water waves ripple distortion',
 '刮卡 刮刮乐 抽奖 银箔 揭晓 scratch card prize',
 '唱片 音乐 播放器 进度 转盘 record audio scrub music',
 '放大镜 商品 纹理 图片 细节 zoom magnifier product',
 '倒计时 时钟 计时 翻牌 数字 timer countdown clock',
 '地图 翻页 画册 翻书 书本 作品集 杂志 book page flip portfolio',
 '玻璃导航 导航栏 液态折射 磨砂 底部菜单 glass liquid dock navbar',
 '金额动画 数字滚动 动态价格 数据看板 销售额 千分位 number currency price ticker metrics',
 '拖拽看板 拖动排序 跨列 任务列表 drag reorder kanban sortable',
 '品牌官网 标题入场 文字动效 排版 首屏 hero text reveal typography ambient',
 '贝塞尔曲线 弹簧参数 曲线调节 动画缓动 cubic bezier easing spring editor'
 ];
 function normalize(s){return s.normalize('NFKC').toLowerCase().replace(/三维|立体模型/g,'3d').replace(/一键|帮我|想要|我要|一个|做个|设计|高级感|有质感|好看|效果|实现|交互|动效/g,' ')}
 function tokens(s){
  const parts=normalize(s).match(/[a-z0-9]+|[\u3400-\u9fff]+/g)||[];
  return [...new Set(parts.flatMap(w=>/^[a-z0-9]/.test(w)?[w]:w.length<3?[w]:Array.from({length:w.length-1},(_,i)=>w.slice(i,i+2))))].filter(w=>!['a','the','for','i','want','an','to','with','me','build','make','please','的','很'].includes(w))
 }
 return (query,demos,groups)=>{
  const raw=query.normalize('NFKC').trim().toLowerCase(), terms=tokens(raw);
  return demos.map(([en,zh,a,b],i)=>{
   const n=i+1,g=groups.findIndex(group=>n<=group[3]);
   const title=(en+' '+zh).toLowerCase(), section=groups[g].slice(0,2).join(' ').toLowerCase();
   const desc=(a+' '+b).toLowerCase();
   let score=raw?0:1;
   if(/^#?\d+$/.test(raw))score=Number(raw.replace('#',''))===n?100:0;
   else if(raw){
    if(title.includes(raw))score+=60;
    if(n===17&&/登录|登陆|注册|log ?in|sign ?(in|up)/.test(raw))score+=35;
    for(const term of terms){
     const has=s=>/^[a-z0-9]/.test(term)?s.split(/[^a-z0-9]+/).some(v=>v===term||(term.length>=4&&v.startsWith(term))):s.includes(term);
     score+=has(title)?12:has(tags[i])?9:has(section)?6:has(desc)?3:0
    }
   }
   return {n,g,score}
  }).filter(item=>item.score>0).sort((a,b)=>b.score-a.score||a.n-b.n)
 }
})();
