const pw = require('playwright-core'),
  assert = require('node:assert/strict'),
  fs = require('node:fs'),
  path = require('node:path'),
  url = (f) => require('url').pathToFileURL(path.resolve(f)).href
;(async () => {
  let b = await pw.chromium.launch({ channel: process.env.PRISM_BROWSER || 'msedge' })
  try {
    let p = await b.newPage({ viewport: { width: 1440, height: 1020 }, offline: true })
    p.on('pageerror', (e) => console.error(e.message))
    p.setDefaultTimeout(3600)
    await p.goto(url('skills/prism-ui/assets/design.html') + '?scene=stay')
    await p.locator('iframe').first().waitFor()
    await p.frameLocator('iframe').first().locator('#total').waitFor()
    console.log(await p.locator('#facts').textContent())
    await p.screenshot({ path: 'evidence/booking.jpg', quality: 82 })
    for (let i = 0; i < 3; i++) {
      const f = p.frameLocator('iframe').nth(i)
      assert.equal(await f.locator('#total').innerText(), '¥1,720')
      await f.locator('#room').selectOption('1')
      assert.equal(await f.locator('#total').innerText(), '¥2,240')
      const date = await f.locator('#start').inputValue(),
        plus = (n) => new Date(Date.parse(date) + n * 86400000).toISOString().slice(0, 10)
      await f.locator('#end').fill(plus(3))
      assert.equal(await f.locator('#total').innerText(), '¥3,360')
      await f.locator('#end').fill(plus(6))
      assert(await f.locator('#commit').isDisabled())
      await f.locator('#repair').click()
      await f.locator('#commit').click()
      assert.match(await f.locator('#msg').innerText(), /模拟/)
      await f.locator('#language').click()
      assert.match(await f.locator('#msg').innerText(), /Demo/)
      await p.locator('.pick').nth(i).click()
      const dir = 'evidence/民宿/' + i
      fs.mkdirSync(dir, { recursive: true })
      for (const btn of await p.locator('#files button').all()) {
        let down = p.waitForEvent('download')
        await btn.click()
        const d = await down
        await d.saveAs(dir + '/' + d.suggestedFilename())
      }
      const r = await b.newPage({ offline: true })
      await r.goto(url(dir + '/index.html'))
      assert.equal(await r.locator('#total').innerText(), '¥1,720')
      await r.close()
      console.log(i, 'passed')
    }
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
