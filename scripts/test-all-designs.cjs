// 在浏览器内逐一挂载生成的 HTML，断网、两种语言，检查实际交互状态。
const { chromium } = require('playwright-core')
const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  path = require('node:path')
const url = require('node:url').pathToFileURL(path.resolve('skills/prism-ui/assets/design-review.html')).href
;(async () => {
  const b = await chromium.launch({ channel: process.env.PRISM_BROWSER || 'msedge' })
  try {
    const p = await b.newPage({ offline: true, viewport: { width: 390, height: 800 } })
    const errors = []
    p.on('pageerror', (err) => errors.push(err.message))
    await p.goto(url)
    const rows = await p.evaluate(async () => {
      const results = []
      const host = document.createElement('iframe')
      host.setAttribute('sandbox', 'allow-scripts allow-same-origin')
      host.style.cssText = 'width:390px;height:800px;border:0'
      document.body.replaceChildren(host)
      for (const [i, s] of PrismData.scenes.entries()) {
        for (const lang of [0, 1]) {
          const result = DI.generate(s.name[lang], { lang })
          for (const c of result.options) {
            const html = DI.bundle(c)
            await new Promise((done) => {
              host.onload = done
              host.srcdoc = html
            })
            const doc = host.contentDocument,
              get = (selector) => doc.querySelector(selector)
            const issues = []
            if (doc.documentElement.scrollWidth > 390) issues.push('overflow')
            if (get('#commit')?.disabled) get('#repair').click()
            if (get('#commit')?.disabled) issues.push('unavailable')
            get('#commit')?.click()
            if (!/模拟|Demo/.test(get('#msg')?.textContent)) issues.push('commit')
            get('#commit')?.click()
            if (get('#msg')?.textContent) issues.push('undo')
            results.push({ id: s.id, variant: c.variant, lang, issues })
          }
        }
      }
      return results
    })
    const failures = rows.filter((x) => x.issues.length)
    fs.writeFileSync('evidence/all-pages.json', JSON.stringify({ rows, errors, failures }, null, 2))
    console.log(
      'Mounted',
      rows.length,
      'errors',
      errors.length,
      'failures',
      failures.length,
      failures.slice(0, 5),
    )
    assert.equal(rows.length, 600)
    assert.equal(errors.length + failures.length, 0)
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
