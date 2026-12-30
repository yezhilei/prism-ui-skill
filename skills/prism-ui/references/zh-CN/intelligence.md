# 智能设计使用手册

从 Skill 根目录打开 [智能设计](../../assets/design.html)。可直接使用本地文件。手机用 A/B/C 切换，桌面并排。若浏览器限制 file 存储，导出 JSON 后再关闭。通过“约束与锁定”纠正任务、固定布局或色板，圆箭头只改一套。修改需求后先点生成。自动恢复仅保留参数，原文须自行保管。导出使用样例初始数据，当前试填内容和个人信息不会写入文件。

优先检查现有品牌变量、字体授权与业务状态。询问与结果密切相关的缺失信息。核对需求中的限制，不确定时不要自行推断成交、价格或资质。引擎采用离线双语词表与约束规则，支持列出的任务和颜色家族。长句、隐喻、混合多任务和任意精确品牌色须人工核对。强制指定的原有品牌值若无法映射，应保留并报告，不能静默近似。

## 浏览与生成

在当前技能目录用 Node.js 22+ 运行。build 的目标路径必须不存在。结果包括 A、B、C 三个目录。真实项目使用已有数据与后端接口替换样例，不得把前端状态视为已成交。

~~~sh
node assets/design-cli.cjs find "booking"
node assets/design-cli.cjs build my-options "Mobile cabin booking. No carousel. Ivory and forest green. Animation at most 200ms."
~~~

整页仅导出 HTML（包含 CSS 和 JS），同时可下载 DESIGN.md、tokens.css 和 project.json。项目 JSON 通过“约束与锁定”内的 JSON ↑ 载入，其他两个视图共用导入参数。组件继续用 Motion Studio 导出 React、Vue、HTML、CSS 和单独的关键帧 JSON。两种 JSON 不混用。时间轴接收组件编号、最接近的色系和时长；原生日期控件不映射为其他组件。

## 接手已有项目

只在得到授权的项目路径里使用下方命令。第一步打印差异，没有写入。逐项检查品牌、禁止项、人工备注和自定义语义变量。只有确认后才用输出的摘要执行第二步。已有无签名管理块、手工改动、显式冲突或预览过期都会中止。保留管理块外的文字。识别简单十六进制变量不能代替检查已有样式表。文件初始安装方式与命令行托管方式二选一，网页下载的普通文档请先放在项目外对照。

~~~sh
node assets/design-project.js my-options/A/project.json ./project
node assets/design-project.js my-options/A/project.json ./project --apply REVIEWED_DIGEST
~~~
核验选定方案的真实表单值、禁用状态、键盘焦点、语言切换、断网重开和错误恢复。在文档里记录实际验证的平台，不可把样例级测试写成用户项目的结果。
