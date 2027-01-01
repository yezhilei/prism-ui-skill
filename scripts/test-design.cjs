// 真实下载、断网重开及各领域异常恢复
const assert = require('node:assert/strict'),
  path = require('path'),
  fs = require('fs'),
  pw = require('playwright-core'),
  url = (f) => require('url').pathToFileURL(path.resolve(f)).href
const engine = process.env.PRISM_ENGINE || 'chromium',
  dir = process.env.PRISM_OUTPUT || path.join('evidence',engine)
const root = 'skills/prism-ui/assets/'
require('../' + root + 'design-data.js')
const DI = require('../' + root + 'design-engine.js')
const same = [
  'stay',
  'brew',
  'concert',
  'clinic',
  'finance',
  'expense',
  'course',
  'news',
  'road',
  'image',
  'metro',
  'support',
]
const audit = [],
  errors = []
async function check(page, scene) {
  const k = scene.type,
    $ = (s) => page.locator(s),
    btn = $('#commit')
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
  if (k === 'stay') {
    const date = await $('#start').inputValue(),
      plus = (n) => new Date(Date.parse(date) + n * 86400000).toISOString().slice(0, 10)
    await $('#end').fill(plus(3))
    assert.equal(await $('#total').innerText(), '¥2,580')
    await $('#end').fill(plus(7))
  } else if (k === 'slot') await $('[data-n="0"]').click()
  else if (k === 'seat') await $('[data-n="3"]').click()
  else if (k === 'cart' || k === 'budget' || k === 'rate') await $('#value').fill('9000')
  else if (k === 'read') await $('#value').fill('不存在的条目')
  else if (k === 'route') await $('[data-n="1"]').click()
  else if (k === 'report') await $('#value').fill('短')
  assert(await btn.isDisabled(), scene.id + ' invalid')
  assert(await $('#msg').textContent())
  await $('#repair').click()
  assert(await btn.isEnabled())
  await btn.click()
  assert.match(await $('#msg').textContent(), /模拟/)
  await $('#language').click()
  assert.match(await $('#msg').textContent(), /Demo/)
  await btn.click()
  assert.equal(await $('#msg').textContent(), '')
  await $('#language').click()
}
;(async () => {
  const b = await pw[engine].launch(engine === 'chromium' ? { channel: process.env.PRISM_BROWSER || 'msedge' } : {})
  try {
    const q = await b.newContext({
      offline: true,
      hasTouch: true,
      viewport: { width: 1280, height: 850 },
      reducedMotion: 'reduce',
    })
    q.on('page', (p) => {
      p.setDefaultTimeout(4800)
      p.on('pageerror', (e) => errors.push(e.message))
    })
    const p = await q.newPage(),
      r = await q.newPage()
    await p.goto(url(root + 'design.html') + '?scene=stay')
    await p.locator('iframe').first().waitFor()
    const download = async (i, base) => {
      let download = p.waitForEvent('download')
      await p.locator('.download').nth(i).click()
      const out = await download
      await out.saveAs(base)
      return out.suggestedFilename()
    }
    for (const id of same) {
      const scene = PrismData.scenes.find((s) => s.id === id)
      await p.locator('#sample').selectOption(id)
      await p.waitForFunction((txt) => document.querySelector('#facts b')?.textContent === txt, scene.name[0])
      for (let i = 0; i < 3; i++) {
        const base = dir + '/离线重开/' + id + '-' + i + '.html'
        const filename = await download(i, base)
        assert(filename.startsWith(id + '-'))
        await r.goto(url(base))
        await r.locator('#commit').waitFor()
        const cfg = DI.generate(id === 'stay' ? DI.sample[0] : scene.name[0], { scene: id }).options[i]
        const diffs = await r.evaluate(
          (tokens) =>
            Object.keys(tokens).filter(
              (k) =>
                getComputedStyle(document.documentElement)
                  .getPropertyValue('--' + k)
                  .trim() !== String(tokens[k]),
            ),
          cfg.tokens,
        )
        assert.deepEqual(diffs, [])
        for (const width of [320, 390, 768, 1280]) {
          await r.setViewportSize({ width, height: 850 })
          const info = await r.evaluate(() => [
            document.documentElement.scrollWidth <= innerWidth,
            getComputedStyle(document.getElementById('commit')).transitionDuration,
          ])
          assert.deepEqual(info, [true, '0s'], id + ' ' + i + ' ' + width + ' ' + JSON.stringify(info))
          if (same.indexOf(id) < 6 && [390, 1280].includes(width) && engine === 'chromium' && i === 0)
            await r.screenshot({
              path: dir + '/screens/' + id + '-' + width + '.jpg',
              quality: 82,
              fullPage: true,
            })
        }
        await r.setViewportSize({ width: 390, height: 850 })
        await check(r, scene)
        audit.push({
          id,
          i,
          widths: [320, 390, 768, 1280],
          offline: true,
          tokens: 'match',
          invalid: 'blocked',
          recovered: true,
          commitAndUndo: true,
        })
      }
      console.log(engine, id, '3 passed')
    }
    for (const width of [320, 390, 768, 1280]) {
      await p.setViewportSize({ width, height: 840 })
      assert(
        await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        'shell width ' + width,
      )
      if (width < 1021) {
        await p.locator('#switcher button').nth(2).tap()
        assert(await p.locator('article').nth(2).isVisible())
      }
    }
    await p.locator('#library').tap()
    for (const [name, n] of Object.entries({ styles: 60, palettes: 100, fonts: 50, scenes: 100 })) {
      await p.locator('#kind').selectOption(name)
      const cards = p.locator('#results article')
      if(name==='scenes'){
        const extra=cards.filter({hasText:'人员排班'})
        assert.equal(await extra.count(),1)
        assert.equal(await cards.filter({hasNotText:'人员排班'}).count(),n)
      }
      assert.equal(await cards.count(),n+(name==='scenes'?1:0))
    }
    await p.locator('#kind').selectOption('fonts')
    await p.setViewportSize({ width: 320, height: 800 })
    const typography = await p.locator('#results article').evaluateAll((cards) =>
      cards.flatMap((a, i) => {
        const b = a.querySelector('b[style]'),
          n = a.querySelector('strong')
        if (!b || !n) return [i]
        b.textContent = '山谷精品民宿节假日预订与不可用日期说明 InternationalAccommodationReservations'
        n.textContent = '2027/12/31 · ¥1,720.60'
        const measure = (v) => {
          const el = document.createElement('span')
          el.style.cssText = 'display:inline-block;white-space:nowrap;font-variant-numeric:tabular-nums'
          el.textContent = v
          n.append(el)
          const w = el.getBoundingClientRect().width
          el.remove()
          return w
        }
        const ones = measure('1111'), eights = measure('8888')
        return a.scrollWidth > a.clientWidth + 1 || Math.abs(ones - eights) > 1
          ? [{index: i, width: a.clientWidth, content: a.scrollWidth, ones, eights, font: getComputedStyle(n).fontFamily}]
          : []
      }),
    )
    assert.deepEqual(typography, [])
    console.log('50 mixed font samples at 320px PASS')
    await p.keyboard.press('Escape')
    await p.setViewportSize({ width: 1280, height: 840 })
    await p.locator('#input').fill('No blue. A law firm website.')
    await p.locator('#go').click()
    await p.waitForFunction(() => document.querySelector('#facts b')?.textContent === '律所业务指南')
    assert.equal(await p.locator('#board article').count(), 3)
    assert.match(await p.locator('#evidence').textContent(), /P1 primary #037895/)
    const lawFile = dir + '/离线重开/law-exclusion.html'
    await download(0, lawFile)
    await r.goto(url(lawFile))
    await r.locator('#commit').waitFor()
    assert.equal(
      await r.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--primary').trim()),
      DI.generate('No blue. A law firm website.').options[0].tokens.primary,
    )
    console.log('No blue. A law firm website. PASS')
    await p.locator('#sample').selectOption('stay')
    await p.locator('#input').fill('民宿，必须使用纯黑背景，禁止任何黑色背景')
    await p.locator('#go').click()
    await p.waitForFunction(() => document.querySelectorAll('#board article').length === 0)
    assert(await p.locator('#notice').innerText())
    assert.deepEqual(errors, [])
    console.log(engine, 'PASS', audit.length)
  } finally {
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(dir + '/' + engine + '.json', JSON.stringify({ audit, errors }, null, 2))
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
