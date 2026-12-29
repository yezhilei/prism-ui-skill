# Premium Motion · 参考项目与差距

基准是 v1.6.0 的 01–42。已有表示核心操作可复用，部分覆盖表示只覆盖部分输入或状态，缺失表示需要新机制，可以改进表示已有实现但有明确质量问题。以下对照以公开仓库和官方示例为准，许可证栏记录上游说明。本次没有复制这些项目的源码、图片或示例资产，没有新增运行时依赖。

|参考与许可入口|机制、关键接口与视觉|旧版覆盖|1.7 决策与边界|
|---|---|---|---|
|[Liquid Glass React](https://github.com/rdev/liquid-glass-react) · MIT · [实现](https://github.com/rdev/liquid-glass-react/blob/master/src/index.tsx)|SVG 位移图对色彩通道采样，边缘遮罩形成光学厚度。displacementScale、elasticity、mode 控制位移和手感。|01、37、40 部分覆盖，缺失透镜导航|43 同场景切片缩放、边缘蒙版、背板模糊。文字在独立层。只近似已知背景，不能折射任意网页。|
|[Motion](https://github.com/motiondivision/motion) · MIT · [Transitions](https://motion.dev/docs/react-transitions)|transition 分离 tween 和物理 spring，stiffness、damping、mass 与初速度决定回稳。布局变化可衔接手势。|06、21–28 已有，06 连点和 26 回退可以改进|06 先量在途位置，26 中断旧过渡。45、47 共用质量为 1 的阻尼振子解。|
|[Number Flow](https://github.com/barvian/number-flow) · MIT · [演示与 API](https://number-flow.barvian.me/)|按数位和符号分层。format、locales、trend、transformTiming 分离格式和运动。continuous 插件能呈现跨越中间值。|23、41 部分覆盖，通用指标缺失|44 使用 Intl 分片、从个位对齐和按帧合并，保留最终读数。只滚动不同数位，不模拟所有中间数。|
|[dnd kit](https://github.com/clauderic/dnd-kit) · MIT · [多列示例](https://dndkit.com/react/guides/multiple-sortable-lists)|传感器分离触摸与键盘。useSortable 用 id、index、group 管理归属。拖起物与缺口同时可见。|08 部分覆盖，跨列保存缺失|45 两列、手柄长按、几何让位、commit 拒绝回滚。不含虚拟列表、树或协同冲突合并。|
|[Animate UI](https://github.com/imskyleen/animate-ui) · MIT + Commons Clause · [Splitting Text](https://animate-ui.com/docs/primitives/animate-ui/splitting-text)|SplittingText 按 type 拆分，delay 和 transition 控制错峰，示例可重播。|02、09、16、18 已有展开原语，分段标题缺失|46 语义标题与装饰分离，Intl.Segmenter 分段，按实际行位置分组。|
|[React Bits](https://github.com/DavidHDev/react-bits) · MIT + Commons Clause · [SplitText](https://reactbits.dev/text-animations/split-text) · [实现](https://github.com/DavidHDev/react-bits/blob/main/src/content/TextAnimations/SplitText/SplitText.jsx)|GSAP SplitText、ScrollTrigger、staggerFrom 和 delay 控制入场顺序，字形与背景形成层次。|04、29–30、37 部分覆盖|46 采用原生动画与独立 SVG 线场，离屏暂停，未引入 GSAP。|
|[Magic UI](https://github.com/magicuidesign/magicui) · MIT · [Number Ticker](https://magicui.design/docs/components/number-ticker)|useInView 触发 motion value 与 spring，value、direction、decimalPlaces 控制计数呈现。|10、14、41 部分覆盖|44 采用等宽数字和真实终值，46 以可见性控制循环。|
|[bezier-easing](https://github.com/gre/bezier-easing) · MIT · [实现](https://github.com/gre/bezier-easing/blob/master/src/index.js)|BezierEasing(x1,y1,x2,y2) 用采样、牛顿迭代及区间细分从时间反解参数，再求纵坐标。|26–28 已有 CSS 曲线，编辑器缺失|47 SVG 绘图，浏览器原生 cubic-bezier 求时间进度。X 限定 0–1，Y 允许越界。弹簧单独采样。|

[Apple HIG Motion](https://developer.apple.com/design/human-interface-guidelines/motion) 用于核对直接操作、可中断和减少动态效果。Prism 的山脊图形、线场、排版与交互均独立实现。

## 01–42 接入审查

下表是源码检查及复用建议。浏览器基础操作覆盖范围见 scripts/test-examples.cjs，不能从一次操作推断任意失败路径都经过测试。

|编号与用途|状态|输入 → 反馈 → 提交|取消、失败与真实接入|
|---|---|---|---|
|01 流光导航|部分覆盖|在导航栏上滑动或使用方向键。|键盘确认后路由，取消仅清悬停|
|02 播放器展开|已有|展开封面查看专辑信息，无音频。|静音演示，收起保留播放位置需接媒体对象|
|03 图标浮起|已有|选择工具，拖动滑块调节图标间距。|记住选择 ID，失焦撤销悬停|
|04 动态波形|部分覆盖|暂停或恢复模拟波形。|波形为合成数据，暂停后保留静态帧|
|05 列表密度|已有|改变行间距并保留选择。|列表密度可本地保存，筛选失效时重新选中|
|06 弹性栅格|可以改进|选择封面，重新分配 24 栏空间。|连点以当前几何位置起步，方向键换封面|
|07 前后对比|已有|拖动滑块或用方向键比较色调。|使用真实图像及相同裁切，加载失败回原图|
|08 拖拽排序|部分覆盖|拖动条目或点击上下按钮排序。|本地排序，持久化、空列与回滚见 45|
|09 折叠详情|已有|展开条目查看设计说明。|保留 summary 默认键盘交互|
|10 进度反馈|部分覆盖|推进模拟任务，再重置进度。|手动进度，外部任务请接入 14|
|11 命令面板|已有|打开面板后按 Esc 退出。|Esc 退出，执行命令前校验目标|
|12 撤销操作|已有|归档条目，再撤销恢复。|撤销需对接服务端恢复和超时|
|13 层叠画册|已有|滑动卡片或用按钮翻页。|释放未过阈值回原卡，按钮可替代手势|
|14 按钮内进度|可以改进|生成壁纸，途中可取消，完成后可下载。|本地生图可取消，业务用 commit 与 report|
|15 液态收藏|部分覆盖|靠近爱心并点击切换收藏。|本地爱心，持久化改用 25|
|16 变形输入框|已有|展开按钮并输入内容。|输入提交先校验空值，失败保留输入|
|17 保存与重试|可以改进|模拟保存失败，点击重试。|默认模拟，接 commit 后拒绝可重试|
|18 浮动工具菜单|已有|展开菜单，选择一项工具。|Esc 或失焦收起，业务动作由宿主实现|
|19 弹性调光|已有|拖动调整亮度。|范围值要映射到产品参数，未修改系统亮度|
|20 长按解锁|已有|长按解锁，试试提前松手。|松手取消，真解锁需要宿主授权|
|21 弹簧开关|可以改进|拖动开关，在中途松手。|checked 和 commit 受控，拒绝保留起始值|
|22 碰撞沙盘|已有|甩动小球撞击另一颗，也可用方向键。|本地碰撞，限制初速且卸载时停帧|
|23 惯性选值|部分覆盖|快速滑动数字后松手。|惯性吸附后再提交，保留方向键|
|24 越界回弹|已有|拖出边界，再松手。|越界位移仅展示，松手回界|
|25 磁吸按钮|可以改进|移动指针靠近，再点击收藏。|绑定 checked，提交拒绝时不改变收藏|
|26 共享元素|可以改进|点封面展开详情，按 Esc 返回。|详情返回还原焦点，嵌入版路由由应用管理|
|27 双向推入|已有|打开封面再返回，观察推入方向。|后退反向，切页取消旧动画|
|28 圆形揭幕|已有|点击封面，以圆形揭开详情。|揭幕失败直接呈现目标页|
|29 固定分章|部分覆盖|在场景内滚动，或点击章节。|滚动定位可由章节按钮替代|
|30 分层视差|部分覆盖|缓慢滚动，观察背景与镜头移动的差异。|减少动态时取消视差|
|31 滚动视角|已有|在章节之间滚动，移动相机视角。|运镜与滚动位置绑定，返回恢复章节|
|32 可逆拆解|已有|在镜头区域向下滚动拆开镜组，再向上滚动重新组装。|拆解进度可逆，无 WebGL 回退静态内容|
|33 轨道旋转|已有|横拖镜头或使用方向键。|取消拖动释放捕获，保留方向键|
|34 局部缩放|已有|调节缩放，查看对焦环细节。|缩放受限，重置至默认焦距|
|35 材质换色|已有|点击色块切换三种材质。|颜色选择以 SKU 为准，缺货需另校验|
|36 可控光照|已有|移动光照滑块，观察高光变化。|光线为视觉参数，隐藏页停止调度|
|37 水波海报|部分覆盖|划过字面，或按「滴水」让光线折射。|水波无业务提交，低性能设备改静态海报|
|38 刮开显影|已有|擦掉银箔揭开版画，也可以一键揭晓。|刮开只揭示画面，奖品由服务端发放|
|39 黑胶唱盘|已有|转动唱片或用方向键定位进度。无音频。|唱盘无音频，真实时间取媒体事件|
|40 精密放大镜|部分覆盖|移动镜片检查雕纹，点击切换放大倍率。|图像失败提供文字描述及普通缩放|
|41 机械翻牌|部分覆盖|启动短倒计时，试试暂停、继续和重置。|倒计时到零不等同订单失效，以服务器时间为准|
|42 立体翻书|已有|向书脊方向拖动左右书页，也可以按按钮翻页。|越界回封面，保留翻页按钮|
