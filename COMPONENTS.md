# Integrate a tuned example / 接入定制组件

[Open 25 · Magnetic favorite](https://yezhilei.github.io/prism-ui-skill/#demo-25) and choose a format under Live controls. Preview and download the file, or copy it into your project. Changes are kept separately for each example during this page session. Reset restores its defaults. The original demo link opens the unmodified example.

在官网打开示例，拖动参数后选择格式并复制。调参值会写入导出的 defaults 和提示词，本次页面内按示例保存。刷新后恢复默认。离线示例保留默认代码导出。搜索使用本地中英文名称、说明、关键词和分类排序，无需 API。搜索“登录按钮”推荐 17 号保存与重试，可用作表单反馈，认证由应用负责。

| API | Scope / 范围 |
| --- | --- |
| theme | All 42 exports accept a theme object. 主题对象可覆盖导出的默认值。 |
| busy, disabled | Block new input via inert. 阻止新的交互，已运行的演示计时器仍可继续。 |
| onAction / @action | Local click, change and input events with demo, type, control, value and pressed fields. Action can contain input text. Avoid sending it to analytics. 原始事件不代表业务成功。 |
| compact, label | 21 and 25 support control-only display and an accessible name. 仅展示开关或收藏控件。 |
| checked, onCheckedChange / v-model:checked | Boolean state for 21 and 25. Omit checked to let the component manage state. 受控模式由父组件确认更新。 |
| commit(next, signal) | Optional async write for 21 and 25. Resolve to accept, reject to keep prior state. Extra input is blocked while saving. Pass signal to fetch so unmount cancels work. |
| onError / @error | Handle rejected writes in a visible status region. 提交失败时保留原状态并允许重试。 |

Theme keys are accent (#rrggbb), hue (−180 to 180 degrees), saturation (0 to 160 percent), radius (0 to 52 px) and duration (0 to 650 ms of tap feedback). Damping (6–42) and stiffness (80–480) apply to 21, 24 and 25. Strength (0–180 percent) applies to 25. Use lowercase property names. Hue and saturation affect the whole scene. Accent and radius target supported controls. Check contrast after choosing colors. Reduced motion suppresses the tap effect.

以下示例从宿主应用接收 saveFavorite，参数是布尔值和 AbortSignal。请求失败时要抛出异常。请将初始值绑定到实际数据。业务接口、鉴权和服务端校验由宿主负责。

## React JSX

~~~jsx
import { useState } from 'react'
import Prism25 from './Prism25.jsx'

export default function Favorite({ initial, saveFavorite }) {
  const [liked, setLiked] = useState(initial)
  const [error, setError] = useState('')
  return <>
    <Prism25 compact label="Favorite" checked={liked}
      theme={{ strength: 120, radius: 18 }}
      commit={async (next, signal) => {
        setError('')
        await saveFavorite(next, signal)
      }}
      onCheckedChange={setLiked}
      onError={() => setError('Could not save. Try again.')} />
    <span role="status">{error}</span>
  </>
}
~~~

## Vue 3

~~~vue
<script setup>
import { ref } from 'vue'
import Prism25 from './Prism25.vue'
const props = defineProps({ initial: Boolean, saveFavorite: { type: Function, required: true } })
const liked = ref(props.initial)
const error = ref('')
async function commit(next, signal) {
  error.value = ''
  await props.saveFavorite(next, signal)
}
</script>
<template>
  <Prism25 compact label="Favorite" v-model:checked="liked"
    :theme="{ strength: 120, radius: 18 }" :commit="commit"
    @error="error = 'Could not save. Try again.'" />
  <span role="status">{{ error }}</span>
</template>
~~~

## Boundaries / 使用边界

The framework files own a local Shadow DOM implementation. They mount on the client, so server rendering produces a host element. Strict CSP may require moving styles and scripts. For native HTML, save the whole file and open it locally. Keep the included MIT notice. Test contrast, keyboard operation, network failures, cancellation and real touch devices in the host app.

框架组件在客户端挂载，外部 CSS 选择器无法穿透 Shadow DOM。除 21 和 25 的状态写入接口外，其余示例提供交互基础和原始事件，真实媒体、路由、认证等仍需按项目接入。
