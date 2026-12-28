#!/usr/bin/env node
import { mkdirSync, lstatSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import '../site/tools.js'
const targets = new Map(Object.entries(globalThis.prismTools).map(([id, [,dir]]) => [id, dir]))
const usage = 'prism-ui [auto|' + [...targets.keys()].join('|') + '] [project-folder] [--check|--dry-run]'
const source = fileURLToPath(new URL('../skills/prism-ui/', import.meta.url))
const stat = path => lstatSync(path, { throwIfNoEntry: false })

// 仅处理普通文件。链接或特殊文件不能作为安装来源或替换目标。
function snapshot(root, prefix = '', files = new Map()) {
  for (const entry of readdirSync(join(root, prefix), { withFileTypes: true })) {
    const key = prefix + entry.name
    if (entry.isDirectory()) snapshot(root, key + '/', files)
    else if (entry.isFile()) files.set(key, readFileSync(join(root, key)))
    else throw new Error('Unsupported entry: ' + key)
  }
  return files
}
function matches(dest, expected) {
  const actual = snapshot(dest)
  return actual.size === expected.size && [...expected].every(([key, value]) => actual.get(key)?.equals(value))
}
function install(args) {
  if (args.length === 1 && args[0] === '--help') return usage
  const flags = args.filter(s => s.startsWith('-'))
  const [tool = 'auto', project = '.', ...rest] = args.filter(s => !s.startsWith('-'))
  if (rest.length || !project || flags.length > 1 || flags.some(s => !['--check','--dry-run'].includes(s))) throw new Error(usage)
  const base = resolve(project)
  if (!stat(base)?.isDirectory()) throw new Error('Choose an existing project folder: ' + base)
  let target = targets.get(tool)
  if (tool === 'auto') {
    // .github 可能只包含工作流，不能据此假定使用 Copilot。
    const candidates = [...new Set(targets.values())].filter(dir =>
      stat(join(base,dir))?.isDirectory() && (dir !== '.github' || stat(join(base,dir,'skills'))?.isDirectory()))
    if (candidates.length !== 1) throw new Error('Choose a tool explicitly. Detected ' + candidates.length + ' paths. ' + usage)
    target = candidates[0]
  }
  if (!target) throw new Error(usage)
  const files = snapshot(source)
  for (const path of ['LICENSE','assets/optic.js','assets/showcase.js','assets/playground.js','agents/openai.yaml']) {
    if (!files.has(path)) throw new Error('Missing resource: ' + path)
  }
  const md = files.get('SKILL.md')?.toString().replaceAll('\r\n', '\n') || ''
  if (!/^---\nname: prism-ui\ndescription: .+\n---\n/.test(md)) throw new Error('Invalid SKILL.md')
  for (const [,ref] of md.matchAll(/\]\(((?:references|assets)\/[^)]+)\)/g)) {
    if (!files.has(ref)) throw new Error('Missing resource: ' + ref)
  }
  let dest = base
  for (const dir of [target, 'skills', 'prism-ui']) {
    dest = join(dest, dir)
    const info = stat(dest)
    if (info && !info.isDirectory()) throw new Error('File or link in destination path: ' + dest)
  }
  if (stat(dest)) {
    if (!matches(dest, files)) throw new Error('Local files differ. Left untouched: ' + dest)
    return 'Verified ' + dest
  }
  if (flags.includes('--check')) throw new Error('Not installed: ' + dest)
  if (flags.includes('--dry-run')) return 'Would install ' + dest
  // 只在新建的目录中写入，保留现有项目的所有改动。
  mkdirSync(join(dest, '..'), { recursive: true })
  mkdirSync(dest)
  for (const [name, bytes] of files) {
    const out = join(dest, name)
    mkdirSync(join(out, '..'), { recursive: true })
    writeFileSync(out, bytes, { flag: 'wx' })
  }
  if (!matches(dest, files)) throw new Error('Installation incomplete: ' + dest)
  return 'Installed and verified ' + dest
}
try {
  console.log(install(process.argv.slice(2)))
} catch (err) {
  console.error(err.message)
  process.exitCode = 1
}
