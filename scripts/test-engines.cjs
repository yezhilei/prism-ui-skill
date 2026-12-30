// 桌面浏览器、触摸视口与移动设备模拟。这里不声称覆盖真机 Safari。
const pw = require('playwright-core')
const assert = require('node:assert/strict')
const base = require('node:url').pathToFileURL(require('node:path').resolve(__dirname, '..')).href + '/'
const engine = process.env.PRISM_ENGINE || 'chromium'
const mobile = { chromium: 'Pixel 7', webkit: 'iPhone 13' }[engine]
assert(['chromium', 'firefox', 'webkit'].includes(engine))
async function verify(browser, touch) {
  const device = touch && mobile ? pw.devices[mobile] : {}
  const page = await browser.newPage({
    ...device, hasTouch: touch, locale: 'en-US',
    viewport: touch ? device.viewport || { width: 390, height: 844 } : { width: 1280, height: 900 },
    reducedMotion: touch ? 'reduce' : 'no-preference',
  })
  page.setDefaultTimeout(7000)
  const errors = []
  page.on('pageerror', e => {errors.push(e.message);console.error(e.message,e.stack?.slice(0,450))})
  const $ = s => page.locator('#premium').locator(s)
  const activate = el => touch ? el.tap() : el.click()
  const toggle = () => activate(page.locator('.prism-language'))
  const orientation = async (width,height) => {
    await page.setViewportSize({width,height})
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))
  }
  const order = () => $('.lane').evaluateAll(cols => cols.map(col =>
    Array.from(col.querySelectorAll('.ticket'), el => el.dataset.id)))
  for (const id of [43,44,45,46,47]) {
    const url = base + 'skills/prism-ui/assets/premium.html?lang=en&demo=' + id
    await page.goto(url)
    assert.deepEqual(errors, [], url + ' ' + errors.join(', '))
    await $('.scene').waitFor()
    const fit = async () => {
      const sizes = await $('.prism-surface').evaluate(el => [
        document.documentElement.scrollWidth - innerWidth, el.scrollWidth - el.clientWidth])
      assert(Math.max(...sizes) <= 1, id + ' overflow ' + sizes + ' at ' + page.viewportSize().width)
    }
    await fit()
    if (id === 43) {
      await activate($('.tab').last())
      await $('.grip').press('ArrowUp')
      const pos = () => $('.glass').evaluate(el =>
        (el.offsetTop - 8) / (el.closest('.vista').clientHeight - el.offsetHeight - 16))
      const start = await pos()
      assert(start < 0.65)
      await toggle()
      assert.equal(await $('.tab').last().getAttribute('aria-pressed'), 'true')
      assert(Math.abs(await pos() - start) < 0.01)
    } else if (id === 44) {
      await page.locator('#premium').evaluate(h => h.prismSet({target: -1234.5, locale: 'en-US', unit: 'USD'}))
      await toggle()
      await page.waitForFunction(() => document.querySelector('#premium').shadowRoot.querySelector('.sr').textContent.includes('1,234.50'))
    } else if (id === 45) {
      const move = () => $('.ticket button').first().press('ArrowRight')
      const original = await order()
      await activate($('#fail'))
      await move()
      assert.deepEqual(await order(), original)
      await move()
      const moved = await order()
      assert.equal(moved[1].length, 3)
      await toggle()
      assert.deepEqual(await order(), moved)
      assert.equal(await $('[data-id="P-31"] strong').textContent(), '梳理用户旅程')
      await activate($('#reset'))
      assert.deepEqual(await order(), original)
    } else if (id === 46) {
      await activate($('#read'))
      assert(await $('.story').isVisible())
      await toggle()
      assert(await $('.story').isVisible(), 'Open article should survive translation')
      await activate($('#read'))
      assert(await $('.story').isHidden())
    } else {
      await $('#x1').fill('0.37')
      await $('#x1').press('Tab')
      await toggle()
      assert.equal(await $('#x1').inputValue(), '0.37')
      await activate($('#run'))
      await activate($('#stop'))
    }
    assert.equal(await page.locator('html').getAttribute('lang'), 'zh-CN')
    await fit()
    if (touch) {
      for (const [w,h] of [[844,390],[320,640],[390,844]]) {
        await orientation(w,h)
        await fit()
      }
    }
    await toggle()
    assert.equal(await page.locator('html').getAttribute('lang'), 'en')
    assert.deepEqual(errors, [])
    console.log(engine, touch ? mobile || 'touch' : 'desktop', id, 'OK')
  }
  await page.close()
}
;(async () => {
  const browser = await pw[engine].launch(engine === 'chromium' ? {channel: process.env.PRISM_BROWSER || 'msedge'} : {})
  try {
    console.log(engine, browser.version())
    for (const touch of [false,true]) await verify(browser,touch)
  } finally { await browser.close() }
})().catch(e => {console.error(e);process.exitCode=1})
