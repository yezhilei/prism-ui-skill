# Drift · Three independent builds / 同题实测

[Try the live builds / 在线操作](https://yezhilei.github.io/prism-ui-skill/#models) · [Measurements / 原始测量](results.json) · [Test script / 测试脚本](verify.cjs)

Each model ran once in a separate Codex agent at medium reasoning effort with the same [Prism UI 1.1 skill](https://github.com/yezhilei/prism-ui-skill/tree/c672f0d3fa05b0d779b0bdd49dfab6efc03c5f92/skills/prism-ui). The names below are runtime model identifiers. All three are OpenAI models. Each was directed to read the skill and relevant files only, write one file in its own directory and skip browser checks, external services and publishing. The deliverable directories differed. The HTML is unchanged. We ran checks after generation.

使用同一版 Skill，每个模型各生成一次。三个都是 OpenAI 模型，使用独立上下文，推理强度均为 medium。原始 HTML 未修改。下表数字为页面高度，点击可看对应视口的首屏截图。样本不足以给模型排名，也没有测量 Skill 相对空白提示词的增益。

## Common task / 共同需求

> Design and implement a polished single-screen interactive soundscape mixer for a fictional product called Drift. Use English UI. Give it original visual artwork, a clear typographic hierarchy and tactile feedback. Provide three named native range inputs Rain, Wind and Waves initially at 60, 30 and 10 percent, visible live numeric values and a Reset button that restores all three. Include a Play/Pause control with a visual state change. This is a silent visual prototype, label it as such. Support keyboard, reduced motion and responsive layouts at 390 and 1280 px. Deliver one self-contained index.html using only inline HTML, CSS, SVG and JavaScript. No network, storage, audio, external assets or libraries.

## Edge results / 浏览器结果

| Model | Height at 1280 × 800 | Height at 390 × 844 | Named sliders |
| --- | ---: | ---: | ---: |
| [gpt-6.3-astra](gpt-6.3-astra/index.html) | [800](gpt-6.3-astra/1280.jpg) | [844](gpt-6.3-astra/390.jpg) | 3 / 3 |
| [gpt-6.2-sol](gpt-6.2-sol/index.html) | [800](gpt-6.2-sol/1280.jpg) | [844](gpt-6.2-sol/390.jpg) | 2 / 3 |
| [gpt-6-luna](gpt-6-luna/index.html) | [860](gpt-6-luna/1280.jpg) | [1084](gpt-6-luna/390.jpg) | 3 / 3 |

All six viewport runs fit horizontally. One ArrowRight keystroke on each input changed the visible mix from 60/30/10 to 61/31/11. Enter on Reset restored 60/30/10. Space and Enter switched Play to Pause and back. With reduced motion active and playback on, no running Web Animations API animations were observed after 600 ms. These checks do not cover all animation techniques or screen reader behavior.

- **gpt-6.3-astra** uses stepped marks beneath a lighthouse. All controls fit both screens.
- **gpt-6.2-sol** puts playback on the artwork. The Rain label targets a duplicate `rain` ID shared with an SVG pattern. The role lookup by name failed in both runs. Direct keyboard interaction still worked.
- **gpt-6-luna** separates channels into panels. Its page exceeded the viewport by 60 px on desktop and 240 px on mobile. The mobile playback button required scrolling.

三份都可通过方向键调整并同步显示数值、重置和切换播放状态。第二份中 SVG 与输入框的 ID 冲突，按无障碍名称定位雨量控件失败。第三份在手机首屏看不到播放键。测试采用 Windows 上的 Edge 模拟视口，未覆盖真机或读屏软件。

## Repeat / 复测

With Node.js, Microsoft Edge and `playwright-core` available, run `node models/verify.cjs` from the repository root. It reads only the saved pages and prints observations. The optional `--screenshots` flag replaces the six reference screenshots. In the JSON, `geometry` gives page width, page height and the lowest control's bottom coordinate, in CSS pixels. The script separately probes accessible names and keyboard operation. A missing name is an observed issue, not a skipped keyboard test.
