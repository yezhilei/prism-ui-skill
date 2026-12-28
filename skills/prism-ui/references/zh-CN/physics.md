# 物理交互与页面转场

[演示](../../assets/motion.html) · [运动工具](../../assets/motion.js) · [接入示例](../../assets/playground.js)

用于可直接操控的界面、连续浏览和列表详情切换。先保证不播放动画时也能完成任务。优先使用宿主技术栈中的现成弹簧、手势和路由能力。需要原生实现时，将 motion.js 作为普通脚本加载一次，按下表编号查找 playground.js 对应段落。示例页需要这两个脚本在同目录。

## 选型与边界

| 编号 | 适合的任务 | 实现要点与局限 |
| --- | --- | --- |
| 21 弹簧开关 | 二态选择、吸附到固定位置 | 先更新真实选中状态，再让滑块跟进。松手以当前位置和速度预测目标，拖动取消时回原状态。保留单击、空格和可访问名称。不要把动画进度当布尔值 |
| 22 碰撞沙盘 | 少量可抛掷的球或创意展示 | 将速度投影到球心连线，碰撞时只处理相向速度。墙面反射后衰减，静止即停。示例只适合少量等质量圆盘，两两检测为 O(n²)，高速小物体可能穿透。不得用它模拟精密工程或承载关键操作 |
| 23 惯性选值 | 时间刻度、图片索引、离散预设 | 释放速度影响预估落点，限制范围后吸附最近整数。处理 Home、End、方向键与 PageUp/Down。精确金额或重要参数另给直接输入 |
| 24 越界回弹 | 拖动到边缘、表达内容已到底 | 位移越大，增加的可见位移越小。只移动预览层，松手返回原位。触屏纵向滚动留给浏览器，不接管系统返回手势 |
| 25 磁吸按钮 | 作品集中的单一主行动或收藏 | 仅移动内部图形，保持点击区域与焦点环不动。指针离开或窗口失焦时复位。密集控件、删除和支付按钮保持静止 |
| 26 共享元素 shared | 卡片、封面展开详情，返回找回位置 | 以稳定业务 ID 匹配前后视觉对象。分别读取旧、新矩形，反向平移缩放，再过渡回实际布局。避免缩放正文和输入控件。跨比例时优先固定媒体比例或裁切 |
| 27 双向推入 slide | 有明确前后层级的列表详情或分步流程 | 前进和返回方向相反，按语言书写方向调整，保留浏览器前进后退。不要让跳转等待动画结束 |
| 28 圆形揭幕 iris | 从某张封面打开沉浸内容 | 以选中元素中心为起点，半径覆盖最远角。检查圆角与边缘裁切。大面积 clip-path 可能出现重绘，低性能设备降为直接切换 |

## 可直接运行的弹簧例子

把下列 HTML 与 motion.js 放在同一目录，双击 HTML。快速切换开关可中断上一段回弹。

```html
<!doctype html>
<html lang="zh-CN"><meta charset="utf-8">
<button id="toggle" type="button" aria-pressed="false">展开预览</button>
<div id="preview" style="width:72px;height:72px;background:#2166ca;border-radius:16px;margin:24px"> </div>
<script src="./motion.js"></script>
<script>
  const btn = document.querySelector('#toggle');
  const preview = document.querySelector('#preview');
  const axis = PrismMotion.spring(x => {
    preview.style.transform = 'translateX(' + x + 'px)';
  }, { stiffness: 230, damping: 20 });
  btn.onclick = () => {
    const on = btn.getAttribute('aria-pressed') === 'false';
    btn.setAttribute('aria-pressed', on);
    axis.to(on ? 120 : 0);
  };
  window.addEventListener('pagehide', e => { if (!e.persisted) axis.destroy(); });
</script></html>
```

- spring(render, options) 返回 value、to(target, speed)、jump(value) 和 destroy()。单位质量下加速度等于刚度乘剩余位移再减阻尼乘速度。增大刚度可加快响应，增大阻尼可减轻过冲。示例参数针对 UI，按内容和位移调试。直接跟手用 jump，松手用 to。destroy 停止并移除监听。
- loop(step, paint, finish) 使用秒作为时间单位。step(dt) 返回是否继续，结束后执行 finish 和 paint。调用 start、stop、settle、destroy 管理生命周期。限制每帧时间并切分子步长，降低卡顿后的数值跳跃。不要依赖固定刷新率。
- drag(element, {start, move, end}) 返回清理函数。start(event) 返回 false 可拒绝本次拖动。move(state,event) 提供 dx、dy、vx、vy，分别为累计位移与速度。end(state,cancelled) 区分正常释放与取消。清理时会取消未完成拖动。依据目标轴设置 touch-action 并保留点击与键盘路径。
- rubber(distance,limit) 适用于正负位移，limit 必须大于 0。collide(a,b,restitution) 会更新两个带 x、y、r、vx、vy 的物体。示例使用小于 1 的恢复系数。

## 路由接入

navigatorFor(stage) 返回 change、stop、destroy。stage 是持久的内容容器，外层负责裁切。调用 change({mode,from,back,commit,backdrop}) 时，from 是离场的共享元素，back 表示方向。commit 必须同步完成 DOM 更新，返回 {to,focus,content}，分别对应新视觉对象、键盘焦点目标和可选正文。标题用 tabindex="-1" 接收焦点。可选 backdrop() 返回准备好的静态背景节点，工具自动设为 inert、隐藏于辅助技术，并在结束时移除。不要直接克隆含表单、播放器、自定义元素或敏感数据的业务页面。演示只复制静态画廊，并重命名 SVG 渐变。

这里展示同一 HTML 文档中的视图切换，使用可直接打开的 #work-1 至 #work-3。列表进入详情增加一条浏览历史，详情之间切换替换当前条目，直接打开详情时提供回到画廊的路径。接入 React、Vue 或异步路由时，先等待数据和提交时机，或改用框架的布局与转场钩子。保留已有路由、选中 ID 和滚动锚点。真正跨文档跳转不能直接沿用这套同步 commit。

## 验收

- 反向连点、拖到一半松手、移出、切换后台、窗口缩放。组件卸载时调用清理函数，静止时不持续重绘。
- 鼠标、键盘与触控替代操作能达成同样状态。开启减少动态效果后跳到终态，不依赖惯性才能完成操作。
- 直接打开详情地址、刷新、下一件、返回、浏览器前进后退、过渡未完成时再次操作。返回后焦点落回原卡片。新状态优先于过期动画，旧视图不得接收点击和焦点。
