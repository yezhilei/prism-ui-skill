# Design Intelligence · Preview decisions

The main task is comparing a decision under constraints. Keep three equal comparison frames on wide screens. At 1020px switch to one active frame. Below 720px the generated page stacks fields. Use the selected palette for the page and reserve violet for the editor. Date inputs stay native, motion honors reduced motion and missing matches stay visible.

The default stay comparison uses the VELA demo photo with one price source across views. See [the exported record](evidence/民宿/0/DESIGN.md) and [test inventory](evidence/index.html).

# Prism UI 官网

以既有示例的深色舞台、薄荷色反馈和原生 HTML 为基础。遵循 Apple HIG 的直接操作与可中断反馈原则。网站、图标和 WebGL 扭结均独立实现。

- 首页让访客先体验材质和旋转，再按类别进入实验室。每个示例在同源框架里单独加载，保留原示例配色。导航、运行时提示、辅助标签和复制指令跟随中英文选择。切换语言时保留用户输入和控件状态。
- 模型实测区按相同布局宽度显示三份未经修改的演示页，用独立沙箱隔离脚本。保留原始英文界面，在框架外给出双语观察与复测入口。
- 使用 site/site.css 的语义变量管理前景、背景、面板、边框和强调色。标题使用系统无衬线体，序号和标签使用等宽字体。浅色模式降低强调色明度。
- 窄屏先显示介绍和主要操作，再放置模型。类别采用两列，实验室列表可横滑，保留上一个与下一个按钮。
- 拖动模型可改变视角，方向键可旋转，Home 复位。系统要求减少动态效果时关闭自动运动。离屏停止绘制。WebGL 不可用时显示预渲染的静态模型。
- 发布目录为 main 根目录。更改交互编号时同步维护 site/site.js 的分组、提示词、演示选择器和两个 README。

## 行业案例

案例区直接链接到八个独立页面。对比使用两份真实页面，同步桌面或手机视口，以原生 range 控制裁切，左右按键也可调整。预览区避免拦截纵向滚动，实际操作在独立页面中进行。各行业使用自己的字色、密度与操作布局。案例的业务约束与共用脚本见 [对比说明](cases/README.md)。

## 示例代码与触控

- 在示例和提示词之间放置格式选择、预览和复制。当前选择跨示例保留，剪贴板受限时提供文本选择和文件下载。离线版使用同一代码目录。
- 触感实验只处理同一链接内完成的单指短按。超过移动阈值、触摸取消、长按或多指手势保留浏览器原有行为。

## v1.6 · Chinese setup

The primary action follows the host. Use a project path for Harness and TRAE, an archive for Doubao Work, and editable text for ordinary chat. The guide pairs paper surfaces with pine and orange accents. Native links keep downloads available without JavaScript. Sandbox live samples, show measured states alongside them, and let the narrow layout stack the two results.

## 1.7 · Premium motion

延续深色舞台、薄荷操作色、系统字体与等宽标记。每个场景只留一个视觉主体。43 用暖色山脊说明透镜位置，44 的金额与走势采用同一数据源，45 用细线缺口标识目标列，46 的静态文字始终可读，47 以薄荷方块和琥珀圆点区分两类运动。所有图形使用局部 CSS 或内联 SVG。

使用 44px 操作热区、12px 基础圆角和 14–30px 内边距。按钮内的图标与文字共用中心线。窄屏标题与控制区垂直排列。按 150、280、420、720ms 区分快速反馈、状态变化、布局和叙事。可直接操作的物体始终先跟手，释放时再吸附。详见 [状态过程](MOTION.md)。
