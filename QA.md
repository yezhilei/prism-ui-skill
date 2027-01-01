## v1.9.2 · 业务语义与任务约束 / Business constraints

[智能设计 / Try it](https://yezhilei.github.io/prism-ui-skill/skills/prism-ui/assets/design.html) · [验收报告 / Evidence](https://yezhilei.github.io/prism-ui-skill/evidence/1.9.2/)

- Separate appointment exclusions and selected times. 选中时间、可约范围、满号状态分别处理。
- Check image input and output sizes independently. Preserve PNG alpha and reject unsupported combinations. 图片导出默认 JPEG，透明要求可用 PNG 或支持 WebP 编码的浏览器。输出目标 1–8192 KB。
- Apply guests and nights to the cabin example. 住宿支持 1–12 位成人、1–30 晚，按整栋每晚计价。
- Distinguish staff rosters from patient appointments. 三晚夜班示例支持缺岗、资质与连续夜班的检查和修复。仅供原型演示。

### Reproduce / 复查
Run from the repository root with Node.js 22+ and the project's dev dependencies. Browser runs use Edge by default. Set PRISM_BROWSER=chrome or PRISM_ENGINE=firefox / webkit with the relevant Playwright browsers installed.

~~~sh
npm run test:business
npm run test:flows
node scripts/check-independent.cjs
node scripts/check-downloads.cjs
node --test scripts/install.test.mjs
~~~

Each of three AI evaluators prepared 105 bilingual briefs and froze its scoring script against the published field contract. No external customer data. The first candidates passed 67 + 45 + 87 = 199 of 315. The 315/315 replay came after tuning. v1.9.1 scored 41/315 under new field requirements, including explicit defaults it did not provide. This is not a general language accuracy benchmark. Roster briefs evaluate routing, while separate browser checks exercise three-night demo constraints. 771 generated plans were serialized, validated and checked against embedded page data.

evidence/1.9.2 下各题库含原始 cases.json、run.cjs 和 freeze.json。baseline、first、final 记录按 id 与原题对应，allThree 表示三个相同观测值。sourceSha256 是未精简运行记录的校验值。开发回归 before/after 另计。三引擎各 12 份导出页测试含实际 PNG 文件解码、住宿计价和排班错误恢复。手机测试为模拟，未覆盖实体设备。范围外需求需人工核对。

---

## v1.9.1 · Precision / 精确推荐

[复查独立测试 / Evidence](https://yezhilei.github.io/prism-ui-skill/evidence/1.9.1/) · [Release](https://github.com/yezhilei/prism-ui-skill/releases/tag/v1.9.1)

- 区分参考背景、当前任务、改口与禁用项。新增周六洁牙时段、图片压缩与精确品牌色示例。在智能设计的示例下拉框里选择前三项即可体验。
- Preserve opaque sRGB HEX, RGB and HSL through page export, JSON and Motion Studio handoff. Check derived text and focus colors. Transparent fills and wide-gamut colors need manual design.
- Select a Saturday cleaning slot, compare a local JPEG against the input, or pick a seat with #C2410C. Booking is simulated. No photo upload or server is involved.

### 本地复查 / Reproduce

在仓库根目录执行。Node 22+，浏览器测试先安装 package.json 中的开发依赖和相应 Playwright 浏览器。默认 Chromium 使用 Edge，Chrome 可设置 PRISM_BROWSER=chrome。PRISM_ENGINE 可选择 firefox 或 webkit。

~~~sh
npm run test:precision
node scripts/check-independent.cjs
npm run test:offline191
node scripts/check-downloads.cjs
node --test scripts/install.test.mjs
~~~

两组独立 AI 测试者事前冻结的双语题，各自首次运行使用不同候选代码。第一组 48 道，v1.9.0 通过 30，首次 33。第二组 40 道，旧版通过 19，第一组修复后首次 28，含 2 条回退。主要缺陷是把客户背景当主任务、漏掉严格上限和色彩矛盾。两组已转为已知回归，最后通过 48 和 40。开发回归另计，旧 4/32，新 32/32。evidence/1.9.1 保留冻结的题目、评分器与各轮结果摘要，剔除本地路径、冗余方案字段。sourceSha256 指向原始运行记录，非摘要自身的摘要值。

The two frozen sets were authored independently by AI evaluators. No customer prompts or survey data. After tuning, both sets are regression tests. Do not extrapolate a success rate. Three browser engines ran the exported files offline with touch emulation, including invalid inputs, error recovery and real image encoding. No physical phones were tested. Tests of 512 sampled colors check 32,256 contrast pairs across 1,536 plans. They do not establish full accessibility.

---

# v1.9.0 · 正式版验收 / Local verification

[交互验收页与截图](evidence/index.html) · [指标原始值](evidence/performance.json) · [Design Intelligence](skills/prism-ui/assets/design.html?scene=stay)

本页记录 Windows 本地验收，与[云端测试](https://github.com/yezhilei/prism-ui-skill/actions/workflows/skill-checks.yml)分开统计。基线为 main 的 v1.8.1，提交 `d9acb718ed1e0dad55bdcfac9a7d57cc37e448b3`，本地源文件重算 Git 树为 `8b69e7dcde1eb66c8916fdeb9b109a3cb100ee31`。新旧目录隔离。下方较早版本的云端与真机信息不适用于本版。

Browser previews work from local files. Tests use Node 24.21.0, Python 3.14.7, project development dependencies, Edge and the Playwright Firefox and WebKit builds on Windows. Install development dependencies separately when reproducing. Tests rewrite evidence files, so run them on a copy. No live API or user account is used.

在仓库根目录操作。只浏览无需准备测试环境。浏览器构建位置可用 PLAYWRIGHT_BROWSERS_PATH 指定。历史对照、旧工程与耗时对比需要在同级 prism-ui-v1.8.1 目录检出 v1.8.1 标签。旧版完整目录不要用于升级。
 
~~~powershell
node ../prism-ui-v1.8.1/scripts/test-brief.cjs
node scripts/test-brief.cjs
node scripts/test-intent.cjs
node scripts/test-page-intent.cjs
node scripts/test-atlas.cjs
node scripts/review-catalog.cjs
node scripts/test-all-designs.cjs
node scripts/test-offline-kit.cjs
node scripts/test-roundtrip.cjs
node scripts/test-stay.cjs
node scripts/build-examples.cjs --check
node scripts/test-examples.cjs
node scripts/test-touch.cjs
node scripts/test-lifecycle.cjs
node scripts/test-cn.cjs
node scripts/test-studio.cjs
node scripts/preview.cjs test-premium
node scripts/preview.cjs check-demos
foreach ($engine in 'chromium','firefox','webkit') {
  $env:PRISM_ENGINE=$engine
  node scripts/test-design.cjs
  node scripts/test-project.cjs
  node scripts/test-composer.cjs
  node scripts/test-engines.cjs
}
python scripts/package.py
node scripts/check-downloads.cjs
node --test scripts/install.test.mjs
node scripts/bench-design.cjs
~~~

旧版附加回归可使用下面的命令，旧版存在 210 条违规，预期退出码为 1。独立验收题与评测器原样保存在 evidence/independent。要复跑，将该子目录复制为解压根目录下的 work/v19/independent，当前仓库对应 outputs/prism-ui-v1.9.0，与 outputs 并列的是 work。评测器校验固定题集并拒绝覆盖已有输出。调整过规则后的所有复跑都算已见样本。

~~~powershell
node scripts/test-intent.cjs ../prism-ui-v1.8.1/skills/prism-ui/assets/composer-rules.js
node ../../work/v19/independent/evaluate.cjs retest5
~~~

Use `node scripts/test-offline-kit.cjs` to verify the local entry after extraction. Browser versions are recorded in [versions.log](evidence/logs/versions.log). The examples are for local simulated transactions only.

The 400-input matrix is a regression suite of 200 bilingual pairs. All 60 old cases passed on both builds. The frozen set scored 19/44 on the baseline, 39/44 on the first candidate and 44/44 after tuning. Only 39/44 represents the initial unseen evaluation of the new rules. Separate checks rendered 600 standard pages in Chromium and tested 12 scenarios × 3 variants × 3 engines offline. See the linked JSON and logs for scope and exceptions. No independent human review, physical phone, screen reader or whole-site accessibility certification is claimed.

---

# v1.8.1 · 智能推荐与本地草稿

- `npm run test:brief` 验证 60 条中英文需求中的显式约束，包括连续否定、局部禁用、静态优先、时长单位、颜色与备选耗尽。用例为定向回归集，不能推算自然输入的准确率。
- `npm run test:composer` 在 Windows 的 Edge、Firefox、WebKit 运行，覆盖 320、390、768、1280 CSS 像素。额外以 390 宽的隔离来源检查刷新恢复、需求原文未写入、草稿外部改写、损坏与存储禁用。触摸为模拟输入。
- `npm test` 通过 21 项安装与升级检查。另检查 47 份示例源码、官网调节器、43–47 号组件、中文站与 4 份下载的校验值。
- 工作室演示由真实组件录制，叠加标题、指针与操作进度。1040 × 544，234 帧，13 秒。

# v1.8.0 · 工作室验收

- Windows 本机 Edge、Firefox、WebKit 检查 320、390、768、1280 CSS 像素宽度，覆盖五个工作室组件、推荐应用、关键帧拖动和键盘微调、撤销重做、JSON 恢复与错误输入、横滑与减少动态效果。
- Chromium 中运行原 47 组双语导出回归，另对 5 个组件的 HTML、React 和 Vue 导出实际挂载和点击。组件内部状态是本地示例。CSS 输出只包含入场动画。
- 复跑用 npm run test:composer。环境变量 PRISM_ENGINE 可设为 chromium、firefox、webkit。依赖安装见下方浏览器说明。云端结果见 [Actions](https://github.com/yezhilei/prism-ui-skill/actions/workflows/skill-checks.yml)。
- 触摸视口和鼠标拖动属于自动化模拟。未验证手机真机、实体 Safari、读屏器实听、第三方镜像和各 AI 产品登录后行为。

以下为历史测试记录。

# v1.7.1 · 浏览器与安装验收

Windows 本地测试，Playwright Core 1.66.1。以下浏览器均为无头模式。以本次的 [GitHub Actions](https://github.com/yezhilei/prism-ui-skill/actions/workflows/skill-checks.yml) 记录为准核对云端结果。

| 引擎 | 桌面 | 触摸 |
| --- | --- | --- |
| Edge / Chromium 159.0.4402.78 | 1280 × 900 | Pixel 7 参数 |
| Firefox 162.0.1 | 1280 × 900 | 390 × 844 触摸视口 |
| WebKit 27.2 | 1280 × 900 | iPhone 13 参数 |

- 各引擎分别运行 43–47 的桌面与触摸场景，共 30 项。离线打开页面，检查中英文往返、切换后的位置和数据、失败回滚、重置、数字、文章与曲线。触摸场景开启减少动态效果，额外切换 844 × 390、320 × 640、390 × 844 并检测横向溢出。
- 触摸模拟不等于真机。未验证 iOS Safari、Android 实机、读屏器实听及低端 GPU。Firefox 使用触摸视口，不模拟特定手机系统。其他 42 组继续使用 Chromium 的现有回归。
- 在安装项目开发依赖后，执行 `node node_modules/playwright-core/cli.js install firefox webkit`。设置环境变量 `PRISM_ENGINE` 为 `firefox` 或 `webkit` 后运行 `npm run test:engines`。默认 Chromium 使用 Edge，Chrome 可设 `PRISM_BROWSER=chrome`。
- `npm test` 新增从 1.7.0 迁移、用户修改保护及备份核验。执行 `python scripts/package.py` 后运行 `node scripts/check-downloads.cjs`，核验四个文件与中文下载页校验值。
- 真机复核建议：在 Safari、Android Chrome 上试长按跨列和页面滚动，切换语言后旋转屏幕，核对导航位置和卡片顺序，再用系统读屏器确认金额反馈。

---

以下是 1.7.0 历史验收记录。

# v1.7.0 · 本地验收与验证范围

[交互预览](review/index.html) · [官网面板实际截图](review/gallery.png) · [功能差距](MATRIX.md) · [组件接入](COMPONENTS.md) · [回退](CHANGELOG.md)

## 范围

Windows、Node 24.21.0、Edge 159.0.4402.78 无头模式、Playwright Core 1.66.1、React 19.3.1、Vue 3.5.48。使用工作区既有开发依赖。无新增运行时包。脚本可在仓库安装开发依赖后重跑。默认使用 Edge，已安装 Chrome 的环境可设置 PRISM_BROWSER=chrome。

v1.6.0 在 GitHub 的标签指向 c3e100a84359a1bb27ac76106f8a11e1d34add63。递归文件树 159 项与旧目录按文件比较一致，未覆盖旧目录。基线安装 17/17、目录一致性、双语与三种导出、中文原样样本、调参、触摸检查均通过。旧站 390/1280 双语检查访问了原线上版本。本报告记录新版发布前的本地检查。

|验收项|结果及边界|
|---|---|
|npm test|18/18。九个目标、路径冲突、重复安装、改动保护、1.1.0 到 1.6.0 各版升级备份。编写文档过程中曾因引用的指南未写完而失败，补齐双语资源后全量复跑通过。|
|npm run check:examples|47 条，生成目录与源码一致。|
|npm run test:examples|47 × 2 × 3 共 282 次本地构建或打开后挂载与基础操作通过，包含 React StrictMode 和 Vue 卸载。另测 14、17 的进度、防重入、拒绝、重试和卸载取消，21、25 的受控与异步失败，44 的外部值与 45 的受控跨列事件。|
|npm run test:gallery|390、1280 两种宽度下切换 47 组中英文，检查文本和横向溢出。另测输入、保存、进度和转场。修复了新场景嵌入时的语言标记残留。|
|npm run test:premium|43–47 在 320、390、768、1280 CSS px 双语下检查横向溢出与热区。覆盖减少动态、减少透明度、触摸移动、取消、鼠标跨列、键盘、异步拒绝、空列、单项、长标题、数字格式、非法输入、搜索、导出参数。设置 PRISM_SHOTS 为已有目录可留图。|
|npm run test:lifecycle|拖至滚动边缘后 Esc 撤销，卸载时中止未决保存，背景移出视口暂停及恢复，320/768/1280 下鼠标操作第二控制点。|
|npm run test:studio|390、1280、320 的原调参、意图搜索、导出、语言和升级命令通过。|
|npm run test:touch|37–42 的触摸路径、重复进入和倒计时完成通过。模拟触摸不代表实体手机表现。|
|npm run test:cn|两份历史木屋原样输出，四个宽度、键盘、计价、边界、可访问标记、无外部请求通过。没有重测模型能力。|
|python scripts/package.py|普通 ZIP、豆包 ZIP、中文 TXT、离线安装器与 SHA-256 清单。校验归档结构、链接、许可与安装器模式。另以 npx --offline 装入独立 TRAE 项目，通过 --check。DeepSeek 项目路径也通过检查。Skill 结构通过 quick_validate。|
|独立交付抽检|本地站和截图页四种宽度，43–47 预览尺寸、提示词所含参数、五个下载文件及中文提示词一致。含 HTML 结束标记的标题经过三格式导出，原生文件离线重新打开后文本一致。|

## 性能记录

- 47 在同一宿主切换语言重挂载 40 次，最终验收轮同步耗时约 110ms，保留一个场景。连续更新初速 120 次后，读取到两个预览动画。这个检查不等于堆泄漏分析。
- 44 同步提交 1000 个外部值，单次观察约 0.6ms 完成调用，约 2.6ms 后的下一动画帧读到最终 $999.00。只计本次浏览器的脚本与读数时间，不含物理屏幕显示延迟。
- 保留原站延迟加载目录。新示例依赖内联 SVG、CSS、原生动画与 Intl，不要求 WebGL。玻璃在高开销环境可切换实色，缺少必要能力时标明基础玻璃。没有设备帧率或速度提升承诺。

## 交付边界

- 当前 14、17、21、25、44、45 有可接入业务的接口和额外的 React/Vue 验证。服务端鉴权、幂等、并发写入与金额精度由宿主负责。43 仅模拟已知背景折射。45 是一或两列且未虚拟化。46 的示例正文、06 的封面和 26 的本地路由需要按业务替换。47 的两种运动只作对照。
- 逐组查看桌面浅色、手机深色、过程中和结束截图。43 看不透明回退，44 看无效数字，45 看保存失败，46 看暂停和静态正文，47 看越界参数恢复。46 无模拟服务器错误。未穷举所有状态与主题组合。
- 未验证 iOS Safari、Android 真机、Firefox、读屏器实听、低端 GPU、严格 CSP、各平台当前登录后的 AI 调用或生产网络。第三方镜像的可用性会随地区和缓存变化。

## 验收范围

- [x] 按 v1.6.0 标签保留源码快照，更新双语说明与许可记录。
- [x] 本地构建、代码运行、安装升级、离线包与截图检查。
- [ ] 在目标手机复查长按与页面滚动，Safari 复查蒙版与玻璃降级，用读屏器听取金额更新。
- [x] 已获维护者发布授权。发布记录见 [GitHub Release](https://github.com/yezhilei/prism-ui-skill/releases/tag/v1.7.0)。
