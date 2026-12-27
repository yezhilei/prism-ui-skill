# Prism UI

为 Codex 网页开发准备的中文技能。根据已有前端项目、用户任务和可用空间选择设计体系，生成可复用的样式变量与可操作组件，再用浏览器检查关键状态。

**6 套设计规范 · 12 组交互 · 无需前端构建即可试用示例**

![24 栏交互示例](preview.png)

## 先试效果

下载仓库 ZIP 并解压，打开 [交互实验室](skills/prism-ui/assets/lab.html)。GitHub 文件页显示源代码，请用本地浏览器打开 HTML。要单看流光导航，双击同目录的 [dock.html](skills/prism-ui/assets/dock.html)。无需联网。

| 适用场景 | 可以试的交互 |
| --- | --- |
| 作品集与媒体页面 | 流光导航、播放器展开、图标浮起、动态波形 |
| 后台与协作工具 | 列表密度、弹性栅格、拖拽排序、命令面板 |
| 商品展示与工作流程 | 前后对比、折叠详情、进度反馈、撤销操作 |

## 安装到 Codex

已有 Codex 的用户可以在对话框发送下面这句话。

> 请用 $skill-installer 从 https://github.com/yezhilei/prism-ui-skill 安装 skills/prism-ui 到我的用户技能目录，并核对文件。

也可将解压后的整个 `skills/prism-ui` 文件夹复制到用户目录的 `.agents/skills/` 下，保留 agents、references 和 assets。已有同名目录请先核对版本，避免重复安装。打开新会话，在技能列表里搜索 `prism-ui`，未显示时重启 Codex。参阅 [Codex 技能文档](https://developers.openai.com/codex/skills/)。

## 什么时候用

允许自动选择。直接描述网页需求即可，是否调用由 Codex 根据上下文判断。要指定这套规则，在任务前加 `$prism-ui`。

- `$prism-ui 做一个摄影作品集，用前后对比展示调色效果，手机上能滑动，桌面能用方向键。`
- `$prism-ui 在现有后台增加紧凑和舒适两种列表密度，保持原有筛选、排序与选中状态。`
- `$prism-ui 给我的项目页加一个命令面板，用 Esc 关闭并检查焦点返回。沿用现有主题。`

## 工作方式

1. [选主体系](skills/prism-ui/references/systems.md)。Apple HIG、Material Design 3、IBM Carbon、Microsoft Fluent 2、Ant Design 和 Atlassian。逐条链接官方出处，区分原始原则与 Web 实现建议。
2. [记录设计决策](skills/prism-ui/references/design.md)，按需采用 [CSS 变量](skills/prism-ui/assets/tokens.css)。优先保留原项目的设计语言和技术栈。
3. [按操作选交互](skills/prism-ui/references/motion.md)，覆盖触控、键盘与减少动态效果。
4. [在浏览器验收](skills/prism-ui/references/qa.md)，检查窄屏、内容溢出、关键状态和恢复路径。

灵感来自 [这则设计规范与动效演示](https://x.com/2363yzzy/status/2136672098303267135)。本项目是独立整理的非官方工具，未打包原视频或各厂商的组件库。播放器不含音频，波形与任务进度为本地模拟。示例只演示前端状态，不连接账户、上传服务或业务后台。
