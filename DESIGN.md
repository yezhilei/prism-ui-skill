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
