# 触感实验 37–42

将[示例页](../../assets/tactile.html)、[交互脚本](../../assets/tactile.js)和[语言脚本](../../assets/language.js)保存在同一目录。网址加上 `?demo=38&lang=zh` 可直达刮卡。每次只加载一种场景。移植到单页应用时，卸载组件要取消动画帧、计时器和页面监听。重要文字保留在 HTML 中。

| 编号与交互 | 推荐场景 | 实现和边界 |
| --- | --- | --- |
| 37 水波海报 | 活动页短标题 | `ripple()` 在低分辨率高度图上施加扰动，根据相邻高度差偏移底图采样位置。停稳后停止绘制。保留滴水按钮，减少动态效果时显示静态圆环。正文避免扭曲。 |
| 38 刮开显影 | 明信片、插画揭晓 | `scratch()` 单独擦除银箔画布，每帧最多按实际透明像素统计一次。重复擦同一区域不会重复累计。示例达到约 48% 自动揭晓，另提供一键揭晓和重置。不要用前端遮罩保护秘密或决定真实奖品。 |
| 39 黑胶唱盘 | 媒体进度调节 | `vinyl()` 取相邻指针角度的最短弧差，跳过中心小区域。取消时恢复原进度，键盘操作原生滑块。示例是 60 秒无声模拟。正式播放器应读媒体元素的时间并处理缓冲与定位失败。 |
| 40 精密放大镜 | 产品纹理、印刷细节 | `loupe()` 从高分辨率底稿取样，分别约束镜片和取样边界，支持方向键、切换倍率和居中。为重要信息提供文字说明。 |
| 41 机械翻牌 | 短时计时 | `timer()` 按截止时间重算剩余时长，只翻变化的数字。支持暂停、继续、重置和重播。减少动态效果时直接更新数字。真实活动截止时间应以服务端为准。 |
| 42 立体翻书 | 有限页数的作品集 | `book()` 先铺好下一页，再转动双面纸片。短拖和取消都回到当前页，翻页只提交一次。保留垂直滚动和按钮操作。正式文章应保留语义化正文。 |

验收时测试拖到一半中断、连续点击、两种语言、320 像素窄屏和键盘操作。在减少动态效果模式下，继续检查结果是否清晰可见。

## 灵感来源

以下参考来自 YouTube 公开预览图和教程说明。图形与交互由本项目独立实现，未打包原视频、音频或第三方代码。

- 37 · [Codegrid · Water-like ripples](https://www.youtube.com/watch?v=DncmUVn1Yfg)
- 38 · [Coding Artist · Scratch card](https://www.youtube.com/watch?v=XYKyywTf-q8)
- 39 · [Stunning Hub · Virtual record player](https://www.youtube.com/watch?v=GDVkINAipns)
- 40 · [Coding Snow · Image magnifier](https://www.youtube.com/watch?v=Kfh3fN9UobE)
- 41 · [Code With Bubb · Flip clock](https://www.youtube.com/watch?v=x00P_1meF6c)
- 42 · [Frontend Focus Official · Book flip](https://www.youtube.com/watch?v=JUdioT97ec0)
