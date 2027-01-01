## v1.9.2 · 业务语义与任务约束 / Business constraints

[智能设计 / Try it](https://yezhilei.github.io/prism-ui-skill/skills/prism-ui/assets/design.html) · [验收报告 / Evidence](https://yezhilei.github.io/prism-ui-skill/evidence/1.9.2/)

- Separate appointment exclusions and selected times. 选中时间、可约范围、满号状态分别处理。
- Check image input and output sizes independently. Preserve PNG alpha and reject unsupported combinations. 图片导出默认 JPEG，透明要求可用 PNG 或支持 WebP 编码的浏览器。输出目标 1–8192 KB。
- Apply guests and nights to the cabin example. 住宿支持 1–12 位成人、1–30 晚，按整栋每晚计价。
- Distinguish staff rosters from patient appointments. 三晚夜班示例支持缺岗、资质与连续夜班的检查和修复。仅供原型演示。

## v1.9.1 · Precision / 精确推荐

[复查独立测试 / Evidence](https://yezhilei.github.io/prism-ui-skill/evidence/1.9.1/) · [Release](https://github.com/yezhilei/prism-ui-skill/releases/tag/v1.9.1)

- 区分参考背景、当前任务、改口与禁用项。新增周六洁牙时段、图片压缩与精确品牌色示例。在智能设计的示例下拉框里选择前三项即可体验。
- Preserve opaque sRGB HEX, RGB and HSL through page export, JSON and Motion Studio handoff. Check derived text and focus colors. Transparent fills and wide-gamut colors need manual design.
- Select a Saturday cleaning slot, compare a local JPEG against the input, or pick a seat with #C2410C. Booking is simulated. No photo upload or server is involved.

# v1.9.0 · Design Intelligence

- Compare three runnable directions and export HTML, tokens, JSON and a managed design record. [中文体验](https://yezhilei.github.io/prism-ui-skill/skills/prism-ui/assets/design.html)
- Respect corrections, role-specific colors and motion bounds. Filter exclusions, explain matches, lock choices and recover drafts. 保留原 47 个示例、5 个工作室组件及原工程格式。
- [Validation](https://yezhilei.github.io/prism-ui-skill/evidence/) · [Contrast pairs](evidence/contrast.json) · [Download checksums](downloads/checksums-1.9.0.txt)
- [Release](https://github.com/yezhilei/prism-ui-skill/releases/tag/v1.9.0) · [Design Intelligence](https://yezhilei.github.io/prism-ui-skill/skills/prism-ui/assets/design.html?lang=en) · [安装与升级](COMPATIBILITY.md)

# v1.8.1 · Motion Studio / 推荐与工程恢复

[Release](https://github.com/yezhilei/prism-ui-skill/releases/tag/v1.8.1) · [Studio](https://yezhilei.github.io/prism-ui-skill/skills/prism-ui/assets/composer.html?lang=en) · [中文工作室](https://yezhilei.github.io/prism-ui-skill/skills/prism-ui/assets/composer.html?lang=zh)

- Respect excluded colors, gestures and motion before applying preferences. Add six project profiles, Ink and Navy, and 60 focused bilingual checks. 优先处理排除条件与静态要求，新增六类场景、黑白和深蓝。
- Save the last edited project locally. Validate restored data and warn about storage conflicts. 保存工程参数，跳过损坏数据，检测其他标签页的更改。
- Add a 13-second Motion Studio demo, bilingual quick start and the v1.8.0 upgrade path. 更新演示与安装说明，支持从 v1.8.0 备份升级。

Keep a JSON export before changing browsers. To roll back, move the new skill aside and restore the backup reported by the versioned installer. 回退前导出工程，再将安装器提示的备份恢复到原目录。

# v1.8.0 · Motion Studio / 动效工作室

[Release](https://github.com/yezhilei/prism-ui-skill/releases/tag/v1.8.0) · [Studio](https://yezhilei.github.io/prism-ui-skill/skills/prism-ui/assets/composer.html) · [Guide](skills/prism-ui/references/composer.md) · [中文指南](skills/prism-ui/references/zh-CN/composer.md)

- Bilingual local matching for ten project types and six design systems. 本地推荐支持任务、交互、色彩和动态偏好。
- Visual timeline, scrubbing, editable poses, easing curves, looping, undo and JSON round trips. 可拖动关键帧、调整五种属性并保存工程。
- Orbit pass, magnetic dock, liquid save, shared gallery and swipe stack. Five studio components with HTML, React, Vue and CSS output. 原 47 组示例和链接保留。
- Upgrades from 1.7.1 preserve a backup. Move the upgraded directory aside and restore the backup to roll back. 升级前可用 --upgrade --dry-run 查看差异。

# v1.7.1 · Stability / 稳定性更新

[Release](https://github.com/yezhilei/prism-ui-skill/releases/tag/v1.7.1) · [Test scope / 测试范围](QA.md)

- **43** Switching languages preserves the selected tab and relative position of the floating navigation. 切换语言时保留选中项与导航相对位置。
- **45** The built-in board preserves committed order and lanes while translating titles. External saves still abort on unmount. 内置看板保留已提交的排序和分列，外部保存仍在卸载时中止。
- **46** The open article and pause state survive translation. 切换语言后保留正文展开和暂停状态。
- Run offline Chromium, Firefox and WebKit checks on desktop and touch layouts. 新增窄屏、横竖屏、触摸和减少动态效果的自动化回归。
- Check four downloads and refresh the three displayed SHA-256 values during packaging. 中文安装页的校验值改为自动生成，并纳入 CI。

To upgrade, append `--upgrade --dry-run` to your install command, review the paths and rerun with `--upgrade`. The installer preserves a backup and stops on local edits. To roll back, move the new skill aside and restore the backup to the original path. 升级前先预览，回退时移开新目录，将安装器打印的备份恢复到原路径。

# v1.7.0 · Premium Motion

[GitHub Release](https://github.com/yezhilei/prism-ui-skill/releases/tag/v1.7.0) · [在线试用](https://yezhilei.github.io/prism-ui-skill/review/)

累计 47 组，新增 5 组。基线为 v1.6.0 的 c3e100a84359a1bb27ac76106f8a11e1d34add63。

| ID | What changed / 本地试用 |
|---|---|
|43|Liquid glass navigation · 拖动左侧手柄跨越山脊，改成条纹、对照基础玻璃和实色。|
|44|Number flow metrics · 输入 999.99，换成 1000，检查符号、千分位和滚动方向。|
|45|Reorder board · 选“模拟下次失败”，长按跨列或按方向键，检查回滚后再提交。|
|46|Kinetic type · 修改标题并逐行重播，在过渡中打开正文，暂停背景。|
|47|Motion & easing studio · 拖动 1、2 两点或输入坐标，对比弹簧与时间曲线，分别复制。|

Run `node scripts/preview.cjs` and open http://127.0.0.1:8178/#demo-43. Change the final number for a deep link. Open skills/prism-ui/assets/premium.html directly for offline use. Select a format after tuning. See [integration](COMPONENTS.md), [motion contracts](MOTION.md), [coverage](MATRIX.md) and [QA](QA.md).

06 keeps the in-flight rectangle on retarget and accepts arrows. 14 and 17 accept cancellable commits with progress. 21 and 25 report failure and restore keyboard focus. 26–28 stop previous navigation before measuring. The gallery preserves prior IDs and adds search, language selection, editable parameters and self-contained exports for 43–47.

## Rollback / 回退

历史源码保留在 GitHub 标签中，旧版安装包供升级测试使用。回退预览时使用 v1.6.0 标签的源码。项目升级先用 --upgrade --dry-run 预览，已有本地改动会停止升级。需要还原时把当前目录改名保留，再把安装器输出的 Backup 备份目录中的技能文件恢复到原 prism-ui 路径，使用旧版安装器 --check 核验。严禁同时启用两份同名技能。
