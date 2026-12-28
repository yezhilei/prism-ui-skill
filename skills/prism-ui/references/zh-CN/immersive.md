# 沉浸式滚动与三维交互

[打开组合示例](../../assets/immersive.html) · [通用滚动与视角控制](../../assets/immersive.js) · [镜头几何和着色器](../../assets/optic.js) · [页面接线](../../assets/showcase.js)

适用于需要表现空间关系、结构拆解、表面质感或分阶段变化的产品页和作品集。普通说明、内容列表和高频表单优先保留自然文档流。先明确用户能从滚动和转动中看到什么，再选最少的机制。现有项目优先沿用原渲染器、框架和路由。交付网页时只移植需要的部分。

## 从任务选机制

| 编号 | 机制 | 做法与限制 |
| --- | --- | --- |
| 29 | 固定舞台分章 | 在长容器内用 sticky 保持展示区。普通滚动、章节按钮、下一章三条路径都可到达终点。结束后继续进入页脚。不要取消滚轮事件或无限循环 |
| 30 | 分层视差 | 给背景字与辅助线不同位移，正文和操作栏保持稳定。装饰层使用 pointer-events:none，移除无意义的辅助技术内容。减少动态效果时停用视差 |
| 31 | 滚动视角轨道 | 为每章保存水平角、俯仰角和倍率，按插值权重混合。这里将镜头模型相对相机旋转，视点固定。多个相机使用四元数或短弧插值避免跳转 |
| 32 | 可逆爆炸图 | 记录零件原始位置、拆解轴与偏移量。每帧计算原位加偏移乘进度，不累加上帧结果。反向滚动精确复原，复杂机构检查零件相交与边界裁切 |
| 33 | 轨道旋转 | 鼠标支持横向与俯仰拖动。触屏横拖旋转，保留纵向滚动和浏览器缩放。提供方向按钮、方向键与 Home 复位，取消指针时解除捕获 |
| 34 | 局部缩放 | 原生 range 调整投影倍率，显示实际百分比并提供复位。保留滚轮给页面，放大看细节时允许边缘裁切。测试最小倍率与最大倍率 |
| 35 | 材质换色 | 更新指定零件的材质参数，玻璃、刻字与金属附件保持独立。用可访问名称、选中环与 aria-pressed 表示选择，避免只靠颜色。无新模型下载 |
| 36 | 可控光照 | 主光方向与模型旋转独立。用镜面、边缘反射和细纹显示材质变化。这里是程序化近似着色，不能据此推断实物色差、光路或镜片参数 |

## 一个最小滚动例子

将以下内容存为 HTML，与 immersive.js 放在同一目录。滚动时蓝色方块向右移动，向上滚动复原。启用减少动态效果时可直接点击阶段按钮。这个示例不依赖 WebGL。

```html
<!doctype html>
<html lang="zh-CN"><meta charset="utf-8">
<style>
  body { margin:0 }
  #story { height:300svh }
  #pin { position:sticky; top:0; height:100svh; display:grid; align-content:center; gap:24px }
  #sample { height:72px; width:72px; border-radius:20px; background:#1750dc }
  button { min-height:44px }
  @media (prefers-reduced-motion:reduce) {
    #story { height:auto }
    #pin { position:relative }
  }
</style>
<section id="story"><div id="pin">
  <div id="sample"></div><div><button>起点</button><button>中间</button><button>终点</button></div>
</div></section>
<script src="./immersive.js"></script>
<script>
  const root = document.querySelector('#story');
  const stage = document.querySelector('#pin');
  const sample = document.querySelector('#sample');
  const buttons = [...stage.querySelectorAll('button')];
  const track = PrismImmersive.story(root, stage, {
    count: 3,
    render({ progress, index }) {
      const distance = Math.max(0, stage.clientWidth - sample.offsetWidth);
      sample.style.transform = 'translateX(' + (distance * progress) + 'px)';
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === index));
    }
  });
  buttons.forEach((b, i) => b.onclick = () => track.go(i));
  window.addEventListener('pagehide', e => { if (!e.persisted) track.destroy() });
</script></html>
```

## 接到业务页面

1. 先排一版没有动画也能读完的内容，再加长容器。检查父级 overflow、sticky 高度和页面固定导航。这里的 story 以整个窗口为滚动容器、顶部为 0，嵌套滚动区域应按实际 scrollTop、可见高度和偏移重算。若上方有异步插入的内容，布局稳定后调用 update()。
2. story(root, sticky, {count, render}) 在初始化时立即渲染，count 至少为 2。progress 是 0 到 1 的全局进度，index 为最近章节，from 和 to 是相邻章节索引，mix 是两章间缓入缓出权重，reduced 是系统动态偏好。实例提供 go(从零开始的章节索引)、update()、position 和 destroy()。对路由切换或组件卸载调用 destroy()。
3. orbit(element, draw) 以弧度回传 yaw、pitch。手动偏移与滚动基准相加，保持操作连续。设置交互区 touch-action:pan-y pinch-zoom 与 tabindex="0"。实例提供 turn(dx,dy)、reset()、destroy()。不用它同时驱动已经有手势处理的控制器。
4. 示例中 PrismOptic.build(gl) 接受独占的 WebGL 上下文。返回 draw({yaw,pitch,explode,zoom,color,angle}) 与 dispose()。角度用弧度，explode 在 0 到 1 之间，zoom 为倍率，color 为三个 0 到 1 的浮点值。依赖现代浏览器的 Canvas 2D 生成标记图集。它只绘制示意镜头。换产品时替换几何与材质，不要把此模型称为客户实物。
5. 资产需有权使用。真实模型接入时明确尺寸、原点、法线与部件 ID，区分透明和不透明绘制顺序。按目标设备压缩纹理与网格，避免每帧重建资源。示例限制像素比和画布长边，通过 requestAnimationFrame 合并更新，离屏暂停，销毁纹理、缓冲与着色器。关注 GPU 内存和低端设备帧时。
6. 设备不支持 WebGL、着色器失败或上下文丢失时切换到带文字的结构图，保留可用控件并禁用不适用的旋转和调光。上下文恢复后重建 GPU 资源。减少动态效果和短横屏下移除长滚动区，按钮直接显示章节终态，保留用户主动操作。

## 验收

- 从开头滚到末尾再滚回，检查章节、视角与零件位置。切换章节、拖动后接着滚、快速改变大小、到达页脚，均不得卡住。
- 在窄屏、短横屏、普通桌面、键盘和触控下检查。不同系统字体或文本放大若使操作被裁切，应改为普通文档流加章节按钮。
- 切换材质和光向后复位。实测无 WebGL、上下文丢失与恢复、减少动态效果。检查降级图可见、无残留捕获、无持续空转。
- 报告区分浏览器模拟、软件渲染与真机表现，未测硬件不保证帧率。
