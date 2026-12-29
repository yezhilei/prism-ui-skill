// 只监听本机，供预览及本地回归测试使用。
const path = require('node:path'),
  { spawn } = require('node:child_process')
const fs = require('node:fs'),
  root = path.resolve(__dirname, '..')
const server = require('node:http').createServer((req, res) => {
  const name = req.url.split('?')[0].replace(/\/$/, '/index.html')
  const file = path.resolve(root, '.' + (name === '/' ? '/index.html' : name))
  if (!file.startsWith(root + path.sep) || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
    res.writeHead(404)
    res.end()
    return
  }
  const type = {
    js: 'text/javascript',
    html: 'text/html',
    css: 'text/css',
    svg: 'image/svg+xml',
    png: 'image/png',
    webp: 'image/webp',
    jpg: 'image/jpeg',
    txt: 'text/plain;charset=utf-8',
    zip: 'application/zip',
    tgz: 'application/gzip',
    mp4: 'video/mp4',
  }[path.extname(file).slice(1)]
  res.setHeader('Content-Type', type || 'application/octet-stream')
  fs.createReadStream(file).pipe(res)
})

const check = process.argv[2]
server.listen(check ? 0 : 8178, '127.0.0.1', () => {
  const base = 'http://127.0.0.1:' + server.address().port + '/'
  console.log(base)
  if (check) {
    if (!['test-premium', 'check-demos'].includes(check)) throw Error('Unknown suite')
    const child = spawn(process.execPath, [path.join(__dirname, check + '.cjs'), base], {
      stdio: 'inherit',
    })
    child.on('exit', (code) => {
      server.close()
      process.exitCode = code ?? 1
    })
  }
})
