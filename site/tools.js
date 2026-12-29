// 安装器、官网和下载包使用同一份工具清单。
globalThis.prismTools = Object.freeze({
  codex: ['Codex', '.agents', 'https://developers.openai.com/codex/skills/'],
  claude: ['Claude Code', '.claude', 'https://code.claude.com/docs/en/skills'],
  cursor: ['Cursor', '.cursor', 'https://cursor.com/docs/context/skills'],
  copilot: ['GitHub Copilot', '.github', 'https://docs.github.com/en/copilot/concepts/customizations/agent-skills'],
  gemini: ['Gemini CLI', '.gemini', 'https://geminicli.com/docs/cli/skills/'],
  windsurf: ['Windsurf', '.windsurf', 'https://docs.windsurf.com/windsurf/cascade/skills'],
  deepseek: ['DeepSeek Harness', '.agents', 'https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/skills.md'],
  trae: ['TRAE CN', '.trae', 'https://docs.trae.cn/ide_skills'],
  antigravity: ['Antigravity', '.agents', 'https://antigravity.google/docs/skills/']
})
