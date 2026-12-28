# Prism UI · Tool support / 工具兼容性

Prism UI uses one [Agent Skill](skills/prism-ui/SKILL.md). Keep the whole directory together, including the examples, references and optional Codex metadata. The detailed design notes and most interactive prototypes are in Chinese. You can request English output.

同一份 Skill 可按下表放进项目。只选对应工具的一行。某些客户端同时读取多种目录，重复安装可能出现多个同名技能。

| Tool · 官方说明 | Installer key | Project path · 项目内路径 |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `codex` | `.agents/skills/prism-ui/` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `claude` | `.claude/skills/prism-ui/` |
| [Cursor](https://cursor.com/docs/context/skills) | `cursor` | `.cursor/skills/prism-ui/` |
| [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) | `copilot` | `.github/skills/prism-ui/` |

## Install / 安装

[Download and extract the repository](https://github.com/yezhilei/prism-ui-skill/archive/refs/heads/main.zip). Copy `skills/prism-ui` to the chosen path, or run **one** command in the extracted repository with Node.js 22+ and your actual project folder. No package install, API keys or network requests are needed by the script.

下载解压后，在仓库根目录运行一条命令，把引号里的路径换成已经存在的项目目录。没有 Node.js 时，手动复制完整文件夹即可。Codex 用户已全局安装时可直接使用。

```sh
node scripts/install.mjs codex "D:/projects/store"
node scripts/install.mjs claude "D:/projects/store"
node scripts/install.mjs cursor "D:/projects/store"
node scripts/install.mjs copilot "D:/projects/store"
```

Append `--check` for read-only comparison. The installer skips an identical copy and refuses to overwrite differences. Compare and back up local changes before replacing an older copy. To uninstall, remove only the copy of `prism-ui` you added.

加上 `--check` 可只读核验。相同则跳过，有差异就停止。更新前先比较并备份自己的修改。卸载时只移除自己添加的 `prism-ui` 文件夹。

The distribution includes `skills/prism-ui/LICENSE`. For a clean copy from before licensing, compare your files first, then copy the new LICENSE into the Skill folder and rerun `--check`.

安装包内附 `skills/prism-ui/LICENSE`。若旧版仅缺许可证，先比对文件，再把新版 LICENSE 复制进该技能目录并用 `--check` 复核。

## Try it / 验证调用

Open the target project in a client with Agent Skills enabled. Start a new session. Choose `prism-ui` in its skills list, use `$prism-ui` in Codex or `/prism-ui` in Claude Code. When porting a Codex example to another editor, replace the leading `$prism-ui` with the editor's own skill selector.

打开目标项目，新建会话并选择技能。可以用下面这段话核对它有没有读到配套资料。

> Use prism-ui. Open references/physics.md and explain how you would implement a spring switch. Support dragging, keyboard input and reduced motion. Name the files you consulted before editing anything.

> 使用 prism-ui，读取 references/physics.md，说明怎么实现支持拖动、键盘和减少动画模式的弹簧开关。先列出读取的文件，暂时不要改代码。

If discovery fails, check for nested `prism-ui/prism-ui` folders, disabled skills, client policy and duplicate copies. You can also attach `SKILL.md` manually and grant access to its relative files. Availability of browser tools and automatic skill selection depends on the client.

未自动调用时，检查是否多套了一层目录、当前客户端是否开启技能、组织设置是否允许，以及是否有同名副本。也可以直接附上 SKILL.md 并让工具读取相对路径。浏览器验收需要客户端本身具备浏览器工具。

## Evidence / 测试范围

`node --test scripts/install.test.mjs` exercises all four project layouts in temporary folders, including paths with spaces and Chinese characters, repeat installs, read-only checks and conflicting local edits. Tested on Windows with Node.js 24. Codex loaded this skill in the authoring session. Activation in Claude Code, Cursor and Copilot has not been tested in live sessions.

Windows 实测覆盖四种项目目录、中文与空格路径、只读核验、重复安装和本地冲突保护。Codex 已在制作时读取技能。另三款客户端尚未实测会话调用。
