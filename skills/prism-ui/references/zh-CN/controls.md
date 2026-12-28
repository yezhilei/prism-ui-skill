# 按钮与手势的选择与接入

[打开演示](../../assets/studio.html) · [查看组件实现](../../assets/interactions.js) · [基础交互 01–12](motion.md)

先确定用户想改变的状态，再决定动效。默认选一个主反馈，保留稳定的命中区。后台批量操作优先清楚的进度与恢复，展示型页面才考虑磁吸、粒子和空间层次。

| 需要解决的问题 | 示例与 kind | 关键状态、取舍与测试 |
| --- | --- | --- |
| 在有限空间比较几张作品 | 13 层叠画册 deck | 横拖越过阈值切换，取消时还原。保留纵向滚动、上一张和下一张。图多时改为缩略图索引 |
| 开始耗时操作后想取消、取回结果 | 14 按钮内进度 progress | 生成 → 取消或编码 → 可下载。示例按绘制行数计量，完成编码才展示链接。网络任务换成真实回调与中断机制，没有总量时用不定进度 |
| 让用户感到轻快的收藏反馈 | 15 液态收藏 magnet | 指针靠近产生黏连，按下改变 aria-pressed。触屏直接点。仅用于可逆的低风险动作。低性能设备移除滤镜，密集列表避免每行都开 |
| 偶尔需要一个小输入框 | 16 变形输入框 morph | 按钮原地展开、聚焦、校验、提交或 Esc 返回。中文输入法组合期间不截获 Esc。示例限 4 个标签和 14 个 UTF-16 码元，业务中重新确定限制 |
| 保存草稿后需要明确知道结果 | 17 保存与重试 save | 阻止重复提交，区分处理中、成功、失败和重试。演示用定时器模拟。生产改为等待真实响应，失败保留输入，忽略已失效的回调 |
| 把相近的次要命令收进一处 | 18 浮动工具菜单 actions | 展开后首项聚焦，方向键切换，Esc 返回。点击外部收起且不抢焦点。保留操作文字。高频主任务不要藏在菜单里 |
| 连续调节并预览参数 | 19 弹性调光 scrub | 原生 range 保留键盘步进与边界，指针附近刻度抬起。input 实时预览，昂贵计算合并到每帧一次，远程写入放在 change |
| 降低误触概率 | 20 长按解锁 hold | 提前松手、移出、失焦或切到后台均停止。短按提供二次确认，键盘同样可用。只作可逆预览，不能当作安全认证、支付或永久删除的授权 |

## 用在另一个网页

将 assets/interactions.js 复制到目标网页可访问的目录。以下例子适合原生 HTML，普通脚本加载一次即可。宿主至少留约 280 CSS px。bare 省略示例标题和说明，组件仍保留自身的操作界面。深色调光组件请放在深色背景。需要更细粒度的控制时，只移植对应的状态逻辑与局部样式。

```html
<prism-demo kind="magnet" bare></prism-demo>
<output id="result">还未收藏</output>
<script src="./interactions.js"></script>
<script>
  const control = document.querySelector('prism-demo');
  control.addEventListener('prism-change', event => {
    const { value } = event.detail;
    document.getElementById('result').textContent = value ? '已收藏' : '还未收藏';
  });
</script>
```

所有事件都含 kind，可冒泡。deck 提供 index 和 label，progress 提供 state（running / cancelled / ready）与就绪后的 bytes，magnet 提供布尔值 value，morph 提供 tags，save 提供 state（busy / error / saved），actions 提供 labels，scrub 提供 0–100 的 value，hold 提供 unlocked。修改 kind 会清理并重建组件，状态随之重置。宿主可设 --prism-bg、--prism-ink 和 --prism-focus，检查新配色的对比度。颜色选择与动画参数属于示例。

示例依赖现代浏览器的自定义元素、Shadow DOM 和 CSS，未打包框架。严格 CSP 禁止内联样式时将样式提取为获准加载的样式表。React 或 Vue 项目已有组件库时，优先映射到原组件并清理卸载事件。不要将演示中的“已保存”当成服务器确认，也不要把所有示例导入每个页面。

## 真实验收

- 快速点两次保存、模拟失败并重试。测试生成中取消后立刻再生成，旧结果不能覆盖新结果。
- 触屏点击、滑动中取消、鼠标移出、Tab、方向键、Enter、Esc、减少动态效果。确认关闭菜单后焦点去向，静态状态仍有文字提示。
- 用两份组件检查相互独立。切换页面后取消动画帧、移除文档监听、释放 Blob URL。检查键盘操作的焦点环未裁切。
- 实际部署使用 API 时补测慢网、离线、取消后服务端仍完成以及重试幂等。单机演示不覆盖这些情况。

## X 参考与原创扩展

以下记录可见的设计思路，链接指向原作者演示。这里的代码、图形、配色与任务流程均独立实现。

- [@withAnimationUI 的进度按钮](https://x.com/withAnimationUI/status/2107359197511692380) 与 [@nitishkmrk 的多状态按钮](https://x.com/nitishkmrk/status/2064987874685243670) 启发了 14 的就地进度、取消及阶段反馈。
- [@mihirtwt 的黏连按钮](https://x.com/mihirtwt/status/1992945773366104520) 启发了 15 的液滴效果。示例将动作换成可撤销的收藏。
- [@nitishkmrk 的形态切换](https://x.com/nitishkmrk/status/2012775964887986629) 在按钮旁展开输入区域。16 将它用在标签编辑。
- [@dev_ya 的保存反馈](https://x.com/dev_ya/status/1991193618787254462) 展示角标随操作变化。17 增加失败与重试。
- [@nickpyl 的多操作按钮](https://x.com/nickpyl/status/1975480622773875178) 展示加号展开多项命令。18 用三个可切换操作控制图形。
- 13、19、20 为本次另外设计的手势示例，未归因于以上帖子。
