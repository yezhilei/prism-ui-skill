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
