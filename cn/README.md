# Prism UI v1.9.0 中文安装手册

新项目快速安装到 Codex　`npx skills add yezhilei/prism-ui-skill -a codex`

[打开中文指南和同题实测](https://yezhilei.github.io/prism-ui-skill/cn/) · [47 组交互实验室](https://yezhilei.github.io/prism-ui-skill/#play) · [核验 SHA-256](../downloads/checksums-1.9.0.txt)

## 先看你用的是什么

| 场景 | 文件或入口 | 安装完成的标志 |
| --- | --- | --- |
| DeepSeek、豆包普通聊天 | [中文纯提示词](../downloads/prism-ui-zh-1.9.0.txt) | 发出具体需求后获得代码。不会自动加载本地资源 |
| DeepSeek Harness | [项目包](../downloads/prism-ui-v1.9.0.zip) | 新会话能发现并读取 prism-ui |
| TRAE 国内版 IDE | 同一个项目包 | 技能面板的项目页签能看到 prism-ui |
| 豆包工作电脑版 | [专用 ZIP](../downloads/prism-ui-doubao-1.9.0.zip) | 上传后在个人技能中能找到 prism-ui |

### 普通聊天，无需安装

打开 TXT，复制从“你是”到最后一行的文字，换掉“我的需求”。把回答中的 HTML 代码保存到 UTF-8 的 index.html，去掉代码围栏，用浏览器打开。保存对话或保留 TXT，下次新会话重新粘贴。看不到附件时直接粘贴正文。普通对话不具备项目技能的自动发现与文件访问。

### DeepSeek Harness

1. 打开你要做的网页项目。解压项目包，把整个 prism-ui 文件夹放入项目的 `.agents/skills/`。如果已经给 Codex 在同一位置安装，不要再复制一份。
2. 确认是 `.agents/skills/prism-ui/SKILL.md`，不要多套一层。使用本地文件系统技能源，工作区和技能应在同一执行环境。新建会话。
3. 输入“请使用 prism-ui 技能，告诉我第 25 组的名称和你实际读取的相对路径，再做一颗支持键盘的收藏按钮”。如果只获得通用回答，查看会话的技能列表和读取记录。

[Harness 文件系统技能源说明](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/skill/skill-filesystem/README.md)

### TRAE 国内版 IDE

1. 用 TRAE CN 打开项目，解压后放到 `.trae/skills/prism-ui/SKILL.md`。也可使用下方命令。
2. 在设置的「技能」中查看项目页签，确认 prism-ui 出现。打开新会话，从技能列表选用或在需求中明确点名。模型选择由账号实际可用项决定。
3. 已有 `.agents/skills/` 时可以启用 TRAE 的 .agents 技能目录。不要同时在两处维护副本。同名时优先检查 .trae 目录。

[TRAE 官方技能说明](https://docs.trae.cn/ide_skills)

### 豆包工作电脑版

1. 下载专用 ZIP。不要把完整 GitHub 源码或项目安装包当作豆包上传包。专用版解压后的第一层就是中文 SKILL.md，含本地示例和参考资料。
2. 在「插件 · 技能」中选择「添加」→「上传技能」。上传原 ZIP。上传意味着把包内资源交给该服务，包内请勿混入私人文件。
3. 在个人管理列表检查，再开工作任务选用。若客户端限制文件格式、没有入口或导入失败，先用纯提示词。这个包供个人导入试用，未在豆包商店上架。

[火山引擎文档中的个人上传步骤](https://docs.volcengine.com/docs/veknow-private/knowledge-compilation-skill-guide?lang=zh)

## 命令安装与升级

在项目根目录用 Node.js 22+ 与 npm 选一行。下面两行分别用于 Harness 和 TRAE。没有 Node.js 就使用上面的手动方式。

~~~sh
npx -y --package=https://yezhilei.github.io/prism-ui-skill/downloads/prism-ui-skill-1.9.0.tgz prism-ui deepseek
npx -y --package=https://yezhilei.github.io/prism-ui-skill/downloads/prism-ui-skill-1.9.0.tgz prism-ui trae
~~~

在所选命令末尾追加 `--check` 校验本地副本。升级官方项目版先加 `--upgrade --dry-run` 预览，再只加 `--upgrade` 执行。已有改动会使升级停止，请保留自己的文件。豆包导入和纯文本不使用这两条命令。

## 国内访问与离线分享

[JSDMirror 项目包](https://cdn.jsdmirror.com/gh/yezhilei/prism-ui-skill@v1.9.0/downloads/prism-ui-v1.9.0.zip) · [豆包专用包](https://cdn.jsdmirror.com/gh/yezhilei/prism-ui-skill@v1.9.0/downloads/prism-ui-doubao-1.9.0.zip) · [纯提示词](https://cdn.jsdmirror.com/gh/yezhilei/prism-ui-skill@v1.9.0/downloads/prism-ui-zh-1.9.0.txt)

这是第三方国内加速备用线路。可用性取决于网络和缓存。先从官方仓库查看校验值，再在下载目录执行 `Get-FileHash .\\prism-ui-v1.9.0.zip -Algorithm SHA256`（Windows PowerShell）或 `shasum -a 256 prism-ui-v1.9.0.zip`（macOS）。换用其他文件时替换文件名。不一致时不要导入，改用官方源。也可以把核验过的 ZIP 或 TXT 直接发给朋友。
