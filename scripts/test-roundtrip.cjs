const { chromium } = require('playwright-core'),
  fs = require('fs'),
  assert = require('node:assert/strict'),
  path = require('path')
const url = (f) => require('url').pathToFileURL(path.resolve(f)).href
;(async () => {
  const b = await chromium.launch({ channel: process.env.PRISM_BROWSER || 'msedge' })
  try {
    const p = await b.newPage({ offline: true, hasTouch: true, viewport: { width: 1440, height: 1050 } })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.setDefaultTimeout(6200)
    const root = 'skills/prism-ui/assets/'
    const $ = (s) => p.locator(s)
    const format = async () => {
      await $('#export').click()
      await $('.formats button').nth(4).click()
      const s = await $('#source').inputValue()
      await $('#out [data-close]').click()
      return s
    }
    await p.goto(url('../prism-ui-v1.8.1/' + root + 'composer.html') + '?component=2&lang=zh')
    await $('#duration').fill('670')
    await $('#duration').press('Tab')
    const old = await format()
    await p.goto(url(root + 'composer.html') + '?component=0&lang=zh')
    await $('#export').click()
    await $('#file').setInputFiles({
      name: 'old.json',
      mimeType: 'application/json',
      buffer: Buffer.from(old),
    })
    await $('#out').waitFor({ state: 'hidden' })
    assert.deepEqual(JSON.parse(await format()), JSON.parse(old))
    await $('#duration').fill('300')
    await $('#duration').press('Tab')
    await $('#undo').click()
    assert.equal(await $('#duration').inputValue(), '670')
    await $('#redo').click()
    assert.equal(await $('#duration').inputValue(), '300')
    const save = await format()
    await p.reload()
    await $('#export').click()
    await $('#file').setInputFiles({
      name: 'again.json',
      mimeType: 'application/json',
      buffer: Buffer.from(save),
    })
    await $('#out').waitFor({ state: 'hidden' })
    assert.deepEqual(JSON.parse(await format()), JSON.parse(save))
    console.log('1.8.1 → 1.9.1 edit, undo, redo, JSON reopen PASS')
    await p.goto(url(root + 'design-review.html'))
    assert.equal(await $('iframe').count(), 12)
    for (let i = 0; i < 12; i++) {
      const f = $('iframe').nth(i)
      await f.scrollIntoViewIfNeeded()
      await p.frameLocator('iframe').nth(i).locator('#commit').waitFor()
    }
    assert.deepEqual(errors, [])
    console.log('6 comparisons mounted')
    await p.goto(url('index.html'))
    await $('#designLink').click()
    await p.waitForURL(/design.html/)
    await p.frameLocator('iframe').first().locator('#commit').waitFor()
    if ((await $('#lang').innerText()) !== 'EN') await $('#lang').click()
    await p.frameLocator('iframe').first().locator('#commit').waitFor()
    await p.screenshot({ path: 'evidence/preview.jpg', quality: 90 })
    await p.setViewportSize({ width: 390, height: 900 })
    await p.screenshot({ path: 'evidence/mobile.jpg', quality: 85 })
    await $('.expand').first().tap()
    await $('.exit').tap()
    await $('#lang').tap()
    assert((await $('#headline').innerText()).includes('Three'))
    await $('#constraints summary').click()
    await $('#ink').selectOption('P0')
    await $('#layout').selectOption('single')
    await $('.again').first().tap()
    for (let i = 0; i < 3; i++) {
      const fr = p.frameLocator('iframe').nth(i)
      await $('#switcher button').nth(i).tap()
      await fr.locator('.single').waitFor()
      assert.equal(
        await fr
          .locator('html')
          .evaluate((e) => getComputedStyle(e).getPropertyValue('--primary').trim()),
        '#174838',
      )
    }
    console.log('Home → design → mobile expand, language and locks PASS')
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
