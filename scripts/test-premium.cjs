// 本地浏览器验收。设置 PRISM_SHOTS 可保留截图，第二个参数可指定本地官网。
const { chromium } = require('playwright-core'),
  path = require('node:path'),
  { pathToFileURL } = require('node:url'),
  assert = require('node:assert/strict')
const dir = process.env.PRISM_SHOTS
const local = pathToFileURL(path.resolve(__dirname, '../skills/prism-ui/assets/premium.html')).href
;(async () => {
  const b = await chromium.launch({ channel: process.env.PRISM_BROWSER || 'msedge', headless: true })
  const errors = []
  try {
    const p = await b.newPage({ hasTouch: true, locale: 'zh-CN', viewport: { width: 390, height: 950 } })
    p.setDefaultTimeout(5000)
    p.on('pageerror', (err) => errors.push(err.message))
    const cd = await p.context().newCDPSession(p)
    const $ = (s) => p.locator('#premium').locator(s)
    const open = async (id, lang = 'zh', tone = 'dark') => {
      await p.goto(local + '?demo=' + id + '&lang=' + lang + '&theme=' + tone)
      await $('.scene').waitFor()
      await p.waitForTimeout(55)
    }
    const step = (patch) => p.evaluate((v) => document.getElementById('premium').prismSet(v), patch)
    const props = (patch) => p.evaluate((v) => document.getElementById('premium').prismUpdate(v), patch)
    const shot = async (name) => {
      if (dir) await p.locator('main').screenshot({ path: path.join(dir, name + '.png') })
    }
    const fit = async (label) => {
      const diff = await p.evaluate(() => {
        const s = document.querySelector('#premium').shadowRoot.querySelector('.prism-surface')
        return [document.documentElement.scrollWidth - innerWidth, s.scrollWidth - s.clientWidth]
      })
      assert(Math.max(...diff) <= 1, label + ' overflow ' + diff)
      const small = await $('button,input,select,summary').evaluateAll((els) =>
        els
          .filter((e) => e.offsetWidth && (e.offsetWidth < 43 || e.offsetHeight < 43))
          .map((e) => e.id || e.className),
      )
      assert.deepEqual(small, [], label)
    }
    for (const id of [43, 44, 45, 46, 47]) {
      for (const width of [320, 390, 768, 1280]) {
        await p.setViewportSize({ width, height: 940 })
        await open(id, 'zh', width < 768 ? 'dark' : 'light')
        await fit(id + ' zh ' + width)
        if (width === 390 || width === 1280) {
          await p.waitForTimeout(id === 46 ? 1450 : 650)
          await shot(id + '-' + width)
        }
        await p.locator('.prism-language').click()
        await fit(id + ' en ' + width)
        if (id === 46) {
          await step({
            headline: 'Long unbroken title / 听见风的形状。' + 'Extraordinary'.repeat(8),
            split: 'line',
          })
          await fit('long ' + width)
        }
      }
      console.log(id, 'layouts OK')
    }
    await p.setViewportSize({ width: 390, height: 930 })
    async function drag(s, x, y, mode = 'touch', hold = 0, snap = '') {
      const el = $(s).first()
      await el.scrollIntoViewIfNeeded()
      const r = await el.boundingBox(),
        a = r.x + r.width / 2,
        b = r.y + r.height / 2
      const send = (type, X, Y) =>
        cd.send('Input.dispatchTouchEvent', {
          type,
          touchPoints: type === 'touchEnd' || type === 'touchCancel' ? [] : [{ x: X, y: Y, id: 1 }],
        })
      if (mode === 'mouse') {
        await p.mouse.move(a, b)
        await p.mouse.down()
        await p.mouse.move(a + x, b + y, { steps: 6 })
        if (snap) await shot(snap)
        await p.mouse.up()
        return
      }
      await send('touchStart', a, b)
      await p.waitForTimeout(hold)
      await send('touchMove', a + x, b + y)
      await p.waitForTimeout(65)
      if (snap) await shot(snap)
      await send(mode === 'cancel' ? 'touchCancel' : 'touchEnd', a + x, b + y)
    }
    await open(43)
    const start = await $('.glass').boundingBox()
    await drag('.grip', 32, -54, 'touch', 10, '43-mid')
    assert((await $('.glass').boundingBox()).y < start.y - 30)
    await $('.grip').press('Home')
    await drag('.grip', -20, -65, 'cancel', 12)
    assert.equal((await $('.glass').boundingBox()).y, start.y)
    await $('.grip').press('ArrowUp')
    assert((await $('.glass').boundingBox()).y < start.y)
    for (const scene of ['paper', 'ink', 'grid']) {
      await step({ scene })
      await $('.tab').last().tap()
      assert.equal(await $('.tab').last().getAttribute('aria-pressed'), 'true')
    }
    const switchLang = () => p.locator('.prism-language').click()
    const glassPosition = () => $('.glass').evaluate((bar) => {
      const box = bar.closest('.vista')
      return (bar.offsetTop - 8) / (box.clientHeight - bar.offsetHeight - 16)
    })
    const movedTop = await glassPosition()
    for (let i = 0; i < 2; i++) {
      await switchLang()
      assert.equal(await $('.tab').last().getAttribute('aria-pressed'), 'true')
      assert(Math.abs((await glassPosition()) - movedTop) <= 0.01)
    }
    await shot('43-end')
    await cd.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }],
    })
    await $('.solid').waitFor()
    await shot('43-fallback')
    await cd.send('Emulation.setEmulatedMedia', { features: [] })
    await open(44)
    await step({ target: 999.99 })
    await p.waitForTimeout(45)
    await step({ target: 1000 })
    await p.waitForTimeout(100)
    await shot('44-mid')
    await p.evaluate(() => {
      for (let i = 0; i < 150; i++) document.querySelector('#premium').prismUpdate({ value: i + 0.25 })
    })
    await p.waitForTimeout(65)
    assert.match(await $('.sr').innerText(), /149.25/)
    await props({})
    await step({ target: -123456789123.45, locale: 'de-DE', unit: 'EUR' })
    await p.waitForTimeout(60)
    assert.match(await $('.sr').innerText(), /-123\.456\.789\.123,45/)
    await fit('long currency')
    await p.waitForTimeout(500)
    await shot('44-end')
    await step({ target: 0.155, unit: 'percent', precision: 1 })
    await p.waitForTimeout(55)
    assert.match(await $('.sr').innerText(), /15,5/)
    await p.waitForTimeout(470)
    await $('#target').fill('')
    await $('#target').press('Tab')
    assert.notEqual(await $('#target').inputValue(), '')
    await shot('44-invalid')
    await open(45)
    const first = () => $('.ticket').first().getAttribute('data-id')
    const move = () => $('.ticket button').first().press('ArrowDown')
    await $('#fail').click()
    await move()
    assert.equal(await first(), 'P-31')
    assert.match(await $('.notice').innerText(), /失败/)
    await shot('45-error')
    await move()
    assert.equal(await first(), 'P-32')
    await $('.ticket button').first().press('ArrowRight')
    assert.equal(await $('.lane').last().locator('.ticket').count(), 3)
    const order = () => $('.lane').evaluateAll((cols) =>
      cols.map((col) => [...col.querySelectorAll('.ticket')].map((el) => el.dataset.id)),
    )
    const beforeSwitch = await order()
    for (const title of ['Check contrast', '检查对比度']) {
      await switchLang()
      assert.deepEqual(await order(), beforeSwitch)
      assert.equal(await $('[data-id="P-32"] strong').innerText(), title)
    }
    await $('#reset').click()
    assert.equal(await first(), 'P-31')
    await drag('.ticket button', 158, 48, 'touch', 330, '45-mid')
    assert.equal(await $('.lane').last().locator('.ticket').count(), 3, 'touch cross')
    await p.waitForTimeout(850)
    await shot('45-end')
    await $('#reset').click()
    await drag('.ticket button', 155, 52, 'cancel', 330)
    assert.equal(await first(), 'P-31')
    await drag('.ticket button', 182, 120, 'mouse')
    assert.equal(await $('.lane').last().locator('.ticket').count(), 3)
    await $('#reset').click()
    await drag('.ticket button', -43, 15, 'mouse')
    assert.equal(await first(), 'P-31')
    await p.evaluate(() =>
      document.querySelector('#premium').prismUpdate({
        commit: (rows, signal) =>
          new Promise((_, fail) => {
            window.fail = fail
            signal.addEventListener('abort', () => (window.cancelled = true))
          }),
      }),
    )
    await move()
    await p.evaluate(() => window.fail(new Error('offline')))
    assert.equal(await first(), 'P-31')
    await move()
    await $('#cancel').click()
    assert(await p.evaluate(() => window.cancelled))
    await props({ value: [] })
    assert.equal(await $('.ticket').count(), 0)
    await props({ value: [{ id: 'only', lane: 0, title: 'One' }] })
    await move()
    assert.equal(await first(), 'only')
    await open(46)
    await $('#replay').click()
    await p.waitForTimeout(200)
    await shot('46-mid')
    await $('#pause').click()
    await $('#read').click()
    assert(await $('.story').isVisible())
    await $('#stillBtn').click()
    assert.equal(await $('.unit').count(), 0)
    await shot('46-end')
    await open(47)
    await drag('.handle', 35, 25, 'touch', 20, '47-mid')
    assert(+(await $('#x1').inputValue()) > 0.25)
    await $('#x1').fill('2')
    await $('#x1').press('Tab')
    assert(+(await $('#x1').inputValue()) <= 1)
    await shot('47-invalid')
    await $('#reset').click()
    await $('.handle').first().press('ArrowRight')
    assert.equal(await $('#x1').inputValue(), '0.21')
    await $('#preset').selectOption('ease-in-out')
    assert.equal(await $('#x1').inputValue(), '0.42')
    await step({ loop: 'on' })
    await $('#run').click()
    await $('#stop').click()
    await shot('47-end')
    const animations = () =>
      p.evaluate(
        () =>
          document
            .getElementById('premium')
            .shadowRoot.getAnimations()
            .filter((a) => a.playState === 'running').length,
      )
    assert.equal(await animations(), 0)
    await p.emulateMedia({ reducedMotion: 'reduce' })
    for (const id of [43, 44, 45, 46, 47]) {
      await open(id)
      await $('#reset').click()
      await p.waitForTimeout(55)
      assert.equal(await animations(), 0)
    }
    await p.emulateMedia({ reducedMotion: 'no-preference' })
    await open(47)
    const perf = await p.evaluate(async () => {
      const host = document.querySelector('#premium'),
        start = performance.now()
      for (let i = 0; i < 40; i++) setPrismLanguage(i % 2 ? 'zh' : 'en')
      const elapsed = performance.now() - start
      for (let i = 0; i < 120; i++) host.prismSet({ velocity: i % 4 })
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
      return {
        remount40ms: Math.round(elapsed),
        active: host.shadowRoot.getAnimations().length,
        instances: host.shadowRoot.querySelectorAll('.scene').length,
      }
    })
    assert.equal(perf.instances, 1)
    assert(perf.active <= 2)
    console.log(perf)
    if (process.argv[2]) {
      await p.goto(process.argv[2] + '#demo-43')
      await p.locator('#prism-code #preview').waitFor()
      const f = p.frameLocator('#screen iframe[data-ready]')
      for (const [q, n] of [
        ['玻璃导航', 43],
        ['金额动画', 44],
        ['拖拽看板', 45],
        ['品牌官网', 46],
        ['标题入场', 46],
        ['曲线调节', 47],
      ]) {
        await p.locator('#search').fill(q)
        assert.equal(await p.locator('#list button').first().getAttribute('data-id'), String(n))
        await f.locator('.scene').waitFor()
      }
      await f.locator('#x1').fill('0.37')
      assert.match(await p.locator('#prism-code').getAttribute('data-custom'), /0.37/)
      await p.locator('#prism-code #preview').click()
      assert.match(await p.locator('#prism-code textarea').inputValue(), /"x1":0.37/)
      await p.locator('#prism-code #close').click()
    }
    assert.deepEqual(errors, [])
    console.log('Premium PASS')
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
