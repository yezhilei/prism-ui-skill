# Prism UI

## 智能设计 · v1.9.2

区分选中值与允许范围。核对时间、人数、晚数、文件格式、透明度与大小上限。先报告冲突，保留用户明确的业务约束。排班与预约使用不同工作流。

区分客户行业、旧需求、视觉参考和当前操作。原样保留不透明 sRGB 品牌色，浅色填充另配文字与边界。交付前检查实际导出页，指出冲突和未覆盖的任务。

遇到整页设计、比较多套方案、品牌约束或 DESIGN.md 交接时，先读[设计流程](references/zh-CN/intelligence.md)。用[智能设计](assets/design.html)或本地 CLI 对照真实约束，遇到冲突先报告。使用[审美核查](references/zh-CN/critique.md)逐项检查选定方案。只按需查询数据，不要把整库放入上下文。保留项目原有规则，先看差异再写文件。

47 组示例均支持简体中文和英文。保留同目录的 [language.js](assets/language.js)。可用页首按钮切换，或在示例网址后加 `?lang=zh` 或 `?lang=en`。交互后检查两种语言的状态提示、无障碍名称和窄屏排版。

## 智能推荐与关键帧

需要选型、编排时间轴或高级组件时，先看[工作室指南](references/zh-CN/composer.md)。有 Node 时可运行[本地规则](assets/composer-rules.js)。结合任务、品牌、设备和现有规范，说明选择理由、交互、时长与减少动态效果的替代方案。[离线工作室](assets/composer.html)提供 5 个可编辑组件，与原 47 组示例并列。[播放器](assets/composer-player.js)与导出共用。交付前运行对应格式并标明未测设备。

## 先读项目

查看任务涉及的页面、样式入口、组件库、现有 DESIGN.md、主题与构建命令。明确谁在什么设备上完成什么操作，以及用户要求保留的部分。已有设计语言和用户提供的参考优先。局部修改以原有组件为边界，保留路由、数据、键盘和主题行为。

## 选择与落地

1. 按 [六套设计规范](references/zh-CN/systems.md) 选主体系。已有体系优先，新项目按核心操作选。若补充另一体系，只借解决当前问题的一条原则，映射回现有字号、密度和语义变量。不要同时安装六个库。
2. 先排窄屏信息顺序，确定主操作、可折叠内容、空状态和长内容，再排宽屏列跨度、阅读宽度与对齐线。在内容放不下的位置切换布局。避免靠整体缩小或隐藏溢出通过检查。
3. 复用项目变量。缺少基础样式时按需取 [tokens.css](assets/tokens.css) 的局部变量并适配主题。多页新建或系统性改版用 [设计记录模板](references/zh-CN/design.md) 创建或增补项目 DESIGN.md，记录真实决策。单个小修不强加文档和依赖。
4. 先按下表选择场景。定义触发、反馈、取消与恢复路径。项目有现成组件时优先移植状态和动效。只加载相关参考，示例中的模拟操作应替换为真实业务结果。用原生控件，给触屏和键盘提供等价路径。
5. 遵照用户的交付范围，要求实现时在现有技术栈完成代码和可运行结果。对可中断的动作复测连点、取消后重启、失焦与失败恢复。依照 [验收清单](references/zh-CN/qa.md) 实际渲染、操作、修正并复测。交付时简述选型依据、如何体验、实测设备或模拟宽度和未验证项。

## 按任务选择交互

| 场景 | 接入指南与可运行示例 |
| --- | --- |
| 导航、列表、网格、波形、排序、弹窗 | [基础交互 01–12](references/zh-CN/motion.md) · [交互实验室](assets/lab.html) · [流光导航](assets/dock.html) |
| 按钮反馈、输入变形、工具菜单、异步重试 | [按钮与手势 13–20](references/zh-CN/controls.md) · [组件示例](assets/studio.html) · [独立实现](assets/interactions.js) |
| 弹簧、碰撞、惯性、越界回弹、磁吸、共享元素与页面转场 | [物理与转场 21–28](references/zh-CN/physics.md) · [画廊](assets/motion.html) · [运动工具](assets/motion.js) |
| 滚动叙事、分层视差、产品拆解、旋转缩放、材质和光照 | [沉浸滚动与 3D 交互 29–36](references/zh-CN/immersive.md) · [镜头演示](assets/immersive.html) · [滚动和视角工具](assets/immersive.js) |
| 水波文字、刮开显影、黑胶定位、放大镜、翻牌倒计时、翻书 | [触感实验 37–42](references/zh-CN/tactile.md) · [操作示例](assets/tactile.html) · [源码](assets/tactile.js) |
| 玻璃导航、金额动画、跨列看板、品牌官网标题、贝塞尔曲线与弹簧 | [精细动效 43–47](references/zh-CN/premium.md) · [调参](assets/premium.html) · [实现](assets/premium.js) |

路由转场要保留历史、滚动锚点和焦点。沉浸式页面保留原生滚动、章节直达、减少动态效果和无 WebGL 的替代路径。优先复用项目现有三维渲染器。避免把特效套在普通表单、长文或高频操作上。

## 导出示例代码

保留与示例同目录的 [code.js](assets/code.js) 和 [recipes.js](assets/recipes.js)，在「代码」面板中选择编号、语言和目标格式。React JSX 和 Vue 3 单文件组件通过生命周期挂载 Shadow DOM 中的原生交互。原生 JS 导出为完整 HTML。正式项目应接入现有状态、事件与样式，并保留 MIT 声明。读取技能时优先看单独的源文件，无需加载整个生成目录。

## 接入真实项目

官网支持场景搜索与实时调参。接到带参数的提示词时，将颜色、半径、点按反馈和适用的弹簧参数映射到现有设计变量。React 和 Vue 支持 theme、busy、disabled 和 onAction 或 @action。21 号开关和 25 号收藏可用 compact 单独显示，React 用 checked 与 onCheckedChange，Vue 用 v-model:checked。把异步保存接入 commit(next, signal)，失败时拒绝 Promise 并呈现可访问错误，卸载时取消未完成的请求。测试键盘、连续操作、失败与恢复。登录按钮可参考 17 号的失败重试，不要把示例进度作为认证结果。

## 中文客户端

涉及 DeepSeek Harness、豆包工作、TRAE 国内版或纯提示词交付时，阅读[宿主与离线约定](references/zh-CN/clients.md)。
