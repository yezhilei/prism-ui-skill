# 四个行业，八个可运行页面

[官网案例](https://yezhilei.github.io/prism-ui-skill/#show) · [任务与验收条件](briefs.md) · [初版提交](https://github.com/yezhilei/prism-ui-skill/commit/a445d079bff75a05ae72190f7b61eda41bc32389) · [两版共用的计算逻辑](core.js)

## 对比怎么做的

先按任务完成四个功能初版，包括表单校验、选座限制和 CSV 下载，测试后单独保存提交。接着在同一轮 Codex 开发中按 [Prism UI](../skills/prism-ui/SKILL.md) 选用布局原则与交互方式，保留初版 HTML 和共用计算逻辑。咖啡与湖畔木屋图片由 AI 生成，两版使用相同文件。海报图形和图表是原生 SVG。

初版使用 [base.css](base.css)。改造版使用 [edition.css](edition.css)、[edition.js](edition.js) 与 Skill 自带的 [motion.js](../skills/prism-ui/assets/motion.js)。桌面对比渲染 1280 × 800 的网页，手机对比渲染 390 × 850 的网页。两个页面在相同尺寸下缩放并裁切。滑动只改变显示区域，打开单独页面可操作全部功能。

这是同一作者在已有 Skill 上下文中的连续迭代，改造版投入了额外的设计和实现工作。未开展独立的模型盲测或用户研究，无法据此计算转化率、效率提升或技能的独立贡献。网页提示词用于复用改造思路。

| 案例与在线对比 | 设计依据 | 初版源码 | 改造版源码 |
| --- | --- | --- | --- |
| [FOLD](https://yezhilei.github.io/prism-ui-skill/#compare-fold) | Material 3 的自适应布局。包装局部缩放，数量步进，购物袋弹簧反馈 | [初版](fold-before.html) | [改造版](fold.html) |
| [VELA](https://yezhilei.github.io/prism-ui-skill/#compare-vela) | Apple HIG 的沉浸式内容。全幅场景、原生滚动视差、可修改的摘要 | [初版](vela-before.html) | [改造版](vela.html) |
| [RELAY](https://yezhilei.github.io/prism-ui-skill/#compare-relay) | Carbon 的数据密度与层级。趋势图、时间轴和日期表同步选择 | [初版](relay-before.html) | [改造版](relay.html) |
| [PHASE](https://yezhilei.github.io/prism-ui-skill/#compare-phase) | Material 3 的宽窄布局与选择反馈。可选连座、分区和模拟票根 | [初版](phase-before.html) | [改造版](phase.html) |

## 复核路径

在仓库根目录运行 `python -m http.server 8080 --bind 127.0.0.1` 后打开 [本地对比](http://127.0.0.1:8080/#compare)。所有案例使用虚构品牌与示例数据，无付款、占座或预订服务。

在 Edge 的桌面与窄屏视口中，对两版分别执行下表操作。窄屏为浏览器模拟。

| 操作 | 检查结果 |
| --- | --- |
| FOLD 选 500 g 手冲粉两包加入购物袋 | 合计 ¥336，可清空 |
| VELA 选三位客人和两晚 | 试订摘要合计 ¥2,920，可返回修改 |
| RELAY 切至近七天订单并按 Home，导出 CSV | 选中 06/24，CSV 有一行表头和七行数据 |
| PHASE 试选已售 A3，选 A1 与 D1，返回后再选至四席 | A3 禁用，两席 ¥560，第五席受限，取消一席后恢复 |

## English

These are sequential redesigns built in the same Codex session with prior knowledge of the skill. The first commit preserves four working prototypes. The second adds Prism UI guidance, motion utilities and extra design work. The comparison renders both HTML pages at matched viewport sizes. Open either version to interact. This is a development record with no controlled attribution or conversion claims. All transactions are simulated. The two photographs are AI-generated.
