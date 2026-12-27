# 如何选主体系

已有组件库与品牌约束先于下表。以下每项第一段提炼官方依据，第二段是 Prism 的网页实现建议。核对组件 API 时以项目锁定版本为准。链接仅供查证，离线时仍可按这些原则工作。

## Apple HIG · 沉浸式内容、移动端工具

[Apple Layout](https://developer.apple.com/design/human-interface-guidelines/layout) 强调布局随窗口和方向调整，安全区保护主要信息与控件不被系统界面遮挡。

网页建议：全出血背景可以伸到边缘。固定导航为底部系统区域留空间，例如 padding-block-end: max(1rem, env(safe-area-inset-bottom, 0px))，滚动区另留导航实际高度。检查横屏、输入法和放大文字。玻璃层给出不透明背景兜底，在最亮一帧验证文字。单纯添加模糊无法解决遮挡。

## Material Design 3 · 多窗口应用与列表详情

[Material 布局](https://m3.material.io/foundations/layout/overview) 的自适应原则可由 [Google 开发文档](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes) 核对。按当前可用窗口空间决策，窗口大小可以在运行中改变。

网页建议：例如列表至少需要 18rem，详情至少 28rem，间隔 1.5rem，则容器可用内宽达到 47.5rem 才并列。较窄时单列，打开详情保留选中项和返回滚动位置。嵌入侧栏时优先容器查询。验证矮横屏可滚动。不要照搬 Android dp 为 CSS px。

## IBM Carbon · 高密度数据、表格与分析

[Carbon Spacing](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) 使用具名间距等级。例：$spacing-03 为 8px，-05 为 16px，-06 为 24px，-10 为 64px，-13 为 160px。不同断点可选择不同等级。

网页建议：表内图标与文字用 8px，字段组用 16px，分区用 24px 作为试排起点。数字列向末端对齐并使用等宽数字。表格保留列标题和排序状态，窄屏优先保留标识、关键值和操作，必要时让表格容器局部滚动。勿把整页改成小字号。

## Microsoft Fluent 2 · 命令栏、编辑器与办公工具

[Fluent Layout](https://fluent2.microsoft.design/layout) 以 4px 为间距基础单元，提供重排、移动、显隐等响应式策略。

网页建议：用 4、8、12、16px 试排图标、命令组与工具栏。图标可小于点击区域。空间不足先移动低频项到更多菜单，保留当前任务和保存状态。菜单关闭将焦点还给入口。仅有图标时给出可访问名称。

## Ant Design · 多栏后台、筛选和表单

[布局](https://ant.design/docs/spec/layout/) 与 [栅格](https://ant.design/components/grid/) 将一行分为 24 份，超出时列会换行。

网页建议：详情加辅助栏可用 16+8，三等分用 8+8+8，单主图可用 12+6+6。使用 repeat(24,minmax(0,1fr)) 配合 span，列间距交给 gap。窄屏按任务顺序逐项跨 24 列。输入框、字段提示及错误左边对齐，检查长标签换行。只有单列文章时用阅读宽度即可。

## Atlassian · 协作列表、看板与跨页一致性

[Atlassian Spacing](https://atlassian.design/foundations/spacing/) 中 space.100 是 8px，较小值适合紧密内容，较大值能表达组与区块的关系。

网页建议：用语义名区分行内间距、卡片内边距、分组间距。例：紧凑模式将行距设为 8px，舒适模式切换至 16px，命中区、选择和滚动锚点保持稳定。拖动后给出位置反馈与键盘替代路径。

## 冲突例子

已使用 Ant 的项目希望有 Apple 风格的底栏。沿用 Ant 主题、栅格与按钮状态，只引入安全区和受控半透明层。若要处理跨页密度，在语义变量上切换，不同时保留三套同义间距。
