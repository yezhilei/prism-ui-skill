// 从智能设计输入到离线成品，检查实际状态、像素和错误恢复。
const fs = require('node:fs'),
  path = require('node:path'),
  os = require('node:os')
const { pathToFileURL } = require('node:url'),
  assert = require('node:assert/strict')
const engine = process.env.PRISM_ENGINE || 'chromium'
async function run() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), '场景验证-'))
  const browser = await require('playwright-core')[engine].launch(
    engine === 'chromium' ? { channel: process.env.PRISM_BROWSER || 'msedge' } : {},
  )
  try {
    const context = await browser.newContext({
      offline: true,
      viewport: { width: 1280, height: 940 },
      hasTouch: true,
      reducedMotion: 'reduce',
    })
    const errors = []
    context.on('page', (p) => {
      p.setDefaultTimeout(20000)
      p.on('pageerror', (e) => errors.push(e.message))
    })
    context.on('request', (req) => {
      if (/^https?:/.test(req.url())) errors.push(req.url())
    })
    const p = await context.newPage(),
      r = await context.newPage()
    const url = (f) => pathToFileURL(path.resolve(f)).href
    const save = async (page, b, file) => {
      const pending = page.waitForEvent('download')
      await b.click()
      const d = await pending
      const local = path.join(root, file)
      await d.saveAs(local)
      return local
    }
    await p.goto(url('skills/prism-ui/assets/design.html') + '?scene=stay')
    await p.locator('iframe').first().waitFor()
    const png = Buffer.from(
      await p.evaluate(() => {
        const c = document.createElement('canvas')
        c.width = 480
        c.height = 400
        const ctx = c.getContext('2d')
        const image = ctx.createImageData(480, 400)
        let x = 27
        for (let i = 0; i < image.data.length; i++) {
          x = (Math.imul(x, 1664525) + 1013904223) >>> 0
          image.data[i] = i % 4 === 3 ? (i < image.data.length / 3 ? 0 : 255) : x >>> 24
        }
        ctx.putImageData(image, 0, 0)
        return c.toDataURL().split(',')[1]
      }),
      'base64',
    )
    assert(png.length > 150 * 1024)
    const $ = (s) => r.locator(s)
    await p.bringToFront()
    await p.fill('#input', '给我做个图片压缩网页，输出文件最大 10 MB。')
    await p.locator('#go').press('Enter')
    await p.waitForFunction(() => document.querySelector('#notice').textContent.includes('8192'))
    assert.equal(await p.locator('.download').count(), 0)
    for (const [key, scene] of Object.entries({
      morning: 'dental',
      transparent: 'image',
      party: 'stay',
      roster: 'roster',
    })) {
      await p.bringToFront()
      await p.selectOption('#sample', 'try-' + key)
      await p.waitForFunction(
        (s) =>
          document.querySelector('#facts b')?.textContent ===
            PrismData.tasks.find((x) => x.id === s).name[0] &&
          document.querySelectorAll('.download').length === 3,
        scene,
      )
      for (let i = 0; i < 3; i++) {
        await p.bringToFront()
        const html = await save(p, p.locator('.download').nth(i), scene + i + '.html')
        await r.bringToFront()
        await r.setViewportSize({ width: [320, 390, 1280][i], height: 840 })
        await r.goto(url(html))
        const commit = $('#commit'),
          repair = $('#repair')
        await commit.waitFor()
        if (scene === 'dental') {
          assert.equal(new Date(await $('#day').inputValue()).getUTCDay(), 6)
          assert(await $('[data-n="2"]').isDisabled())
          assert.equal(await $('[data-n="1"]').getAttribute('aria-pressed'), 'true')
          await $('[data-n="0"]').tap()
          assert(await commit.isDisabled())
          await repair.tap()
          assert(await commit.isEnabled())
          await commit.tap()
          assert.match(await $('#msg').innerText(), /模拟/)
        } else if (scene === 'image') {
          assert.equal(await $('#value').inputValue(), '150')
          await $('#source').setInputFiles({ name: '示例.png', mimeType: 'image/png', buffer: png })
          await $('.compare img').first().waitFor()
          await commit.click()
          await $('#save-photo').waitFor({ timeout: 30000 })
          const file = await save(r, $('#save-photo'), '输出' + i + '.png'),
            bytes = fs.readFileSync(file)
          assert(bytes.length <= 150 * 1024)
          assert.equal(bytes.readUInt32BE(0), 0x89504e47)
          const alpha = await r.evaluate(async (data) => {
            const img = new Image()
            img.src = 'data:image/png;base64,' + data
            await img.decode()
            const c = document.createElement('canvas')
            c.width = img.width
            c.height = img.height
            const ctx = c.getContext('2d')
            ctx.drawImage(img, 0, 0)
            return [0, img.height - 1].map((y) => ctx.getImageData(0, y, 1, 1).data[3])
          }, bytes.toString('base64'))
          assert.deepEqual(alpha, [0, 255])
          console.log('RGBA', engine, png.length, bytes.length, alpha)
        } else if (scene === 'stay') {
          assert.equal(await $('#adults').inputValue(), '3')
          assert.equal(await $('#total').innerText(), '¥3,440')
          const start = Date.parse(await $('#start').inputValue())
          const date = (n) => new Date(start + n * 86400000).toISOString().slice(0, 10)
          assert.equal(await $('#end').inputValue(), date(4))
          await $('#adults').selectOption('4')
          await $('#end').fill(date(3))
          assert.equal(await $('#total').innerText(), '¥2,580')
          await $('#end').fill(date(6))
          assert(await commit.isDisabled())
          await repair.tap()
          assert.equal(await $('#adults').inputValue(), '4')
          assert.equal(await $('#total').innerText(), '¥3,440')
          await commit.tap()
          assert.match(await $('#msg').innerText(), /模拟/)
        } else {
          await $('#shift-1').selectOption('1')
          assert(await commit.isDisabled())
          assert.match(await $('#msg').innerText(), /资格/)
          await $('#shift-1').selectOption('0')
          assert(await commit.isDisabled())
          assert.match(await $('#msg').innerText(), /连续/)
          await $('#shift-1').selectOption('-1')
          assert(await commit.isDisabled())
          await repair.tap()
          assert(await commit.isEnabled())
          await commit.tap()
          assert.match(await $('#msg').innerText(), /模拟/)
        }
        await $('#language').click()
        assert.equal(await r.locator('html').getAttribute('lang'), 'en')
        assert(
          await r.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          scene + i + ' overflow',
        )
      }
      console.log(engine, scene, 'A/B/C OK')
    }
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
    fs.rmSync(root, { recursive: true, force: true })
  }
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
