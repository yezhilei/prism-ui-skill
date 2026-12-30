// 在完整解压的预览包内断网检查入口、资源和示例，拒绝任何远程请求。
const assert = require('node:assert/strict')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { chromium } = require('playwright-core')
const url = name => pathToFileURL(path.resolve(name)).href
async function smoke() {
  const browser = await chromium.launch({channel:process.env.PRISM_BROWSER || 'msedge'})
  try {
    const ctx = await browser.newContext({ offline:true, viewport:{width:1280,height:850} })
    const page = await ctx.newPage()
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('request', r => {
      if (/^https?:/i.test(r.url())) errors.push(r.url())
    })
    page.setDefaultTimeout(6000)
    await page.goto(url(process.argv[2] || '开始预览.html'))
    await page.locator('#launch').waitFor()
    assert.equal(await page.locator('figure').count(),6)
    for (const width of [320,390,768,1280]) {
      await page.setViewportSize({width,height:850})
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), 'report '+width)
    }
    await page.locator('#launch').click()
    await page.locator('iframe').first().waitFor()
    assert.equal(await page.locator('iframe').count(),3)
    for(let i=0;i<3;i++) {
      const f=page.frameLocator('iframe').nth(i)
      assert.equal(await f.locator('#total').innerText(),'¥1,720')
      assert(await f.locator('img').first().evaluate(async el=>{await el.decode();return el.naturalWidth>0}))
      assert.equal(await f.locator('html').evaluate(el=>getComputedStyle(el).getPropertyValue('--primary').trim()),'#174838')
      await f.locator('#room').selectOption('1')
      assert.equal(await f.locator('#total').innerText(),'¥2,240')
    }
    await page.goto(url('evidence/民宿/0/index.html'))
    await page.locator('#commit').click()
    assert.match(await page.locator('#msg').innerText(),/模拟/)
    assert.deepEqual(errors,[])
    console.log(browser.version(), 'offline launcher, report x4, 3 previews, images, tokens, price and sample transaction PASS')
  } finally {
    await browser.close()
  }
}
smoke().catch(e=>{console.error(e);process.exitCode=1})
