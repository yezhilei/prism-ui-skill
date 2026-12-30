# Motion Studio · v1.8.1

The five [studio components](skills/prism-ui/references/composer.md) use a separate export surface. Open [Motion Studio](skills/prism-ui/assets/composer.html) and choose Export. Original gallery adapters are documented below. [中文接入](skills/prism-ui/references/zh-CN/composer.md)

# Integrate a tuned example / 接入定制组件

[Open 25 · Magnetic favorite](https://yezhilei.github.io/prism-ui-skill/#demo-25) and choose a format under Live controls. Preview and download the file, or copy it into your project. Changes are kept separately for each example during this page session. Reset restores its defaults. The original demo link opens the unmodified example.

在官网打开示例，拖动参数后选择格式并复制。调参值会写入导出的 defaults 和提示词，本次页面内按示例保存。刷新后恢复默认。离线示例保留默认代码导出。搜索使用本地中英文名称、说明、关键词和分类排序，无需 API。搜索“登录按钮”推荐 17 号保存与重试，可用作表单反馈，认证由应用负责。

| API | Scope / 范围 |
| --- | --- |
| theme | The original 42 exports accept a theme object. 主题对象可覆盖导出的默认值。 |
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

## 1.7 · Real data and asynchronous actions / 真实数据与异步操作

43–47 use `settings` in place of legacy theme sliders. Copy settings from the panel. Pass `compact` to hide the editor. Vanilla HTML exposes `document.getElementById('prism-44').setProps({value:1200,label:'Revenue',compact:true})` after module startup. Replace the full props object on each update. See [scene contracts](MOTION.md).

14 and 17 become business actions when given a stable `commit(value, signal, report)`. Omit it for local demos. Handle rejection in `onError` or `@error`. Use the supplied AbortSignal for network requests, and report measured progress from 0 to 100. Completion requires a resolved promise. Cancel on unmount. Do not switch between demo and business modes mid-request.

React · 将下载的 JSX 放在同一目录，传入应用已有的上传及持久化函数。45 的受控列表由父组件保存。示例数据需要唯一字符串 id、字符串 title 和数字 lane。

```jsx
import { useState } from 'react'
import Upload from './Prism14.jsx'
import Metric from './Prism44.jsx'
import Board from './Prism45.jsx'

export function Release({ files, upload, revenue, initialRows, saveRows, showError }) {
  const [rows, setRows] = useState(initialRows)
  return <>
    <Upload compact label="Upload" value={files} commit={upload} onError={showError} />
    <Metric compact label="Revenue" value={revenue} settings={{unit:'USD', precision:2}} />
    <Board compact value={rows} onValueChange={setRows} commit={saveRows} onError={showError} />
  </>
}
```

Vue 3 · 17 接入草稿保存，45 的 v-model:value 接收成功后的新顺序。commit 拒绝时保留原值。

```vue
<script setup>
import { ref } from 'vue'
import Save from './Prism17.vue'
import Board from './Prism45.vue'
const props = defineProps({
  draft: Object, initialRows: Array, saveDraft: Function, saveRows: Function
})
const rows = ref(props.initialRows)
const error = ref('')
function explain(e) { error.value = e.message }
</script>
<template>
  <Save compact label="保存" :value="draft" :commit="saveDraft" @error="explain" />
  <Board compact v-model:value="rows" :commit="saveRows" @error="explain" />
  <p role="status">{{ error }}</p>
</template>
```

For a fetch adapter, throw on non-OK responses and validate the response before resolving. A cancellation cannot undo an already accepted server write. 06 and 26 are local interaction examples. Connect selection, route history and persistence in the application.

Shadow DOM isolates internal selectors. React mounts on the client in an effect, Vue in onMounted. Server output is an empty host. Reserve space or supply an accessible static alternative when SSR matters. The demos use inline style, HTML templates and the Web Animations API. Strict CSP or Trusted Types deployments must adapt them to approved templates and styles. Do not weaken site policy to run a demo.
