#!/usr/bin/env node
// 工程级生成，未知条目不猜测，已有输出目录不覆盖。
const fs = require('node:fs'),
  path = require('node:path')
require('./design-data')
require('./design-page')
const di = require('./design-engine')
const [cmd, ...args] = process.argv.slice(2)
if (cmd === 'find') {
  const query = args.join(' ').toLowerCase()
  const hits = {}
  for (const key of ['scenes', 'styles', 'palettes', 'fonts']) {
    hits[key] = (key==='scenes'?PrismData.tasks:PrismData[key])
      .filter((s) => [s.id, ...s.name, ...s.aliases].some((k) => k.toLowerCase().includes(query)))
      .map((x) => [x.id, x.name])
  }
  console.log(JSON.stringify(hits, null, 2))
} else if (cmd === 'build') {
  const [folder, ...words] = args
  if (!folder || !words.length) throw Error('build output-folder brief')
  const text = words.join(' '),
    lang = /[一-龥]/.test(text) ? 0 : 1
  const { options, item, issue } = di.generate(text, { lang })
  if (!options.length) throw Error(issue)
  if (issue) console.warn(issue)
  if (['stay', 'brew'].includes(item.id)) require('./art-' + item.id)
  const dir = path.resolve(folder)
  fs.mkdirSync(dir)
  for (const [i, c] of options.entries()) {
    const part = path.join(dir, 'ABC'[i])
    fs.mkdirSync(part)
    for (const [key, value] of Object.entries({
      'index.html': di.bundle(c),
      'tokens.css': di.css(c),
      'DESIGN.md': di.md(c),
      'project.json': JSON.stringify(c, null, 2),
    }))
      fs.writeFileSync(path.join(part, key), value, { flag: 'wx' })
  }
  console.log(item.id, options.length, dir)
} else {
  console.log('node design-cli.cjs find <query>\nnode design-cli.cjs build <new directory> "<brief>"')
}
