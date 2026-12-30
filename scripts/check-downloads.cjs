// 对照当前包版本，核对下载清单及中文页面中的每一组文件名和校验值。
const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')
const assert = require('node:assert/strict')
const { version } = require('../package.json')
const read = file => fs.readFileSync(path.resolve(__dirname, '..', file))
const html = read('cn/index.html').toString()
const files = [
  'prism-ui-v' + version + '.zip',
  'prism-ui-doubao-' + version + '.zip',
  'prism-ui-zh-' + version + '.txt',
  'prism-ui-skill-' + version + '.tgz',
]
const lines = files.map(name => {
  const digest = createHash('sha256').update(read('downloads/' + name)).digest('hex')
  if (!name.endsWith('.tgz')) {
    const block = html.split('<a download href="../downloads/' + name + '">')
    assert.equal(block.length, 2, name)
    assert.equal(block[1].split('<pre>')[1]?.split('</pre>')[0], digest, 'cn/index.html ' + name)
  }
  return digest + '  ' + name
})
assert.deepEqual(read('downloads/checksums-' + version + '.txt').toString().trim().split(/\r?\n/), lines)
console.log('Verified', version, files.length, 'downloads + cn/index.html')
