const path = require('node:path'),
  fs = require('node:fs'),
  assert = require('node:assert/strict'),
  { execFileSync } = require('node:child_process'),
  pw = require('playwright-core')
const eng = process.env.PRISM_ENGINE || 'chromium',
  folder = 'skills/prism-ui/assets'
require('../' + folder + '/design-data')
const DI = require('../' + folder + '/design-engine')
const merge = require('../' + folder + '/design-project')
const rec = DI.generate('mobile store. no 3D. pink, 150ms motion').options[1],
  doc = DI.md(rec)
assert.equal(merge(merge('# Manual\r\n标题', doc), doc), merge('# Manual\r\n标题', doc))
assert.throws(() => merge(merge('Manual', doc).replace('150ms', '799ms'), doc))
const dest = fs.mkdtempSync(path.join(require('os').tmpdir(), '棱镜-'))
const cli = (...args) =>
  execFileSync(process.execPath, [folder + '/design-project.js', dest + '/project.json', dest, ...args], {
    encoding: 'utf8',
    stdio: 'pipe',
  })
fs.writeFileSync(dest + '/project.json', JSON.stringify(rec))
fs.writeFileSync(dest + '/DESIGN.md', 'User decision\n--primary: #000abc')
assert.throws(() => cli())
fs.writeFileSync(dest + '/DESIGN.md', '保留品牌\nManual rules\n')
const hash = cli().split('--apply ').pop().trim()
assert.throws(() => cli('--apply', 'wrong'))
cli('--apply', hash)
assert(cli().includes('Unchanged'))
assert(fs.readFileSync(dest + '/DESIGN.md', 'utf8').startsWith('保留品牌\nManual rules\n'))
console.log('DESIGN.md merge PASS')
;(async () => {
  const b = await pw[eng].launch(eng === 'chromium' ? { channel: process.env.PRISM_BROWSER || 'msedge' } : {})
  try {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 830 } }),
      err = []
    await ctx.route('**/*', (route) => {
      const u = new URL(route.request().url()),
        name = u.pathname.slice(1)
      if (u.origin !== 'https://design.test' || !/^([a-z0-9-]+)\.(css|html|js)$/.test(name))
        return route.abort()
      return route.fulfill({ path: path.resolve(folder, name) })
    })
    const p = await ctx.newPage()
    p.setDefaultTimeout(4500)
    p.on('pageerror', (e) => err.push(e.message))
    const $ = (s) => p.locator(s),
      key = 'prism.design.v1',
      raw = () => p.evaluate((k) => localStorage.getItem(k), key)
    await p.goto('https://design.test/design.html?lang=zh')
    await $('iframe').first().waitFor()
    await $('#input').fill('私密内容 手机商城，收藏按钮，粉色，动效 150ms')
    await $('#go').press('Enter')
    await p.waitForFunction(() => document.querySelector('#facts').textContent.includes('150 ms'))
    assert(!(await raw()).includes('私密内容'))
    const prev = JSON.parse(await raw())
    await $('.again').nth(1).click()
    const after = JSON.parse(await raw())
    assert.deepEqual(after.options[0], prev.options[0])
    assert.notDeepEqual(after.options[1], prev.options[1])
    await $('.pick').first().click()
    assert((await $('#files a').getAttribute('href')).includes('ms=150'))
    await p.reload()
    await $('iframe').first().waitFor()
    assert.equal(await $('#input').inputValue(), '')
    assert((await $('#doc').innerText()).includes('--ms:150ms'))
    await $('#constraints summary').click()
    await $('input[type=file]').setInputFiles({
      name: 'x.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{"v":1}'),
    })
    await p.waitForFunction(() => document.querySelector('#notice').textContent.includes('无效'))
    await $('input[type=file]').setInputFiles(dest + '/project.json')
    await p.waitForFunction(() => document.querySelector('#notice').textContent.includes('已导入'))
    await p.evaluate((k) => localStorage.setItem(k, 'changed'), key)
    await $('.pick').first().click()
    assert.equal(await raw(), 'changed')
    await p.reload()
    await $('iframe').first().waitFor()
    assert((await $('#notice').innerText()).includes('无效'))
    await p.addInitScript(() =>
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw Error('blocked')
        },
      }),
    )
    await p.reload()
    await $('iframe').first().waitFor()
    assert((await $('#notice').innerText()).includes('存储'))
    assert.deepEqual(err, [])
    console.log(eng, 'Project PASS')
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
