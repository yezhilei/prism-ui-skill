// 同时验证工作室、推荐器、保存/载入和三种可执行文件。
const assert = require('node:assert/strict'),
  pw = require('playwright-core'),
  path = require('node:path'),
  { pathToFileURL } = require('node:url')
const { parse, compileScript } = require('@vue/compiler-sfc'),
  esbuild = require('esbuild')
const engine = process.env.PRISM_ENGINE || 'chromium'
const plan = require('../skills/prism-ui/assets/composer-rules.js')
assert.equal(plan('Mobile hotel booking').component, 4)
assert.equal(plan('金融报表 无动效', 'zh').duration, 0)
assert.equal(plan('后台表单').system, 'Ant Design')
assert.equal(plan('abc').score, 0)
assert.equal(plan('绿色手机商城').paletteName, 'Forest')
assert.equal(plan('finance dashboard').system, 'IBM Carbon')
assert.equal(plan('collaboration task').system, 'Atlassian')
assert.equal(plan('portfolio').system, 'Apple HIG')
assert.equal(plan('mobile UI editor').system, 'Microsoft Fluent 2')
assert.equal(plan('作品集 画廊').component, 3)
const url = pathToFileURL(path.resolve(__dirname, '../skills/prism-ui/assets/composer.html')).href
async function mount(p, source, kind) {
  if (!kind) {
    await p.goto('about:blank')
    await p.setContent(source)
    return
  }
  const react = kind === 1
  const body = react
    ? source
    : compileScript(parse(source).descriptor, { id: 'demo', inlineTemplate: true }).content
  const app = react
    ? 'import {createRoot} from "react-dom/client";const r=createRoot(document.body);r.render(React.createElement(React.StrictMode,null,React.createElement(PrismMotion)));window.clean=()=>r.unmount()'
    : 'import {createApp} from "vue";const app=createApp(PrismMotion);app.mount(document.body);window.clean=()=>app.unmount()'
  const code =
    body
      .replace('export default function PrismMotion', 'function PrismMotion')
      .replace('export default ', 'const PrismMotion=') +
    '\n' +
    app
  const built = await esbuild.build({
    stdin: { contents: code, loader: 'jsx', resolveDir: __dirname },
    bundle: true,
    write: false,
    nodePaths: require.resolve.paths('react'),
    define: { 'process.env.NODE_ENV': '"development"' },
  })
  await p.goto('about:blank')
  await p.addScriptTag({ content: built.outputFiles[0].text })
}
;(async () => {
  const browser = await pw[engine].launch(
    engine === 'chromium' ? { channel: process.env.PRISM_BROWSER || 'msedge' } : {},
  )
  try {
    const errors = [],
      p = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 } })
    const watch = (page) => {
      page.setDefaultTimeout(5500)
      page.on('pageerror', (err) => {
        errors.push(err.message)
        console.error(err.message)
      })
    }
    watch(p)
    await p.goto(url + '?lang=zh')
    await p.locator('#briefOpen').tap()
    await p.locator('#input').fill('手机上的电商收藏')
    await p.locator('#recommend .primary').first().tap()
    await p.locator('#apply').tap()
    await p.locator('.love').tap()
    await p.locator('#lang').tap()
    assert.equal(await p.locator('.love').getAttribute('aria-pressed'), 'true')
    await p.locator('#scrub').press('Home')
    await p.locator('#scrub').press('PageUp')
    await p.locator('#add').tap()
    assert.equal(await p.locator('#markers button').count(), 5)
    await p.locator('#when').fill('24')
    await p.locator('#when').press('Tab')
    await p.locator('#rotateNum').fill('16')
    await p.locator('#rotateNum').press('Tab')
    await p.locator('#undo').tap()
    assert.notEqual(await p.locator('#rotateNum').inputValue(), '16')
    await p.locator('#redo').tap()
    assert.equal(await p.locator('#rotateNum').inputValue(), '16')
    await p.locator('#export').tap()
    const format = async (i) => {
      await p.locator('.formats button').nth(i).click()
      return p.locator('#source').inputValue()
    }
    const file = await format(4)
    assert.equal(JSON.parse(file).frames[1].at, 24)
    assert.match(await format(3), /rotate\(16deg\)/)
    const upload = (s) =>
      p
        .locator('#file')
        .setInputFiles({ name: 'test.json', mimeType: 'application/json', buffer: Buffer.from(s) })
    await upload(file.replace('"at": 24', '"at": 100'))
    await p.locator('#feedback:not(:empty)').waitFor()
    await upload(file)
    await p.locator('#out').waitFor({ state: 'hidden' })
    await p
      .locator('#remove')
      .isDisabled()
      .then((x) => assert(x))
    await p.locator('#markers button').nth(1).press('ArrowRight')
    assert.equal(await p.locator('#when').inputValue(), '25')
    await p.locator('#remove').click()
    assert.equal(await p.locator('#markers button').count(), 4)
    await p.locator('#play').click()
    await p.waitForTimeout(700)
    const q = await browser.newPage({ viewport: { width: 390, height: 780 }, reducedMotion: 'reduce' })
    watch(q)
    const selectors = [
      '.pass',
      '.rail button:nth-of-type(2)',
      '.love',
      '.pictures button:first-child',
      '.arrows button:last-child',
    ]
    const testAction = async (page, i) => {
      const target = page.locator(selectors[i]).first()
      const label = page.locator('.arrows span')
      await target.click()
      if (i === 4) assert.match(await label.textContent(), /02/)
      else assert.equal(await target.getAttribute(i === 3 ? 'aria-expanded' : 'aria-pressed'), 'true')
    }
    for (const width of [320, 390, 768, 1280]) {
      await p.setViewportSize({ width, height: 844 })
      for (let i = 0; i < 5; i++) {
        await p.locator('#list button').nth(i).tap()
        await p.locator('#scrub').press('End')
        assert(
          await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          width + ' overflow ' + i,
        )
        if (width === 390) await testAction(p, i)
        if (width === 1280 && engine === 'chromium') {
          await p.locator('#export').click()
          for (const j of [0, 1, 2]) {
            const source = await format(j)
            await mount(q, source, j)
            await testAction(q, i)
            if (j) {
              await q.evaluate(() => window.clean())
              assert.equal(await q.locator('.motion').count(), 0)
            }
          }
          await p.locator('#out [data-close]').click()
        }
      }
      console.log(engine, width, 'OK')
    }
    // 拖动关键帧后核对真实导出时间，横滑卡堆后验证取消与切换。
    const marker = p.locator('#markers button').nth(1)
    const m = await marker.boundingBox(),
      g = await p.locator('#graph').boundingBox()
    await p.mouse.move(m.x + m.width / 2, m.y + m.height / 2)
    await p.mouse.down()
    await p.mouse.move(g.x + g.width * 0.54, m.y + m.height / 2, { steps: 6 })
    await p.mouse.up()
    assert(Math.abs(+(await p.locator('#when').inputValue()) - 54) <= 1)
    await p.locator('#scrub').press('End')
    const box = await p.locator('.deck').boundingBox()
    const x = box.x + box.width / 2,
      y = box.y + box.height / 2
    await p.mouse.move(x, y)
    await p.mouse.down()
    await p.mouse.move(x - 88, y, { steps: 5 })
    await p.mouse.up()
    assert.match(await p.locator('.arrows span').textContent(), /02/)
    await p.emulateMedia({ reducedMotion: 'reduce' })
    await p.waitForFunction(() => document.getElementById('play').disabled)
    assert.equal(await p.locator('.motion').evaluate((el) => el.getAnimations().length), 0)
    // 通过独立的 HTTPS 来源验证本地草稿，不依赖 file: 的浏览器存储策略。
    const d = await browser.newPage({ viewport: { width: 390, height: 844 } })
    watch(d)
    await d.route('https://draft.test/**', (route) => {
      const name = new URL(route.request().url()).pathname.slice(1)
      if (!/^composer[\w.-]+$/.test(name)) return route.abort()
      return route.fulfill({ path: path.resolve(__dirname, '../skills/prism-ui/assets', name) })
    })
    await d.goto('https://draft.test/composer.html?lang=zh&brief=1')
    const key = 'prism-ui.motion-studio.v1'
    assert.equal(await d.locator('#brief').isVisible(), true)
    assert.equal(d.url(), 'https://draft.test/composer.html?lang=zh')
    await d.locator('#input').fill('私人需求，不要蓝紫和3D，使用粉色收藏按钮')
    await d.locator('#recommend .primary').first().click()
    await d.locator('#apply').click()
    await d.locator('#duration').fill('670')
    await d.locator('#duration').press('Tab')
    const raw = await d.evaluate((k) => localStorage.getItem(k), key)
    assert(raw && !raw.includes('私人需求'))
    assert.equal(JSON.parse(raw).palette, 3)
    await d.reload()
    assert.equal(await d.locator('#draft').getAttribute('data-state'), 'restored')
    assert.equal(await d.locator('#brief').isVisible(), false)
    assert.equal(await d.locator('#duration').inputValue(), '670')
    assert.equal(await d.locator('.love').count(), 1)
    await d.evaluate((k) => localStorage.setItem(k, '{bad'), key)
    await d.locator('#duration').fill('800')
    await d.locator('#duration').press('Tab')
    assert.equal(await d.locator('#draft').getAttribute('data-state'), 'conflict')
    assert.equal(await d.evaluate((k) => localStorage.getItem(k), key), '{bad')
    await d.reload()
    assert.equal(await d.locator('#draft').getAttribute('data-state'), 'invalid')
    await d.addInitScript(() =>
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new Error('disabled')
        },
      }),
    )
    await d.reload()
    assert.equal(await d.locator('#draft').getAttribute('data-state'), 'blocked')
    await d.close()
    assert.deepEqual(errors, [])
    console.log('Composer PASS', engine)
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
