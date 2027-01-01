#!/usr/bin/env node
import { createHash, randomUUID } from 'node:crypto'
import { renameSync, mkdtempSync, mkdirSync, lstatSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import '../site/tools.js'
const targets = new Map(Object.entries(globalThis.prismTools).map(([id, [,dir]]) => [id, dir]))
const usage = 'prism-ui [auto|' + [...targets.keys()].join('|') + '] [project-folder] [--check|--dry-run|--upgrade [--dry-run]]'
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
  return same(snapshot(dest), expected)
}
function same(actual, expected) {
  return actual.size === expected.size && [...expected].every(([key, value]) => actual.get(key)?.equals(value))
}
function install(args) {
  if (args.length === 1 && args[0] === '--help') return usage
  const flags = args.filter(s => s.startsWith('-'))
  const [tool = 'auto', project = '.', ...rest] = args.filter(s => !s.startsWith('-'))
  if (rest.length || !project || new Set(flags).size !== flags.length || (flags.includes('--check') && flags.length > 1) || flags.some(s => !['--check','--dry-run','--upgrade'].includes(s))) throw new Error(usage)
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
  for (const path of ['LICENSE','assets/premium.js','assets/premium.html','assets/recipes.js','assets/composer.html','assets/composer.css','assets/composer.js','assets/composer-rules.js','assets/composer-player.js','assets/code.js','assets/optic.js','assets/showcase.js','assets/playground.js','agents/openai.yaml']) {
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
  const upgrade = flags.includes('--upgrade')
  const dry = flags.includes('--dry-run')
  if (stat(dest)) {
    const actual = snapshot(dest)
    if (same(actual, files)) return 'Verified 1.9.2 ' + dest
    const version = official.get(fingerprint(actual))
    if (!version) throw new Error('Local files differ. Unrecognized or modified install. Left untouched: ' + dest)
    const plan = version + ' -> 1.9.2\n' + changes(actual, files)
    if (dry) return 'Would upgrade ' + plan
    if (!upgrade) throw new Error('Official ' + version + ' detected. Re-run with --upgrade. ' + dest)
    // 先在技能目录之外写入并核验，再更名切换。旧版保留在独立目录，不覆盖已有备份。
    const staging = mkdtempSync(join(base, '.prism-stage-'))
    writeFiles(staging, files)
    const backup = join(base, '.prism-backup-' + version + '-' + randomUUID())
    if (!matches(dest, actual)) throw new Error('Files changed during upgrade. Stopped before replacement.')
    renameSync(dest, backup)
    try {
      if (!matches(backup, actual)) throw new Error('Backup verification failed')
      renameSync(staging, dest)
      if (!matches(dest, files)) throw new Error('Upgrade verification failed')
    } catch (error) {
      if (stat(dest) && !stat(staging)) renameSync(dest, staging)
      if (!stat(dest)) renameSync(backup, dest)
      throw new Error(error.message + ' Check destination and backup: ' + backup)
    }
    return 'Upgraded ' + plan + '\nBackup: ' + backup
  }
  if (flags.includes('--check') || upgrade) throw new Error('Not installed: ' + dest)
  if (dry) return 'Would install ' + dest
  mkdirSync(join(dest, '..'), { recursive: true })
  mkdirSync(dest)
  writeFiles(dest, files)
  return 'Installed and verified ' + dest
}
const official = new Map(Object.entries({
  "0d7a0789cd0f5e147826ae47cf94564058c776b2670fb555d55b484c2715d1cf": "1.9.1",
  "7b95427de0b27df00cb276bee9c40001eb65ae0f5e74215fb72dfc82bd875527": "1.9.0",
  "2795c3c69f9ff318796e690e879adf6625d5ad7f8b9d55a97d8c022650b2ded3": "1.9.0-843d380",
  "571343c362b48349a6058a6118be387ad3a713f409d19e443239fa84f6643ec0": "1.8.1",
  "4fa4cdf6a489c912be909e4d386a373b3c60e730a8b7181056c43ddc2093c4dc": "1.8.0",
  "8d690202c316a25ceee8499d1556731b75b63ec253aaeadace1c20f55cace75d": "1.7.1",
  "70a893b13089f938cd0fab63c38ad3a340fe9e674eb58070255377c5a9029173": "1.7.0",
  "4f1044892cf2c3a01a56cdbd20aac0faccd84877da70f2d107d2cf44bb5d8faf": "1.6.0",
  "e875ff1ec511145a01ae6cb59f43a86024a55a06b0dfc8a86fdc098f8d7024d5": "1.5.0",
  "eaa77d1aed16044a87f87b51bcbca8666531c9e31a7f28f0e20ddb280cd38a10": "1.0.0",
  "7fa2b28a40c8a82304fd5201da6289c813678d2c827c4bb26a71c082e379af2e": "1.1.0",
  "ba770333ff36d6cd7fb9927d1cf71b8595e768517b40911b4c72fabd7d519ab3": "1.2.0",
  "bfa25f4032180f8798830d74e31fcb3101df7f5e4b548a4f882d26f50e424c39": "1.3.0",
  "c080ead29dc29c5eeb1164103cc6beb51b3784adc1dff548981f7f115f3e4566": "1.4.0"
}))
function fingerprint(files) {
  const hash = createHash('sha256')
  for (const key of [...files.keys()].sort()) {
    hash.update(key + '\0' + createHash('sha256').update(files.get(key)).digest('hex') + '\n')
  }
  return hash.digest('hex')
}
function changes(old, next) {
  return [...new Set([...old.keys(), ...next.keys()])].sort().map(key =>
    !old.has(key) ? '+ ' + key : !next.has(key) ? '- ' + key :
    old.get(key).equals(next.get(key)) ? '' : '~ ' + key).filter(Boolean).join('\n')
}
function writeFiles(dest, files) {
  for (const [name, bytes] of files) {
    const out = join(dest, name)
    mkdirSync(join(out, '..'), { recursive: true })
    writeFileSync(out, bytes, { flag: 'wx' })
  }
  if (!matches(dest, files)) throw new Error('Installation incomplete: ' + dest)
}
try {
  console.log(install(process.argv.slice(2)))
} catch (err) {
  console.error(err.message)
  process.exitCode = 1
}
