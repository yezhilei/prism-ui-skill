# <img src="site/prism.svg" width="34" alt=""> Prism UI

**v1.8.0 · Motion Studio**　[在线调参](https://yezhilei.github.io/prism-ui-skill/#demo-43) · [变更和回退](CHANGELOG.md) · [接入示例](COMPONENTS.md) · [差距表](MATRIX.md) · [截图与试用](https://yezhilei.github.io/prism-ui-skill/review/)

[打开动效工作室](https://yezhilei.github.io/prism-ui-skill/skills/prism-ui/assets/composer.html?lang=zh) · [智能推荐](https://yezhilei.github.io/prism-ui-skill/skills/prism-ui/assets/composer.html?lang=zh&brief=1) · [使用说明](skills/prism-ui/references/zh-CN/composer.md)

描述任务，获取可解释的本地建议。用时间轴调整 5 个工作室组件，保存 JSON 或导出 HTML、React、Vue、CSS。原有 47 组示例保留原编号。

[43 玻璃导航](https://yezhilei.github.io/prism-ui-skill/#demo-43) · [44 金额动画](https://yezhilei.github.io/prism-ui-skill/#demo-44) · [45 拖拽看板](https://yezhilei.github.io/prism-ui-skill/#demo-45) · [46 标题入场](https://yezhilei.github.io/prism-ui-skill/#demo-46) · [47 曲线实验室](https://yezhilei.github.io/prism-ui-skill/#demo-47)


[国内下载和中文教程](https://yezhilei.github.io/prism-ui-skill/cn/) · [DeepSeek Harness / 豆包工作 / TRAE 国内版](cn/README.md) · [中文纯提示词](downloads/prism-ui-zh-1.8.0.txt) · [同题生成实测](https://yezhilei.github.io/prism-ui-skill/cn/#results)

[English](README.md) · **简体中文**　/　[官网](https://yezhilei.github.io/prism-ui-skill/) · [交互实验室](https://yezhilei.github.io/prism-ui-skill/#play) · [安装](#选择你的开发工具)

**滚动拆开一枚镜头，再往回滚，把它装回去。** Prism UI 把 47 个中英双语交互示例和 6 套设计规范整理成一个可跨工具使用的 Skill。按场景搜索，实时调节主题色、圆角和反馈，复制 React、Vue 3 或原生 JS 代码，或把定制参数连同提示词交给 AI。

[调节磁吸按钮](https://yezhilei.github.io/prism-ui-skill/#demo-25) · [组件接入与保存失败处理](COMPONENTS.md) · [一键升级](https://yezhilei.github.io/prism-ui-skill/#install)

[试玩镜头拆解](https://yezhilei.github.io/prism-ui-skill/?utm_source=github&utm_medium=readme&utm_campaign=v1#demo-32) · [甩动小球](https://yezhilei.github.io/prism-ui-skill/?utm_source=github&utm_medium=readme&utm_campaign=v1#demo-22) · [对比旅宿页](https://yezhilei.github.io/prism-ui-skill/?utm_source=github&utm_medium=readme&utm_campaign=v1#compare-vela) · [看 32 秒短片](https://yezhilei.github.io/prism-ui-skill/?utm_source=github&utm_medium=readme&utm_campaign=v1#film-zh)

[用手指划出水波](https://yezhilei.github.io/prism-ui-skill/#demo-37) · [刮开一张版画](https://yezhilei.github.io/prism-ui-skill/#demo-38) · [翻一本地图册](https://yezhilei.github.io/prism-ui-skill/#demo-42)

[![ORBIT 50 镜头拆开再组装，点击进入可操作页面](launch/lens.gif)](https://yezhilei.github.io/prism-ui-skill/?utm_source=github&utm_medium=readme&utm_campaign=v1#demo-32)

**[试玩三个 AI 生成的网页](https://yezhilei.github.io/prism-ui-skill/#models)** · 同一份静音混音器需求，三个 OpenAI 模型各生成一次。[查看原始提示词、网页与浏览器实测](models/README.md)。

### 选择你的开发工具

[官网选择器](https://yezhilei.github.io/prism-ui-skill/#install) · [中文技能文档](skills/prism-ui/SKILL.zh-CN.md) · [English](skills/prism-ui/SKILL.md) · [跨系统测试](https://github.com/yezhilei/prism-ui-skill/actions/workflows/skill-checks.yml)

在项目根目录使用 Node.js 22+ 和 npm 执行一条命令。把最后的 `codex` 换成 `claude`、`cursor`、`copilot`、`gemini`、`windsurf`、`deepseek`、`trae` 或 `antigravity`。已有全局副本时无需再装。

```sh
npx -y --package=https://yezhilei.github.io/prism-ui-skill/downloads/prism-ui-skill-1.8.0.tgz prism-ui codex
```

已有项目版时，在上面命令末尾加 `--upgrade`。官方旧版会自动备份至项目根目录，已修改的文件保留原样。追加 `--dry-run` 可预览差异。

### 手动安装（任选其一）

[下载 v1.8.0 技能包](https://yezhilei.github.io/prism-ui-skill/downloads/prism-ui-v1.8.0.zip) · [各工具安装方法](COMPATIBILITY.md) · [MIT 授权范围](NOTICE.md)

解压后将整个 `prism-ui` 文件夹放进项目的 `.agents/skills/`，在 Codex 新会话里试试这条提示词。

```text
$prism-ui 给现有产品页的镜头做滚动拆解。向上滚动时按原路径组装，键盘可切换章节，减少动画模式下显示静态分解图。
```

觉得有用可以给仓库点个 Star。想要第 43 个交互？[告诉我你在哪个页面遇到了什么问题](https://github.com/yezhilei/prism-ui-skill/issues/new?template=interaction.md)。

[英文短片](https://yezhilei.github.io/prism-ui-skill/?utm_source=github&utm_medium=readme&utm_campaign=v1#film-en) · [中文竖版](https://yezhilei.github.io/prism-ui-skill/?utm_source=github&utm_medium=readme&utm_campaign=v1#film-vertical) · [开关音效](https://yezhilei.github.io/prism-ui-skill/?utm_source=github&utm_medium=readme&utm_campaign=v1#spring) · [发布素材](launch/README.md)

## 行业案例与真实页面对比

[打开四个行业案例](https://yezhilei.github.io/prism-ui-skill/#show)，拖动分隔线比较初版和 Prism UI 改造版。两版共用业务逻辑与主图，可分别打开操作。

| 行业 | 初版 | Prism UI | 前后对比 |
| --- | --- | --- | --- |
| FOLD · 精品咖啡 | [初版](https://yezhilei.github.io/prism-ui-skill/cases/fold-before.html) | [体验](https://yezhilei.github.io/prism-ui-skill/cases/fold.html) | [拖动对比](https://yezhilei.github.io/prism-ui-skill/#compare-fold) |
| VELA · 山间旅宿 | [初版](https://yezhilei.github.io/prism-ui-skill/cases/vela-before.html) | [体验](https://yezhilei.github.io/prism-ui-skill/cases/vela.html) | [拖动对比](https://yezhilei.github.io/prism-ui-skill/#compare-vela) |
| RELAY · 电商分析 | [初版](https://yezhilei.github.io/prism-ui-skill/cases/relay-before.html) | [体验](https://yezhilei.github.io/prism-ui-skill/cases/relay.html) | [拖动对比](https://yezhilei.github.io/prism-ui-skill/#compare-relay) |
| PHASE · 演出票务 | [初版](https://yezhilei.github.io/prism-ui-skill/cases/phase-before.html) | [体验](https://yezhilei.github.io/prism-ui-skill/cases/phase.html) | [拖动对比](https://yezhilei.github.io/prism-ui-skill/#compare-phase) |

[![VELA](cases/vela.jpg)](https://yezhilei.github.io/prism-ui-skill/#compare-vela)

这是同一轮开发中的实际改造，包含额外设计和开发时间。案例使用虚构数据，交易均为模拟。 [任务、初版提交与复核方法](cases/README.md)

## 先试效果

[下载完整 ZIP](https://github.com/yezhilei/prism-ui-skill/archive/refs/heads/main.zip)，解压后进入 `skills/prism-ui/assets`，双击 HTML 即可离线体验。GitHub 文件页面显示源代码。请保留同目录的 JS 文件。

1. [沉浸滚动与 3D 交互 29–36](skills/prism-ui/assets/immersive.html) → 打开 `immersive.html`，滚动拆解 ORBIT 50 概念镜头。横拖旋转、切换材质、缩放和调整光照，也能点章节直达。
2. [物理交互与页面转场 21–28](skills/prism-ui/assets/motion.html) → 打开 `motion.html`，选择共享元素、双向推入或圆形揭幕，再点作品。用 Esc 或浏览器后退返回。往下滑可以甩动小球、拖动开关和调节数字。
3. [按钮与手势 13–20](skills/prism-ui/assets/studio.html) → 打开 `studio.html`，试试可取消的生成按钮、保存失败重试和浮动工具菜单。
4. [基础交互 01–12](skills/prism-ui/assets/lab.html) → 打开 `lab.html`，或单独体验 [流光导航](skills/prism-ui/assets/dock.html)。

## 一键复制代码

打开[水波海报](https://yezhilei.github.io/prism-ui-skill/#demo-37)或其他任意示例，选择 **React**、**Vue** 或 **原生 JS**，点击「复制代码」。点「查看代码」也可以直接下载文件。离线示例页右下方的「代码」按钮可选择编号、格式和下载文件。

| 格式 | 以第 37 组为例 |
| --- | --- |
| React | 保存为 `Prism37.jsx`，在已有 React 项目中默认导入并使用 `<Prism37 />`。 |
| Vue 3 | 保存为 `Prism37.vue`，在项目的 `<script setup>` 中导入，在模板中使用 `<Prism37 />`。 |
| 原生 JS | 完整粘贴到 `Prism37.html`，用浏览器打开即可。 |

组件包含样式、交互逻辑和 MIT 声明，无需嵌入官网。React 和 Vue 通过各自的生命周期管理同一套原生交互，样式通过 Shadow DOM 隔离。剪贴板受限时可以手动复制或下载。[构建与测试](COMPATIBILITY.md#code-exports)

### 沉浸式滚动与三维展示

[![ORBIT 50 的 WebGL 镜组拆解](immersive.png)](https://yezhilei.github.io/prism-ui-skill/skills/prism-ui/assets/immersive.html)

[接入指南和最小示例](skills/prism-ui/references/zh-CN/immersive.md) · [滚动及轨道控制](skills/prism-ui/assets/immersive.js) · [镜头模型和着色器](skills/prism-ui/assets/optic.js) · [场景逻辑](skills/prism-ui/assets/showcase.js)

| 阶段 | 机制 |
| --- | --- |
| 29–32 沉浸式滚动 | 固定舞台分章、分层视差、滚动视角轨道、可逆拆解 |
| 33–36 三维交互 | 轨道旋转、局部缩放、材质换色、可控光照 |
| 37–42 触感实验 | [水波](https://yezhilei.github.io/prism-ui-skill/#demo-37)、刮开显影、黑胶定位、精密放大镜、翻牌计时与[翻书](https://yezhilei.github.io/prism-ui-skill/#demo-42) · [接入与灵感来源](skills/prism-ui/references/zh-CN/tactile.md) |
| 43–47 精细动效 | 玻璃导航、数字滚动、拖拽看板、标题入场、曲线实验室 · [指南](skills/prism-ui/references/zh-CN/premium.md) |

演示使用程序生成的三维几何与纹理，无外部模型或在线依赖。保留同目录的三个 JS 文件。设备不支持 WebGL 时提供二维结构图，旋转和调光会停用。减少动态效果与短横屏模式下用按钮选章。镜头是原创概念模型，标记和光学效果仅用于展示。

<details>
<summary>查看物理交互与页面转场预览</summary>

![物理交互与页面转场](motion.png)

</details>

### 复用物理交互与页面转场

[接入指南和可运行示例](skills/prism-ui/references/zh-CN/physics.md) · [运动工具](skills/prism-ui/assets/motion.js) · [演示逻辑](skills/prism-ui/assets/playground.js)

物理交互包含弹簧开关、圆盘碰撞、惯性选值、越界回弹和磁吸按钮。三种转场演示同一文档中的画廊与详情视图，支持地址直达、历史导航、焦点恢复和减少动态效果。实际跨文档或异步框架路由需按项目调整。

<details>
<summary>查看按钮与手势预览</summary>

![八个按钮与手势组件](studio.png)

</details>

| 适用场景 | 可以试的交互 |
| --- | --- |
| 作品集与媒体页面 | 流光导航、播放器展开、图标浮起、动态波形 |
| 后台与协作工具 | 列表密度、弹性栅格、拖拽排序、命令面板 |
| 商品展示与工作流程 | 前后对比、折叠详情、进度反馈、撤销操作 |
| 媒体与创作 | 层叠画册、液态收藏、弹性调光、浮动工具菜单 |
| 任务与状态 | 按钮内进度、变形输入框、保存与重试、长按解锁 |

## 单独使用按钮与手势组件

把 [interactions.js](skills/prism-ui/assets/interactions.js) 放在网页旁边，下面两行就能嵌入收藏按钮。组件在浏览器本地运行，可以同时放多份。

```html
<prism-demo kind="magnet" bare></prism-demo>
<script src="./interactions.js"></script>
```

查看 [选型表、事件接口和 6 条 X 灵感出处](skills/prism-ui/references/zh-CN/controls.md)。生成壁纸会在本地绘制实际 PNG，可取消或下载。保存与重试使用模拟请求，刷新会清空演示状态。长按解锁只用于界面反馈。

<details>
<summary>查看基础交互示例</summary>

![24 栏交互示例](preview.png)

</details>

## 其他开发工具

[跨工具安装与实测记录](COMPATIBILITY.md)覆盖九种项目安装方式。Codex、Claude Code、Gemini CLI 和 GitHub Copilot CLI 均已识别项目技能。[MIT 许可与素材范围](#许可范围)

## 安装到 Codex

已有 Codex 的用户可以在对话框发送下面这句话。

> 请用 $skill-installer 从 https://github.com/yezhilei/prism-ui-skill 安装 skills/prism-ui 到我的用户技能目录，并核对文件。

完整仓库中取 `skills/prism-ui`，独立技能包中取 `prism-ui`。如需用户级安装，将整个 `prism-ui` 文件夹复制到用户目录的 `.agents/skills/` 下，保留 agents、references 和 assets。已有同名目录请先核对版本，避免重复安装。打开新会话，在技能列表里搜索 `prism-ui`，未显示时重启 Codex。参阅 [Codex 技能文档](https://developers.openai.com/codex/skills/)。

## 什么时候用

允许自动选择。直接描述网页需求即可，是否调用由 Codex 根据上下文判断。要指定这套规则，在任务前加 `$prism-ui`。

- `$prism-ui 做一个耳机产品页，用滚动展示结构拆解，支持拖动旋转、换色与调光。手机保留纵向滚动，低性能设备提供结构图。`
- `$prism-ui 为我的作品集添加共享元素转场，进入详情时放大封面，返回时恢复焦点和位置。支持减少动态效果。`
- `$prism-ui 给设置页做一个可横拖的弹簧开关，支持键盘、取消拖动和快速反转。`
- `$prism-ui 给我的作品集加入层叠画册与液态收藏，保留现有风格，支持键盘与减少动态效果。`
- `$prism-ui 做一个摄影作品集，用前后对比展示调色效果，手机上能滑动，桌面能用方向键。`
- `$prism-ui 在现有后台增加紧凑和舒适两种列表密度，保持原有筛选、排序与选中状态。`
- `$prism-ui 给我的项目页加一个命令面板，用 Esc 关闭并检查焦点返回。沿用现有主题。`

## 工作方式

1. [选主体系](skills/prism-ui/references/zh-CN/systems.md)。Apple HIG、Material Design 3、IBM Carbon、Microsoft Fluent 2、Ant Design 和 Atlassian。逐条链接官方出处，区分原始原则与 Web 实现建议。
2. [记录设计决策](skills/prism-ui/references/zh-CN/design.md)，按需采用 [CSS 变量](skills/prism-ui/assets/tokens.css)。优先保留原项目的设计语言和技术栈。
3. [按操作选交互](skills/prism-ui/references/zh-CN/motion.md)，覆盖触控、键盘与减少动态效果。
4. [在浏览器验收](skills/prism-ui/references/zh-CN/qa.md)，检查窄屏、内容溢出、关键状态和恢复路径。

灵感来自 [这则设计规范与动效演示](https://x.com/2363yzzy/status/2136672098303267135)。本项目是独立整理的非官方工具，未打包原视频或各厂商的组件库。波形示例中的模拟播放器不含音频，波形与任务进度为本地模拟。示例只演示前端状态，不连接账户、上传服务或业务后台。

## 许可范围

自有代码与文档（含 Skill）采用 [MIT 许可证](LICENSE)。分发副本或实质性部分时，请保留版权与许可声明。品牌标识、图片、宣传图文、视频、配乐和音效另行保留。[查看授权范围及署名](NOTICE.md)
