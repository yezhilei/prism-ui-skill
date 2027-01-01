# Prism UI 1.9.2 · Install and verify / 安装与验证

Local parsing and image encoding require the full skill files or the lab. Chat-only prompts provide guidance. WebP encoding depends on browser capabilities. PNG is available for transparency. 手机端使用触摸模拟测试。纯提示词无法运行本地编码器。

Quick install for a fresh Codex project　`npx skills add yezhilei/prism-ui-skill -a codex`

[Choose a tool on the website / 官网选择器](https://yezhilei.github.io/prism-ui-skill/#install) · [Skill ZIP](https://yezhilei.github.io/prism-ui-skill/downloads/prism-ui-v1.9.2.zip) · [Checksums](downloads/checksums-1.9.2.txt) · [License scope](NOTICE.md)

## 中文入口 / Chinese clients

[中文安装与测试](cn/README.md) · [交互式指南](https://yezhilei.github.io/prism-ui-skill/cn/) · [同题实测](https://yezhilei.github.io/prism-ui-skill/cn/#results)

Doubao Work takes a [flat ZIP](downloads/prism-ui-doubao-1.9.2.zip), not a CLI target. The personal upload package contains a Chinese entry file and local resources. The official store has separate submission requirements. For regular chat, paste the [Chinese prompt](downloads/prism-ui-zh-1.9.2.txt). Prompt-only runs do not verify skill discovery.

## One command / 一行命令

From the project root with Node.js 22+ and npm, run the command below. Replace the last argument with one key in the table. This runs the versioned installer hosted by GitHub Pages. It has no third-party runtime dependencies and copies only the skill folder. No npm account or global package installation is needed.

在项目根目录运行，把最后一项改为表中对应的工具代号。命令使用官网托管的版本包，不写入项目依赖。Windows PowerShell 如果禁用 ps1 脚本，使用 `npx.cmd` 代替 `npx`。

```sh
npx -y --package=https://yezhilei.github.io/prism-ui-skill/downloads/prism-ui-skill-1.9.2.tgz prism-ui gemini
```

| Official guide / 官方文档 | Tool key / 代号 | Project path / 项目目录 | Client check / 客户端实测 |
| --- | --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | [`codex`](https://yezhilei.github.io/prism-ui-skill/?tool=codex#install) | `.agents/skills/prism-ui/` | Codex CLI · project skill enabled |
| [Claude Code](https://code.claude.com/docs/en/skills) | [`claude`](https://yezhilei.github.io/prism-ui-skill/?tool=claude#install) | `.claude/skills/prism-ui/` | Claude Code · project command |
| [Cursor](https://cursor.com/docs/context/skills) | [`cursor`](https://yezhilei.github.io/prism-ui-skill/?tool=cursor#install) | `.cursor/skills/prism-ui/` | Path tested only / 仅验证目录 |
| [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) | [`copilot`](https://yezhilei.github.io/prism-ui-skill/?tool=copilot#install) | `.github/skills/prism-ui/` | Copilot CLI · project skill |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | [`gemini`](https://yezhilei.github.io/prism-ui-skill/?tool=gemini#install) | `.gemini/skills/prism-ui/` | Gemini CLI · enabled |
| [Windsurf](https://docs.windsurf.com/windsurf/cascade/skills) | [`windsurf`](https://yezhilei.github.io/prism-ui-skill/?tool=windsurf#install) | `.windsurf/skills/prism-ui/` | Path tested only / 仅验证目录 |
| [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/skills.md) | [`deepseek`](https://yezhilei.github.io/prism-ui-skill/?tool=deepseek#install) | `.agents/skills/prism-ui/` | Harness desktop · /prism-ui found / 桌面端已识别项目技能 |
| [TRAE CN](https://docs.trae.cn/ide_skills) | [`trae`](https://yezhilei.github.io/prism-ui-skill/?tool=trae#install) | `.trae/skills/prism-ui/` | Path tested only / 仅验证目录 |
| [Antigravity](https://antigravity.google/docs/skills/) | [`antigravity`](https://yezhilei.github.io/prism-ui-skill/?tool=antigravity#install) | `.agents/skills/prism-ui/` | Path tested only / 仅验证目录 |

Use one row per project unless you need separate editor folders. DeepSeek Harness, Codex and Antigravity share a path. Other clients may scan several directories and show duplicate entries. The Windsurf key targets the legacy path documented by Devin Desktop. The TRAE path is based on the Chinese IDE guide. Client and organization settings control discovery.

一个项目通常选一行即可。DeepSeek Harness、Codex 与 Antigravity 共用目录，多个客户端也可能同时搜索几个目录。重复安装可能出现同名项。Windsurf 采用官方仍支持的兼容路径，TRAE 按国内 IDE 文档适配。客户端版本、信任状态和组织策略可能影响识别。

## Inspect, install or verify / 预览、安装和校验

- `auto` chooses a single existing tool directory. It ignores a bare `.github` and stops on zero or multiple candidates. It does not inspect installed applications.
- `--dry-run` prints the planned destination without writing. `--check` compares all files without installing. Repeat installs verify identical files and reject local differences. The installer accepts an optional existing project folder after the tool name.
- Without Node.js, extract the ZIP and put the entire `prism-ui` folder at the listed path. Confirm `SKILL.md` is directly inside it. Keep assets, both language guides and the license.
- Run the same command with --upgrade for an unmodified official project install. Add --dry-run to inspect changes first. A backup is kept outside the skills directory in the project root. Check the backup before committing files. For edited installs, compare and merge manually. To uninstall, remove just the copy you added.

`auto` 只识别当前项目里唯一明确的工具目录，不扫描电脑上的应用。只有 `.github` 时不会猜测为 Copilot。没有候选或出现多个候选时，请指定代号。末尾加 `--dry-run` 预览，`--check` 逐文件只读核验。在原命令末尾加 --upgrade 可升级已识别的官方副本，--upgrade --dry-run 可预览变动。备份位于项目根目录 .prism-backup-*，提交时请排除。若有本地改动，安装器会停止，请保留原目录并手动合并。卸载只需移除自己添加的文件夹。

From a full source checkout / 已有完整源码时，可离线运行以下命令：

```sh
node scripts/install.mjs auto . --dry-run
node scripts/install.mjs claude .
node scripts/install.mjs claude . --check
```

## Test evidence / 测试证据

[CI run](https://github.com/yezhilei/prism-ui-skill/actions/workflows/skill-checks.yml) · [Test source](scripts/install.test.mjs) · [Workflow](.github/workflows/skill-checks.yml)

The CI matrix runs the installer suite and a packaged npx install on Windows, Ubuntu and macOS. Use the linked job results for each system. The tests include Chinese and spaced paths, repeated installs, a shared path, read-only checks, edited files, invalid destinations and ambiguous detection. These checks cover file installation.

在 Windows 隔离项目上另外运行了下列客户端原生检查。操作系统矩阵验证的是安装脚本，不代表每款编辑器在三个系统上都经过生成测试。

| Windows client | Observed evidence / 观察结果 |
| --- | --- |
| DeepSeek Harness | /prism-ui matched the project description. V4 Pro read references/zh-CN/clients.md and returned the three requested acceptance checks. |
| Codex CLI 0.180.0-alpha.5.1 | `skills/list` returned an enabled repo entry. An existing user copy was listed separately. |
| Claude Code 2.1.358 | Local SDK initialization reported `prism-ui` with project scope in its command list. |
| GitHub Copilot CLI 1.0.129 | `copilot skill list --json` reported the project path under `.github/skills`. |
| Gemini CLI 0.74.1 | `gemini skills list --all` showed an enabled workspace entry in a trusted test project. An untrusted folder skipped project discovery. |

A separate Codex session explicitly used the English guide to implement an accessible camera focus-peaking switch. Headless Edge verified keyboard, drag, cancellation and reduced motion across simulated widths. The other client checks did not run a model or measure design quality. No generation parity or automatic invocation is claimed.

另一个 Codex 会话显式读取新版英文指南，完成相机峰值对焦开关原型。无头 Edge 测了键盘、拖动、取消及减少动画模式。其余客户端未比较模型输出。此处不保证自动触发或同等生成效果。

## Try the skill / 试用

Open a fresh session in the target project. Choose `prism-ui`, use `$prism-ui` in Codex or `/prism-ui` in Claude Code. Try the following request.

> Use prism-ui. Read references/physics.md and build a two-state spring switch. Support dragging, keyboard input, cancellation and reduced motion. Explain which cases you tested.

> 使用 prism-ui，阅读 references/zh-CN/physics.md，做一个支持拖动、键盘、取消和减少动画模式的弹簧开关，注明实际测试范围。

If it is missing, check for a nested `prism-ui/prism-ui` folder, duplicate copies, disabled skills or untrusted workspaces. Inspect unfamiliar code before trusting a project. Some tools require a new session or reload.

未出现技能时，检查是否多套一层文件夹、是否有同名副本、技能是否禁用、工作区是否受信任。先检查陌生项目再决定是否信任。必要时重新打开会话。

## Interactive checks / 交互实测

[Three independent builds](models/README.md) · [Live model comparison](https://yezhilei.github.io/prism-ui-skill/#models)

With Edge and `playwright-core` installed, run `node scripts/check-demos.cjs` for the live site or append a local HTTP root URL with a trailing slash. It switches languages in 47 previews at widths of 390 and 1280 CSS pixels, scans the document and open shadow roots for untranslated Chinese in English mode, and exercises selected state changes. This is a smoke test. It cannot judge translation quality or replace device and screen reader testing.

在 Edge 中检查 47 组示例的双语切换与横向溢出，另测进度保留、用户标签、错误重试和转场详情。模型对比使用同一版 Prism UI 1.1，当前 1.7 的双语示例单独测试。

## Code exports

All 47 demos export React JSX, Vue 3 single-file components and standalone HTML with vanilla JavaScript. React and Vue share the same local DOM engine. The host project supplies the framework. The component uses a shadow root, so external selectors do not style its internals. Adapt the included styles or custom properties. Route examples 26–28 keep navigation local to the component. Examples 29–36 share the ORBIT scene, with a selected chapter and focus control. The lens has a non-WebGL fallback. Strict Content Security Policy settings can require moving inline scripts and styles into approved project files.

Run `npm install` for development in the repository root. After changing demo assets, run `npm run build:examples`. Commit the updated `skills/prism-ui/assets/recipes.js`. The website and the downloaded skill use this catalog without a build server. The installer does not need these development dependencies.

- `npm run check:examples` rebuilds in memory and rejects stale exports.
- `npm run test:examples` compiles both languages, mounts React and Vue, loads the native HTML files offline, exercises a control in each example and unmounts the components. Use an installed Edge browser, or set `PRISM_BROWSER=chrome` for Chrome.
- `npm run test:touch` simulates quick swipes and single taps between tactile examples in a mobile viewport. Physical device testing remains useful.

在仓库根目录运行 `npm install` 安装开发依赖。修改示例后执行 `npm run build:examples` 和 `npm run check:examples`。运行 `npm run test:examples` 验证中英文三种格式，`npm run test:touch` 验证连续滑动后一次点按即可换页。测试采用浏览器模拟触摸，未覆盖所有真机。第 26–28 组将转场限制在组件内部，避免改写宿主路由。第 29–36 组共用镜头场景，按示例定位到对应章节和控件。


## Studio checks

See [React and Vue integration](COMPONENTS.md). Run npm run test:studio for a loopback-only test server, mobile and desktop search, customized exports, clipboard and downloads. Run npm run test:touch for the tactile gallery. The installer tests extract official 1.1 through 1.5 packages using tar and check backup, repeat upgrade and local edits. For rollback, move the installed copy out of the skill path and put the intact backup back at that path. Close running editors before moving folders.

官网“升级”会复制当前工具的项目级命令。页面无法直接改动电脑文件，需要在对应项目里执行一次。回退时先关闭编辑器，移出新版目录，再将备份目录改名为 prism-ui 放回原路径。全局安装需单独管理。

## 1.7 · Verification levels / 验证层级

1. Installer verification covers project files for nine targets. The portable package and the flat Doubao ZIP have separate layouts.
2. Client discovery observations in earlier versions remain historical. No new editor or hosted model recognition test was performed for this release.
3. The cabin outputs in cn/ remain the two prompt-only DeepSeek results from 1.6. A valid path or recognized name cannot predict design quality.
4. Local browser results and platform limitations are in [QA](QA.md). No Safari, physical mobile or assistive technology certification. Actual CSP, iframe permissions and SSR requirements depend on the consuming app.

本次只验证本地文件、安装升级和浏览器运行。历史客户端识别与模型样本按原版本保留，未把它们记作本版新增实测。
