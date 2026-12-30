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
