// 从原句驱动浏览器，下载后在离线、触屏、中文路径中重开
const assert = require('node:assert/strict'),
  pw = require('playwright-core')
const fs = require('node:fs'),
  path = require('node:path'),
  os = require('node:os')
const url = (f) => require('node:url').pathToFileURL(path.resolve(f)).href
require('../skills/prism-ui/assets/design-data.js')
const engine = process.env.PRISM_ENGINE || 'chromium'
async function main() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), '棱镜验收-'))
  const browser = await pw[engine].launch(
    engine === 'chromium' ? { channel: process.env.PRISM_BROWSER || 'msedge' } : {},
  )
  try {
    const ctx = await browser.newContext({
      offline: true,
      hasTouch: true,
      viewport: { width: 1280, height: 900 },
      reducedMotion: 'reduce',
    })
    const errors = []
    ctx.on('page', (p) => {
      p.setDefaultTimeout(12000)
      p.on('pageerror', (e) => errors.push(e.message))
    })
    ctx.on('request', (r) => {
      if (/^https?:/.test(r.url())) errors.push(r.url())
    })
    const p = await ctx.newPage(),
      r = await ctx.newPage()
    await p.goto(url('skills/prism-ui/assets/design.html') + '?scene=stay')
    await p.locator('iframe').first().waitFor()
    const buffer = Buffer.from(
      await p.evaluate(() => {
        const c = document.createElement('canvas')
        c.width = 780
        c.height = 600
        const ctx = c.getContext('2d'),
          data = ctx.createImageData(c.width, c.height)
        let n = 12
        for (let i = 0; i < data.data.length; i++) {
          n = (Math.imul(1664525, n) + 1013904223) >>> 0
          data.data[i] = i % 4 === 3 ? 255 : n >>> 24
        }
        ctx.putImageData(data, 0, 0)
        return c.toDataURL().split(',')[1]
      }),
      'base64',
    )
    assert(buffer.length > 204800)
    const save = async (page, button, file) => {
      const pending = page.waitForEvent('download')
      await button.click()
      const d = await pending
      const output = path.join(dir, file)
      await d.saveAs(output)
      return output
    }
    const $ = (s) => r.locator(s)
    for (const [id, brief] of [
      ['dental', '牙科诊所想让顾客在手机上挑个周六洗牙的时段。'],
      ['image', '做一个把照片压到 200KB 以内的小工具，能对比压缩前后。'],
      ['concert', '做一个演唱会选座页面，主色必须是 #C2410C。'],
    ]) {
      await p.bringToFront()
      await p.fill('#input', brief)
      await p.locator('#go').press('Enter')
      await p.waitForFunction(
        (txt) => document.querySelector('#facts b')?.textContent === txt,
        PrismData.scenes.find((s) => s.id === id).name[0],
      )
      for (let i = 0; i < 3; i++) {
        const file = await save(p, p.locator('.download').nth(i), id + i + '.html')
        await r.bringToFront()
        await r.setViewportSize({ width: [320, 390, 1280][i], height: 860 })
        await r.goto(url(file))
        const btn = $('#commit')
        await btn.waitFor()
        if (id === 'image') {
          assert.equal(await $('#value').inputValue(), '200')
          await $('#source').setInputFiles({
            name: 'invalid.png',
            mimeType: 'image/png',
            buffer: Buffer.from('broken'),
          })
          await $('#repair').waitFor()
          assert(await btn.isDisabled())
          await $('#repair').tap()
          await $('#source').setInputFiles({ name: '测试.png', mimeType: 'image/png', buffer })
          await $('.compare img').first().waitFor()
          await btn.click()
          await $('#save-photo').waitFor({ timeout: 30000 })
          assert.equal(await $('.compare img').count(), 2)
          const jpeg = fs.readFileSync(await save(r, $('#save-photo'), '结果' + i + '.jpg'))
          assert(jpeg.length > 2000 && jpeg.length <= 200 * 1024)
          assert.equal(jpeg.readUInt16BE(0), 0xffd8)
          console.log(engine, i, buffer.length, '->', jpeg.length)
          await btn.tap()
          assert.equal(await $('#save-photo').count(), 0)
        } else {
          if (id === 'dental') assert.equal(new Date(await $('#day').inputValue()).getUTCDay(), 6)
          else
            assert.equal(await btn.evaluate((el) => getComputedStyle(el).backgroundColor), 'rgb(194, 65, 12)')
          await $(id === 'dental' ? '[data-n="0"]' : '[data-n="3"]').tap()
          assert(await btn.isDisabled())
          await $('#repair').tap()
          assert(await btn.isEnabled())
          await btn.tap()
          assert.match(await $('#msg').textContent(), /模拟/)
        }
        assert(
          await r.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          id + i + ' overflow',
        )
      }
      console.log(engine, id, '3 OK')
    }
    await p.bringToFront()
    await p.locator('.pick').first().click()
    assert.match(await p.innerText('#doc'), /#c2410c/i)
    const json = await save(p, p.locator('#files button').nth(2), '工程.json')
    assert.equal(JSON.parse(fs.readFileSync(json)).tokens.primary, '#c2410c')
    await p.locator('body > input[type=file]').setInputFiles(json)
    await p.waitForFunction(() => document.querySelector('#brand').value === '#c2410c')
    assert.equal(
      new URL(await p.locator('#files a').getAttribute('href'), p.url()).searchParams.get('brand'),
      '#c2410c',
    )
    assert.deepEqual(errors, [])
    console.log(engine, '9 offline pages + project roundtrip PASS')
  } finally {
    await browser.close()
    fs.rmSync(dir, { force: true, recursive: true })
  }
}
main().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
