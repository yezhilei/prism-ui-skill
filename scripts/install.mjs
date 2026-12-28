import { mkdirSync, lstatSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const targets = new Map([
  ['codex', '.agents'], ['claude', '.claude'],
  ['cursor', '.cursor'], ['copilot', '.github']
])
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
function install([tool, project, flag, ...extra]) {
  if (!targets.has(tool) || !project || project.startsWith('-') || extra.length || (flag && flag !== '--check')) {
    throw new Error('Usage: node scripts/install.mjs codex|claude|cursor|copilot <project-folder> [--check]')
  }
  const base = resolve(project)
  if (!stat(base)?.isDirectory()) throw new Error('Choose an existing project folder: ' + base)
  const files = snapshot(source)
  const md = files.get('SKILL.md')?.toString().replaceAll('\r\n', '\n') || ''
  if (!/^---\nname: prism-ui\ndescription: .+\n---\n/.test(md)) throw new Error('Invalid SKILL.md')
  for (const [,ref] of md.matchAll(/\]\(((?:references|assets)\/[^)]+)\)/g)) {
    if (!files.has(ref)) throw new Error('Missing resource: ' + ref)
  }
  let dest = base
  for (const dir of [targets.get(tool), 'skills', 'prism-ui']) {
    dest = join(dest, dir)
    const info = stat(dest)
    if (info && !info.isDirectory()) throw new Error('File or link in destination path: ' + dest)
  }
  if (stat(dest)) {
    if (!matches(dest, files)) throw new Error('Local files differ. Left untouched: ' + dest)
    return 'Verified ' + dest
  }
  if (flag) throw new Error('Not installed: ' + dest)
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
