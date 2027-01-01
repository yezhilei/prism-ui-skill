globalThis.prismLicense =
  'MIT License\n\nCopyright (c) 2026 yezhilei\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and\nassociated documentation files (the "Software"), to deal in the Software without restriction, including\nwithout limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the\nfollowing conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial\nportions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT\nLIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO\nEVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER\nIN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE\nUSE OR OTHER DEALINGS IN THE SOFTWARE.\n'
;('use strict')
globalThis.diCSS = `
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:15px/var(--leading) var(--body);overflow-wrap:anywhere}main{max-width:1140px;margin:auto;padding:0 clamp(15px,4vw,54px) 24px}button,input,select{font:inherit;min-height:44px;max-width:100%;background:var(--surface);color:var(--text);border:1px solid var(--line);border-radius:var(--radius);padding:8px 10px;cursor:pointer}input,select{width:100%;min-width:0}button{transition:background-color var(--ms),transform var(--ms)}button:active{transform:translateY(1px)}:focus-visible{outline:3px solid var(--focus);outline-offset:3px}button.go,button[aria-pressed=true]{border-color:var(--accent,transparent);background:var(--primary);color:var(--on)}.go{width:100%;font-weight:650;margin-top:12px}.go:hover{background:var(--hover)}.go:active{background:var(--active)}button:disabled{background:var(--muted);color:var(--bg);cursor:not-allowed}header,.pair,.bar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}header{min-height:60px}header b{font:600 14px Georgia;letter-spacing:3px}header button{background:none;border:none;color:var(--muted);font-size:12px}small,label,.meta,footer{color:var(--muted);font-size:13px}label{display:block;min-width:0}label>*{margin-top:4px;font-size:15px}h1,h2,p{margin:0}h1{font:var(--weight) clamp(24px,7vw,var(--size))/1.17 var(--display);letter-spacing:-.03em;margin:6px 0}h2{font-size:17px}strong,.big{font:500 26px/1.2 var(--number);font-variant-numeric:tabular-nums}.big{font-size:clamp(42px,8vw,70px);letter-spacing:-.04em}.photo{width:100%;height:clamp(115px,36vw,356px);display:block;object-fit:cover;object-position:center 55%;border-radius:var(--radius)}.b .photo{height:clamp(168px,49vw,480px);margin-bottom:12px}.c .photo{height:88px;width:88px}.b .image{position:relative}.b .stamp{position:absolute;left:12px;bottom:12px;padding:6px 12px;background:var(--bg);border-radius:var(--radius);font-size:12px}.block{margin-top:var(--gap);min-width:0}.sheet{background:var(--surface);padding:var(--gap);border-radius:var(--radius);margin-top:var(--gap)}.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,142px),1fr));gap:10px}.fee,.rules,footer,.row{border-top:1px solid var(--line);padding-top:12px;margin-top:12px}.tools{display:flex;gap:7px;flex-wrap:wrap}.tools button{flex:1}.error{color:var(--dangerText,var(--danger));font-size:14px}.ok{color:var(--successText,var(--success))}.kicker{text-transform:uppercase;font:600 11px/1.6 var(--body);letter-spacing:.14em;color:var(--muted)}[hidden]{display:none!important}.sheet label+label{margin-top:10px}.fields label+label{margin-top:0}.link{background:none;border:0;text-decoration:underline}.meter{height:7px;background:var(--line);margin:14px 0}.meter i{display:block;height:100%;background:var(--accent,var(--primary))}.row{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}.row>*{min-width:0}.row input{width:auto;min-height:18px;accent-color:var(--accent,var(--primary))}.summary{padding:16px 0}.summary span{display:block}.lead{margin-bottom:12px}.cell{min-width:0}.a .title{margin-top:12px}
@media(min-width:720px){header{min-height:85px}.grid{display:grid;grid-template-columns:1.15fr 1fr;gap:36px;align-items:start}.ledger .grid{grid-template-columns:1fr 1.45fr}.single .grid{max-width:700px;margin:auto;display:block}.single header,.single footer{max-width:700px;margin:auto}.single footer{margin-top:24px}.b .photo{height:440px}.grid .cell>.block:first-child,.grid .cell>.sheet:first-child{margin-top:0}h1{font-size:calc(var(--size)*1.35)}}
.g3 .cell{padding-left:14px;border-left:2px solid var(--line)}.g4 h1{border-block:2px solid var(--primary);padding:10px 0}.g5 .sheet{border:1px solid var(--line);border-radius:18px}.m1 h1{font-size:calc(var(--size)*1.22)}.m2 strong{font-family:monospace}.m3 .kicker{border-block-end:1px solid var(--line);padding:8px 0}.m4 .block{margin-top:32px}.m5 h1{font-weight:800}.m6 .sheet{padding:10px}.m7 .photo{object-position:70% center}.m8 .block{padding-inline-start:14px;border-inline-start:4px solid var(--primary)}.m9 h1{text-align:center}.a .photo{height:clamp(90px,28vw,220px)}
 @media(max-width:719px){.a header,.b header,.c header{min-height:48px}.photo{object-position:70% 60%}.block{margin-top:12px}.c .title{flex:1}.b .photo{height:clamp(133px,42vw,220px)}.b .stamp{font-size:11px}.b .title{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.b .title .kicker{display:none}.b .title h1{font-size:22px}.fields{grid-template-columns:repeat(2,minmax(0,1fr))}.fields input{font-size:clamp(12px,3.6vw,15px);padding:4px}.fee,.rules{margin-top:8px;padding-top:8px}}
 .week,.seats,.allocation,.stages,.proof,.ticket,.product,.ticks,.letter{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:16px 0;flex-wrap:wrap}.week button{flex:1;padding:6px 2px}.week small{color:inherit}.stage{border-top:4px solid var(--primary);border-radius:50%;margin:18px auto;text-align:center;padding:9px 0;letter-spacing:4px;font-size:11px}.seats{max-width:320px;margin:16px auto;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.seats i{font:17px var(--number);background:var(--surface);border:1px solid var(--line);text-align:center;padding:11px 0;border-radius:12px 12px 3px 3px;border-bottom-width:4px}.seats .busy{color:var(--dangerText,var(--danger));border-style:dashed}.seats .chosen,.letter,.ticket,.product{background:var(--primary);color:var(--on)}.ring{padding:15px;background:conic-gradient(var(--primary) var(--used),var(--line) 0);border-radius:100%}.ring span{width:clamp(72px,16vw,126px);aspect-ratio:1;display:grid;place-items:center;background:var(--bg);border-radius:100%;font:600 24px var(--number)}.allocation{justify-content:space-evenly;border-block:1px solid var(--line);padding-block:18px}.proof{background:var(--surface);border-block:1px dashed var(--line);padding:24px 15px;box-shadow:0 8px 0 -4px var(--line)}.letter,.ticket,.product{padding:22px;border-radius:var(--radius)}.letter{font:62px var(--display)}.letter span{font:16px var(--number)}.stages span{flex:1;border-top:4px solid var(--line);padding-top:8px}.stages span.ready{border-color:var(--accent,var(--primary))}.ticks i{flex:1;min-width:1px;background:var(--accent,var(--primary))}.path{color:var(--accent,var(--primary));background-size:16px 16px;background-image:radial-gradient(var(--line) .75px,transparent 1px)}.sheet{overflow-wrap:anywhere}input:invalid{border-color:var(--dangerText,var(--danger))}.a .cell>.photo{margin-top:10px;object-position:center}.wide-price{font:500 25px var(--number)}
.compact{display:flex;gap:15px;align-items:center}.compact .photo{width:28%;height:100px;object-position:71% center}.compact .title{flex:1;margin:0}.compact h1{margin-block:6px}.strip{border-block:1px solid var(--line);padding:14px 0;margin:14px 0}.calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;margin:12px 0 0}.calendar button{padding:6px 0 2px;border-color:transparent;font:18px/1.25 var(--number)}.calendar button small,.calendar span{color:inherit;font:12px/1.4 var(--body)}.calendar span{display:block}.calendar button.between{border-color:var(--accent,var(--primary))}.calendar button:disabled{background:var(--surface);color:var(--dangerText,var(--danger));text-decoration:line-through}.c .sheet:has(#total){background:var(--primary);color:var(--on);padding:20px 18px}.c .sheet:has(#total) .meta{color:inherit}.c .sheet:has(#total) .fee{border:none;padding:0;margin:0}.c .sheet:has(#total) .rules{border-color:currentColor;border-top-style:dashed}.c #total{font:normal clamp(40px,11vw,62px) var(--number)}.c .photo{object-position:75% center}.b .stamp{letter-spacing:1px}.c .sheet:has(#total) .fee{align-items:end}.b .image .photo{object-position:68% center}
@media(max-width:420px){.compact .photo{height:80px}.compact h1{font-size:23px}.compact .kicker{font-size:10px}.strip{padding:9px 0;margin:10px 0}.calendar button{font-size:16px}.calendar small{font-size:11px}}
.drop{display:block;padding:14px;border:1px dashed var(--line);border-radius:var(--radius);margin:16px 0}
.drop input{display:block;padding:6px;margin-top:10px;font-size:13px}
.compare{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:20px 0}
.compare img,.empty{display:grid;place-items:center;width:100%;aspect-ratio:1;object-fit:contain;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);margin:6px 0;font:600 14px var(--number)}
.jpeg{display:block;padding:16px;text-align:center;color:var(--accent,var(--primary));font-weight:bold}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}button:active{transform:none}}
`
globalThis.renderIdea = function ({ c, item, art }) {
  let l = c.lang,
    v = c.variant,
    root = document.querySelector('main'),
    q = (s) => root.querySelector(s),
    t = (z, e) => (Array.isArray(z) ? z[l] : l ? e : z)
  const fmt = (n) => '¥' + n.toLocaleString('en-US'),
    esc = (s) => String(s).replace(/[&<>"']/g, (k) => '&#' + k.charCodeAt(0) + ';')
  let a = 0,
    count = 2,
    done = false,
    fail = false
  const iso = (offset) => {
    const now = new Date()
    return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() + offset))
      .toISOString()
      .slice(0, 10)
  }
  const nightsRequested = c.intent?.nights ?? 2
  let adults = c.intent?.adults ?? 2
  let start = iso(1),
    end = iso(nightsRequested + 1),
    sold = iso(Math.max(5, nightsRequested + 1))
  const preferred = c.intent?.weekday
  const forbiddenDay = (date) => c.intent?.excludedDays?.includes(new Date(date).getUTCDay())
  let nextDay = preferred == null ? 1 : (preferred - new Date(iso(0)).getUTCDay() + 7) % 7 || 7
  if (item.type === 'slot') {
    while (nextDay <= 7 && forbiddenDay(iso(nextDay))) nextDay++
    start = iso(nextDay)
  }
  const frame = (head, left, right) => {
    root.className =
      'abc'[v] + ' ' + c.structure + ' g' + (+c.style.slice(1) % 6) + ' m' + Math.floor(+c.style.slice(1) / 6)
    root.innerHTML =
      '<header><b>' +
      head +
      '</b><button id="language">' +
      t('English ↗', '简体中文 ↗') +
      '</button></header><div class="grid"><div class="cell">' +
      left +
      '</div><div class="cell">' +
      right +
      '</div></div><footer>' +
      t(
        '交互示例 · 数据仅在当前页面生效，不会提交真实订单。',
        'Interactive demo · Local sample data only. No real transaction.',
      ) +
      '</footer>'
    q('#language').onclick = () => {
      l = 1 - l
      document.documentElement.lang = l ? 'en' : 'zh-CN'
      draw()
      q('#language').focus()
    }
  }
  const picture = art ? '<img class="photo" alt="' + t(item.name) + '" src="' + art + '">' : ''
  function stay() {
    const rate = c.intent?.nightly ?? item.price
    const heading =
      '<div class="title"><div class="kicker">01 &nbsp; / &nbsp; VELA RETREAT</div><h1>' +
      t(item.name) +
      '</h1><small>' +
      t('雾湖东岸 · 整栋 · 按晚计价', 'East shore · Whole cabin · Per night') +
      '</small></div>'
    const strip =
      '<div class="strip"><div class="pair"><b>' +
      t('未来七天', 'Next seven days') +
      '</b><small>' +
      t('选择入住日', 'Pick arrival') +
      '</small></div><div class="calendar">' +
      Array.from({ length: 7 }, (_, i) => {
        const date = iso(i + 1),
          day = new Date(date).getUTCDay()
        return (
          '<button aria-label="' +
          date +
          '" data-start="' +
          date +
          '" ' +
          (date === sold ? 'disabled' : '') +
          '><small>' +
          t('日一二三四五六'[day], ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'][day]) +
          '</small><br>' +
          date.slice(-2) +
          '<span>' +
          (date === sold ? '×' : '·') +
          '</span></button>'
        )
      }).join('') +
      '</div></div>'
    const shortcuts =
      v === 0
        ? '<div class="tools block"><button data-days="2">' +
          t('两晚', '2 nights') +
          '</button><button data-days="3">' +
          t('三晚', '3 nights') +
          '</button></div>'
        : ''
    const dates =
      '<div class="block"><label>' +
      t('成人人数', 'Adults') +
      '<select id="adults">' +
      Array.from(
        { length: 12 },
        (_, i) =>
          '<option value="' +
          (i + 1) +
          '" ' +
          (adults === i + 1 ? 'selected' : '') +
          '>' +
          (i + 1) +
          t(' 位成人', i ? ' adults' : ' adult') +
          '</option>',
      ).join('') +
      '</select></label><div class="fields"><label>' +
      t('入住', 'Arrival') +
      '<input id="start" type="date" min="' +
      iso(0) +
      '" value="' +
      start +
      '"></label><label>' +
      t('离店', 'Departure') +
      '<input id="end" type="date" min="' +
      iso(1) +
      '" value="' +
      end +
      '"></label></div><div class="pair"><small>' +
      t('满房日 ', 'Sold out ') +
      sold +
      '</small><button class="link" id="repair">' +
      t('找可订日期', 'Find open dates') +
      '</button></div></div>'
    const terms =
      '<div class="rules"><b>' +
      t('提前 48 小时免费取消', 'Free cancellation up to 48h before arrival') +
      '</b><p class="meta">' +
      t('之后取消收取首晚房费。', 'Later cancellations cost one night.') +
      '</p></div>'
    const rooms =
      '<div class="block"><label>' +
      t('房型', 'Room') +
      '<select id="room">' +
      item.items
        .map(
          (x, i) =>
            '<option value="' +
            i +
            '" ' +
            (i === a ? 'selected' : '') +
            '>' +
            t(x) +
            ' · ' +
            fmt(rate + i * 260) +
            t(' / 晚', ' / night') +
            '</option>',
        )
        .join('') +
      '</select></label></div>'
    const total =
      '<div class="pair fee"><div><b>' +
      t('住宿总价', 'Total') +
      '</b><p class="meta" id="nights"></p></div><strong id="total" class="' +
      (v === 2 ? 'big' : '') +
      '"></strong></div>'
    const submit = '<div id="msg" role="status"></div><button id="commit" class="go"></button>'
    if (v === 0)
      frame(
        'VELA',
        '<div class="compact">' + picture + heading + '</div>' + strip + shortcuts + dates,
        rooms + total + terms + submit,
      )
    if (v === 1)
      frame(
        'VELA',
        '<div class="image">' +
          picture +
          '<span class="stamp">' +
          t('湖景 · 独享露台', 'Lake view · Private deck') +
          '</span></div>' +
          heading,
        rooms + dates + total + terms + submit,
      )
    if (v === 2)
      frame(
        'VELA',
        '<div class="pair">' + heading + picture + '</div><div class="sheet">' + total + terms + '</div>',
        dates + rooms + submit,
      )
    function update() {
      for (const b of root.querySelectorAll('[data-start]')) {
        b.setAttribute('aria-pressed', b.dataset.start === start)
        b.classList.toggle(
          'between',
          b.dataset.start > start && b.dataset.start < end && b.dataset.start !== sold,
        )
      }
      const n = (Date.parse(end) - Date.parse(start)) / 86400000,
        busy = start <= sold && end > sold
      const bad = !(n > 0) || n > 30 || start < iso(0) || busy
      for (const btn of root.querySelectorAll('[data-days]'))
        btn.setAttribute('aria-pressed', Number(btn.dataset.days) === n)
      q('#nights').textContent =
        n > 0
          ? adults +
            t(' 人 · ', adults === 1 ? ' guest · ' : ' guests · ') +
            n +
            t(' 晚 × ', n === 1 ? ' night × ' : ' nights × ') +
            fmt(rate + a * 260)
          : '—'
      q('#total').textContent = bad ? '—' : fmt(n * (rate + a * 260))
      q('#msg').className = bad ? 'error' : 'ok'
      q('#msg').textContent = bad
        ? busy
          ? t('所选时段已满，请更换日期。', 'Sold out. Choose new dates.')
          : t('请检查日期，仅可入住 1–30 晚。', 'Check dates. Choose 1–30 nights.')
        : done
          ? t('模拟预订完成，未扣款。', 'Demo reservation complete. No charge.')
          : ''
      q('#commit').disabled = bad
      q('#commit').textContent = done ? t('撤回试订', 'Undo demo') : t('试订此房　→', 'Preview booking →')
    }
    for (const k of ['start', 'end', 'room', 'adults'])
      q('#' + k).oninput = () => {
        start = q('#start').value
        end = q('#end').value
        adults = +q('#adults').value
        a = +q('#room').value
        done = false
        update()
      }
    for (const b of root.querySelectorAll('[data-start]'))
      b.onclick = () => {
        const n = Math.max(1, (Date.parse(end) - Date.parse(start)) / 86400000) || 2
        q('#start').value = b.dataset.start
        q('#end').value = new Date(Date.parse(b.dataset.start) + 86400000 * n).toISOString().slice(0, 10)
        q('#start').oninput()
      }
    for (const btn of root.querySelectorAll('[data-days]'))
      btn.onclick = () => {
        if (!start) return
        q('#end').value = new Date(Date.parse(start) + 86400000 * Number(btn.dataset.days))
          .toISOString()
          .slice(0, 10)
        q('#end').oninput()
      }
    q('#commit').onclick = () => {
      done = !done
      update()
    }
    q('#repair').onclick = () => {
      const offset = Math.max(5, nightsRequested + 1) + 1
      q('#start').value = iso(offset)
      q('#end').value = iso(offset + nightsRequested)
      q('#start').oninput()
    }
    update()
  }
  function other() {
    const k = item.type,
      items = item.items.map((x) => t(x)),
      j = item.index % 10,
      mode = v === 1,
      unit = item.unit
    let fields = '',
      error = '',
      sum = '',
      label = '',
      help = '',
      status = '',
      summary = '',
      extras = ''
    const initial = {
      audit: 0,
      read: '',
      report: '',
      seat: 1,
      rate: 5,
      route: 0,
      plan: 0,
      budget: 35,
      slot: c.intent?.slot ?? 1,
      cart: 1,
    }
    if (state === null) state = initial[k]
    const num = +state
    const cost = item.price + a * 15
    const input = (type, title, attrs = '') =>
      '<label>' +
      title +
      '<input id="value" type="' +
      type +
      '" ' +
      attrs +
      ' value="' +
      esc(state) +
      '"></label>'
    const choice = (n, s, off = false) =>
      '<button data-n="' +
      n +
      '" aria-pressed="' +
      (n === num) +
      '" ' +
      (off ? 'disabled' : '') +
      '>' +
      s +
      '</button>'
    const fieldList = () =>
      '<div class="tools">' +
      items
        .map((x, i) => '<button data-a="' + i + '" aria-pressed="' + (i === a) + '">' + x + '</button>')
        .join('') +
      '</div>'
    const choose = mode
      ? fieldList()
      : '<label>' +
        t(item.action) +
        '<select id="topic">' +
        items
          .map((x, i) => '<option value="' + i + '" ' + (a === i ? 'selected' : '') + '>' + x + '</option>')
          .join('') +
        '</select></label>'
    let recovery = initial[k]
    switch (k) {
      case 'slot': {
        const time = ['09:30', '11:00', '14:30']
        fields =
          '<label>' +
          t('日期', 'Day') +
          '<input id="day" type="date" min="' +
          iso(0) +
          '" value="' +
          start +
          '"></label><div class="tools block">' +
          time
            .map((x, i) =>
              choice(i, x, c.intent?.period === 'am' ? i === 2 : c.intent?.period === 'pm' ? i !== 2 : false),
            )
            .join('') +
          '</div>'
        sum = time[num]
        label = start
          ? start +
            ' · ' +
            new Intl.DateTimeFormat(l ? 'en-US' : 'zh-CN', { weekday: 'long', timeZone: 'UTC' }).format(
              new Date(start),
            )
          : '—'
        recovery = c.intent?.period === 'pm' ? 2 : 1
        status =
          c.intent?.period === 'pm'
            ? t('仅下午开放', 'Afternoons only')
            : t('09:30 已约满', '09:30 occupied') +
              (c.intent?.period === 'am' ? t(' · 仅上午', ' · Mornings only') : '')
        error =
          !num ||
          start < iso(0) ||
          forbiddenDay(start) ||
          (c.intent?.period === 'am' && num === 2) ||
          (c.intent?.period === 'pm' && num !== 2)
            ? t('没有可用时段', 'Slot unavailable')
            : ''
        break
      }
      case 'cart':
        fields =
          input('number', t('数量', 'Quantity'), 'min="1" max="5"') +
          '<div class="tools block">' +
          choice(Math.max(1, num - 1), '−') +
          choice(num + 1, '+') +
          '</div>'
        sum = fmt(cost * num)
        label = fmt(cost) + ' × ' + num
        status = t('剩余 5 件', '5 in stock')
        error =
          num < 1 || num > 5 || !Number.isInteger(num)
            ? t('库存不足或数量无效', 'Insufficient stock or invalid quantity')
            : ''
        break
      case 'seat':
        fields =
          '<div class="tools">' +
          [0, 1, 2, 3, 4, 5].map((i) => choice(i, 'AB'[a] + (i + 1) + (i === 3 ? ' ×' : ''))).join('') +
          '</div>'
        sum = 'AB'[a] + (num + 1)
        label = fmt(cost)
        status = t('× 已占用', '× Taken')
        error = num === 3 ? t('已有人选择', 'Already occupied') : ''
        break
      case 'audit':
        fields =
          '<div class="row"><b>#' +
          (1700 + item.index + a) +
          '</b><span>' +
          t('经办 · 林', 'Owner · Lin') +
          '</span></div><div class="tools block">' +
          choice(0, t('凭证缺失', 'Missing')) +
          choice(1, t('补充凭证', 'Attach proof')) +
          '</div>'
        sum = num ? '1 / 1' : '0 / 1'
        label = t('必需凭证', 'Required documents')
        error = num ? '' : t('请补全凭证后复核', 'Add required evidence')
        recovery = 1
        break
      case 'budget': {
        const cap = 120 + j * 20
        fields = input('number', t('计划分配', 'Allocate') + ' · ' + unit, 'min=0 max="' + cap + '"')
        sum = unit === '¥' ? fmt(cap - num) : cap - num + ' ' + unit
        label = t('剩余额度', 'Available') + ' / ' + cap
        extras =
          '<div class="meter"><i style="width:' +
          Math.min(100, Math.max(0, (num / cap) * 100)) +
          '%"></i></div>'
        error = num <= 0 || num > cap ? t('超出额度或金额为空', 'Allocation outside limit') : ''
        break
      }
      case 'read': {
        const descriptions = [
          [
            '沿河旧仓库改成了共享工作室，入口保留装卸用的月台。',
            'The river warehouse retains its loading platform as an entrance.',
          ],
          [
            '先创建空白项目，再导入一个示例并保存副本。',
            'Create a blank project, import a sample and save a copy.',
          ],
          [
            '对照条目版本与来源，按关键词查找相关章节。',
            'Check edition and source. Find sections by keyword.',
          ],
          ['小鹿沿着溪流，追着一片落叶向前走。', 'A fawn follows a fallen leaf downstream.'],
          ['将食材分份，依次拌匀，留出一份装盘。', 'Portion the ingredients and mix, reserving a garnish.'],
          [
            '日出前的十分钟，雾气把远处的轮廓分成三层。',
            'Ten minutes before sunrise, mist splits the horizon into layers.',
          ],
          [
            '旧照片背面写着一行铅笔字，年代仍待考。',
            'A pencilled caption survives. Its date remains uncertain.',
          ],
          ['研究比较了两个样区，并记录季节变化。', 'A comparison of two sites tracks seasonal differences.'],
          ['沿路标到第一个岔口，左侧是观景平台。', 'At the first marked fork, the overlook is on the left.'],
          [
            '按型号查阅示意图，再核对面板上的指示标识。',
            'Match the diagram to the model and check its indicators.',
          ],
        ]
        fields = input('search', t('在目录中检索', 'Find a title'))
        const matches = items.filter((x) => x.toLowerCase().includes(String(state).toLowerCase()))
        error = !matches.length ? t('没有匹配条目', 'No results') : ''
        sum = matches.length + ' / 2'
        label = t('匹配条目', 'Matches')
        summary = error ? '' : t(descriptions[j])
        status = matches.join(' · ')
        break
      }
      case 'plan':
        fields =
          '<div class="tools">' +
          [0, 1, 2]
            .map((i) =>
              choice(
                i,
                i === 0 ? t('未开始', 'To do') : i === 1 ? t('进行中', 'Doing') : t('已复核', 'Reviewed'),
              ),
            )
            .join('') +
          '</div>'
        sum = num * 50 + '%'
        label = t('准备进度', 'Readiness')
        extras = '<div class="meter"><i style="width:' + num * 50 + '%"></i></div>'
        error = num === 2 ? '' : t('请先标记为已复核', 'Mark as reviewed first')
        recovery = 2
        break
      case 'report':
        fields =
          input('text', t('问题描述', 'Describe issue'), 'maxlength="80"') +
          '<div class="tools block">' +
          [0, 1]
            .map(
              (i) =>
                '<button data-zone="' +
                i +
                '" aria-pressed="' +
                (zone === i) +
                '">' +
                (i ? t('西区', 'West') : t('东区', 'East')) +
                '</button>',
            )
            .join('') +
          '</div>'
        sum = String(state).trim().length + ' / 80'
        label = t('描述至少四字', 'At least four characters')
        error = String(state).trim().length < 4 ? t('描述不完整', 'Incomplete description') : ''
        recovery = t('示例现场需要复核', 'Sample location requires review')
        break
      case 'rate': {
        const max = [1500, 120, 900, 10, 64, 100, 100, 90, 1200, 150][j]
        fields =
          input('number', t('设定值', 'Setting') + ' · ' + unit, 'min=1 max="' + max + '"') +
          '<input aria-label="' +
          t('调节', 'Adjust') +
          '" type="range" id="level" min="1" max="' +
          max +
          '" value="' +
          num +
          '">'
        sum = num + ' ' + unit
        label = t('上限', 'Limit') + ' ' + max + ' ' + unit
        error = num > max || num < 1 ? t('超出范围', 'Out of range') : ''
        recovery = Math.round(max / 2)
        extras =
          '<div class="meter"><i style="width:' +
          Math.max(0, Math.min(100, (num / max) * 100)) +
          '%"></i></div>'
        break
      }
      case 'route':
        fields =
          '<div class="tools">' +
          choice(0, t('经广场', 'Via plaza')) +
          choice(1, t('经隧道', 'Via tunnel')) +
          choice(2, t('沿岸', 'Waterfront')) +
          '</div>'
        sum = cost + num * 7 + ' min'
        label = items[a] + ' → ' + t('终点', 'End')
        status = t('隧道封闭', 'Tunnel closed')
        error = num === 1 ? status : ''
        break
    }
    // 让关键状态本身成为视觉中心。图形外仍提供完整文本。
    const stamp = '<span class="mark">' + String(item.index + 1).padStart(2, '0') + '</span>'
    const detail = () => {
      if (k === 'cart')
        return (
          picture ||
          '<div class="product"><span>' + items[a] + '</span><strong>' + fmt(cost) + '</strong></div>'
        )
      if (k === 'slot')
        return (
          '<div class="week">' +
          Array.from({ length: 5 }, (_, i) => (preferred == null ? i + 1 : nextDay + i))
            .map(
              (i) =>
                '<button data-date="' +
                i +
                '" ' +
                (forbiddenDay(iso(i)) ? 'disabled ' : '') +
                'aria-pressed="' +
                (start === iso(i)) +
                '"><small>' +
                ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'][new Date(iso(i)).getUTCDay()] +
                '</small><br>' +
                iso(i).slice(-2) +
                '</button>',
            )
            .join('') +
          '</div>'
        )
      if (k === 'seat')
        return (
          '<div class="stage">' +
          t('前方', 'FRONT') +
          '</div><div class="seats">' +
          Array.from(
            { length: 6 },
            (_, i) =>
              '<i class="' +
              (num === i ? 'chosen' : i === 3 ? 'busy' : '') +
              '">' +
              (i === 3 ? '×' : i + 1) +
              '</i>',
          ).join('') +
          '</div>'
        )
      if (k === 'budget') {
        const cap = 120 + j * 20
        return (
          '<div class="allocation"><div class="ring" style="--used:' +
          Math.max(0, Math.min(100, (num / cap) * 100)) +
          '%"><span>' +
          Math.round((num / cap) * 100) +
          '%</span></div><div><div class="kicker">' +
          t('可用总量', 'Capacity') +
          '</div><strong>' +
          cap +
          ' ' +
          unit +
          '</strong><p>' +
          items[a] +
          ' · ' +
          num +
          '</p></div></div>'
        )
      }
      if (k === 'audit')
        return (
          '<div class="proof"><b>' +
          t('审核单', 'CASE') +
          ' / ' +
          (1700 + item.index + a) +
          '</b><span>' +
          items[a] +
          '</span><span class="' +
          (num ? 'ok' : 'error') +
          '">' +
          (num ? t('已附凭证', 'Attached') : t('待补件', 'Incomplete')) +
          '</span></div>'
        )
      if (k === 'read')
        return '<div class="letter">' + items[a].slice(0, 1) + '<span>0' + (a + 1) + ' / 02</span></div>'
      if (k === 'plan')
        return (
          '<div class="stages">' +
          [t('准备', 'Start'), t('进行', 'Work'), t('复核', 'Check')]
            .map(
              (s, i) =>
                '<span class="' +
                (num >= i ? 'ready' : '') +
                '">' +
                (num > i ? '✓' : '0' + (i + 1)) +
                ' ' +
                s +
                '</span>',
            )
            .join('') +
          '</div>'
        )
      if (k === 'report')
        return (
          '<div class="ticket"><b>' +
          t('本地草稿', 'DRAFT') +
          '</b><span>' +
          items[a] +
          ' · ' +
          (zone ? t('西区', 'West') : t('东区', 'East')) +
          '</span></div>'
        )
      if (k === 'rate')
        return (
          '<div class="ticks">' +
          Array.from({ length: 30 }, (_, i) => '<i style="height:' + (i % 5 ? 16 : 38) + 'px"></i>').join(
            '',
          ) +
          '</div>'
        )
      if (k === 'route')
        return (
          '<div class="path"><svg viewBox="0 0 300 88" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="5" d="' +
          ['M14 68H96L130 34H280', 'M14 68H140L196 12H280', 'M14 68L60 22H120L154 56H280'][num] +
          '"/><circle cx="14" cy="68" r="9" fill="currentColor"/></svg></div>'
        )
      return stamp
    }
    const visual = detail()
    const brand =
      ['STUDIO', 'MARKET', 'TICKET', 'AUDIT', 'ALLOCATE', 'EDITION', 'BOARD', 'CIVIC', 'TOOLS', 'ROUTES'][
        Math.floor(item.index / 10)
      ] +
      ' / ' +
      String(item.index + 1).padStart(2, '0')
    const title =
      '<div class="kicker">' +
      t(item.domain) +
      '　/　' +
      t(item.audience) +
      '</div><h1>' +
      t(item.name) +
      '</h1><div class="meta">' +
      t(item.fields) +
      '<br>' +
      t(item.priority) +
      '</div>'
    const data =
      '<div class="sheet"><div class="kicker">' +
      items[a] +
      '</div><strong class="big" id="stat">' +
      sum +
      '</strong><div>' +
      label +
      '</div>' +
      extras +
      '<p>' +
      summary +
      '</p></div>'
    const controls =
      '<div class="block">' +
      choose +
      '</div><div class="block">' +
      fields +
      '<p class="meta">' +
      status +
      '</p></div>'
    const res =
      '<div role="status" id="msg" class="' +
      (error ? 'error' : 'ok') +
      '">' +
      (error || (done ? t('已在本页模拟完成', 'Demo complete') : '')) +
      '</div><button class="link" id="repair" ' +
      (!error ? 'hidden' : '') +
      '>' +
      t(item.recovery) +
      '</button><button id="commit" class="go" ' +
      (error ? 'disabled' : '') +
      '>' +
      (done ? t('撤销', 'Undo') : t(item.action) + ' →') +
      '</button>'
    const artBlock =
      picture ||
      '<div class="sheet"><div class="kicker">' +
        t('对照', 'Comparison') +
        '</div>' +
        items
          .map(
            (x, i) =>
              '<div class="row"><b>' +
              x +
              '</b><span>' +
              (k === 'cart' || k === 'seat' ? fmt(item.price + i * 15) : '0' + (i + 1)) +
              '</span></div>',
          )
          .join('') +
        '</div>'
    if (v === 0) frame(brand, title + visual + controls, data + res)
    if (v === 1) frame(brand, artBlock + title + (picture ? '' : visual), controls + data + res)
    if (v === 2) frame(brand, title + data + visual, '<div class="sheet">' + controls + res + '</div>')
    for (const button of root.querySelectorAll('[data-date]'))
      button.onclick = () => {
        const id = button.dataset.date
        start = iso(+id)
        done = false
        draw()
        q('[data-date="' + id + '"]').focus()
      }
    const on = (s, fn) => {
      if (q(s))
        q(s).oninput = (e) => {
          const x = e.target.selectionStart
          fn(e.target.value)
          done = false
          draw()
          q(s).focus({ preventScroll: true })
          if (x != null && ['text', 'search'].includes(q(s).type)) q(s).setSelectionRange(x, x)
        }
    }
    on('#value', (v) => {
      state = v
      if (k === 'read') {
        const i = items.findIndex((x) => x.toLowerCase().includes(v.toLowerCase()))
        if (i >= 0) a = i
      }
    })
    on('#level', (v) => (state = v))
    on('#day', (v) => (start = v))
    on('#topic', (v) => (a = +v))
    for (const key of ['a', 'n', 'zone'])
      for (const btn of root.querySelectorAll('[data-' + key + ']'))
        btn.onclick = () => {
          const x = +btn.dataset[key]
          if (key === 'a') a = x
          else if (key === 'n') state = x
          else zone = x
          done = false
          draw()
          ;(q('[data-' + key + '="' + x + '"]') || q('#commit')).focus()
        }
    q('#commit').onclick = () => {
      done = !done
      draw()
      q('#commit').focus()
    }
    q('#repair').onclick = () => {
      state = recovery
      start = iso(nextDay)
      draw()
      q('#commit').focus()
    }
  }
  let state = null,
    zone = 0
  // 在本地画布重新编码。只保留当前打开的文件，导出项目不包含照片和文件名。
  let sourceImage = null,
    resultImage = null,
    busy = false,
    serial = 0,
    imageError = '',
    inputBytes = 0
  const releaseImage = () => {
    if (resultImage) URL.revokeObjectURL(resultImage.url)
    resultImage = null
    busy = false
    serial++
  }
  const format = c.intent?.format || 'jpeg',
    mime = 'image/' + format
  const formatName = format.toUpperCase()
  async function shrink() {
    const id = ++serial
    busy = true
    done = false
    imageError = ''
    draw()
    const limit = Number(state) * 1024
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    try {
      let scale = Math.min(1, 3000 / Math.max(sourceImage.naturalWidth, sourceImage.naturalHeight))
      for (let round = 0; round < 12; round++) {
        canvas.width = Math.max(1, Math.floor(sourceImage.naturalWidth * scale))
        canvas.height = Math.max(1, Math.floor(sourceImage.naturalHeight * scale))
        if (format === 'jpeg') {
          ctx.fillStyle = '#fff'
          ctx.fillRect(0, 0, canvas.width, canvas.height)
        }
        ctx.drawImage(sourceImage, 0, 0, canvas.width, canvas.height)
        let best = null,
          lo = 0.32,
          hi = 0.97
        for (let n = 0; n < 7; n++) {
          const quality = n === 0 ? lo : n === 1 ? hi : (lo + hi) / 2
          const blob = await new Promise((resolve) => canvas.toBlob(resolve, mime, quality))
          if (id !== serial) return
          if (!blob || blob.type !== mime) {
            imageError = 'unsupported'
            return
          }
          if (blob.size <= limit) {
            best = blob
            lo = quality
            if (format === 'png' || quality >= 0.97) break
          } else {
            if (n === 0) break
            hi = quality
          }
        }
        if (best) {
          resultImage = {
            url: URL.createObjectURL(best),
            bytes: best.size,
            w: canvas.width,
            h: canvas.height,
          }
          done = true
          break
        }
        scale *= 0.7
      }
      if (!resultImage) imageError = 'limit'
    } catch {
      if (id === serial) imageError = 'encode'
    } finally {
      if (id === serial) {
        busy = false
        draw()
        ;(q('#save-photo') || q('#value')).focus()
      }
    }
  }
  function pictureLab() {
    const initial = c.intent?.kb || 200
    if (state === null) state = initial
    const valid = Number.isInteger(+state) && +state >= 1 && +state <= 8192
    const fmtSize = (n) => (n / 1024).toFixed(1) + ' KB'
    const title =
      '<div class="kicker">LOCAL / ' +
      formatName +
      '</div><h1>' +
      t('图片压缩', 'Compress a photo') +
      '</h1><p class="meta">' +
      t(
        '本机处理 · 输入不超过 20 MiB、3200 万像素。' +
          (format === 'jpeg' ? 'JPEG 透明处填白。' : formatName + ' 保留透明通道。') +
          '为满足大小上限可能缩小尺寸。',
        'Local only · 20 MiB and 32 MP max. ' +
          (format === 'jpeg' ? 'JPEG on white.' : formatName + ' retains alpha.') +
          ' May downscale.',
      ) +
      '</p>'
    const file =
      '<label class="drop">' +
      t('选择一张图片', 'Choose an image') +
      '<input id="source" type="file" accept="image/jpeg,image/png,image/webp"></label>'
    const controls =
      '<label>' +
      t('目标上限 · KB', 'Target limit · KB') +
      '<input id="value" type="number" step="1" min="1" max="8192" value="' +
      esc(state) +
      '"></label>'
    const preview =
      '<div class="compare">' +
      [sourceImage, resultImage]
        .map(
          (img, i) =>
            '<div><div class="kicker">' +
            (i ? t('压缩后', 'After') : t('原图', 'Before')) +
            '</div>' +
            (img
              ? '<img alt="' +
                (i ? t('输出', 'Output') : t('原图', 'Original')) +
                '" src="' +
                esc(i ? img.url : img.src) +
                '"><b>' +
                fmtSize(i ? img.bytes : inputBytes) +
                '</b><br><small>' +
                (i ? img.w : img.naturalWidth) +
                ' × ' +
                (i ? img.h : img.naturalHeight) +
                '</small>'
              : '<div class="empty">' + (i && valid ? '≤ ' + state + ' KB' : '—') + '</div>') +
            '</div>',
        )
        .join('') +
      '</div>'
    const error = !valid
      ? t('请输入 1 到 8192 之间的整数', 'Enter a whole number from 1 to 8192')
      : imageError === 'unsupported'
        ? t(
            '浏览器无法导出 ' + formatName + '，请改用 PNG 或换浏览器。',
            'Cannot encode ' + formatName + ' here. Select PNG in the brief or switch browsers.',
          )
        : imageError === 'file'
          ? t(
              '文件类型、像素或大小不支持，请换一张图。',
              'Choose another image under 20 MB and 32 megapixels.',
            )
          : imageError
            ? t(
                '无法编码到目标大小，试试更大的上限。',
                'Encoding failed. Increase the limit or choose another file.',
              )
            : ''
    const actions =
      '<div id="msg" role="status" class="' +
      (error ? 'error' : 'ok') +
      '">' +
      (error ||
        (busy
          ? t('正在处理…', 'Processing…')
          : resultImage
            ? t('已生成，可下载', 'Ready to download')
            : done
              ? t('模拟完成，请选图进行实际处理。', 'Demo complete. Choose a file to encode.')
              : '')) +
      '</div><button id="repair" class="link" ' +
      (error ? '' : 'hidden') +
      '>' +
      t('恢复建议值', 'Reset target') +
      '</button><button class="go" id="commit" ' +
      (error || busy ? 'disabled' : '') +
      '>' +
      (done ? t('撤销', 'Undo') : sourceImage ? t('压缩图片', 'Compress') : t('模拟流程', 'Run demo')) +
      '</button>' +
      (resultImage
        ? '<a class="jpeg" id="save-photo" download="prism.' +
          (format === 'jpeg' ? 'jpg' : format) +
          '" href="' +
          resultImage.url +
          '">' +
          t('下载 ', 'Download ') +
          formatName +
          ' ↓</a>'
        : '')
    const stat =
      '<div class="sheet"><div class="kicker">' +
      t('目标大小', 'Target') +
      '</div><strong class="big" id="stat">' +
      (valid ? state + ' KB' : '—') +
      '</strong></div>'
    if (v === 0) frame('PRISM / 01', title + file + controls, preview + actions)
    if (v === 1) frame('PRISM / 02', preview + file, title + controls + actions)
    if (v === 2) frame('PRISM / 03', title + stat + controls, file + preview + actions)
    q('#value').oninput = (e) => {
      state = e.target.value
      releaseImage()
      done = false
      imageError = ''
      draw()
      q('#value').focus({ preventScroll: true })
    }
    q('#source').onchange = async (e) => {
      const f = e.target.files[0]
      if (!f) return
      releaseImage()
      const id = serial
      if (sourceImage) URL.revokeObjectURL(sourceImage.src)
      sourceImage = null
      done = false
      imageError = ''
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type) || f.size > 20 * 1024 * 1024) {
        imageError = 'file'
        draw()
        return
      }
      const img = new Image()
      img.src = URL.createObjectURL(f)
      try {
        await img.decode()
        if (id !== serial) {
          URL.revokeObjectURL(img.src)
          return
        }
        if (!img.naturalWidth || img.naturalWidth * img.naturalHeight > 32000000) throw Error('dimensions')
        sourceImage = img
        inputBytes = f.size
      } catch {
        URL.revokeObjectURL(img.src)
        if (id !== serial) return
        imageError = 'file'
      }
      draw()
      q('#value').focus({ preventScroll: true })
    }
    q('#repair').onclick = () => {
      releaseImage()
      state = initial
      imageError = ''
      done = false
      draw()
      q('#value').focus()
    }
    q('#commit').onclick = () => {
      if (sourceImage && !done) {
        shrink()
        return
      }
      releaseImage()
      done = !done
      draw()
      q('#commit').focus()
    }
  }

  // 仅演示三晚的排班约束。人员与资格均为虚构数据。
  const shifts = [0, 1, 2],
    team = ['Lin', 'Nora', 'Alex', 'Sam']
  const skills = [[0, 1], [0], [1], [0, 1]]
  const need = [0, 1, 0]
  let assignments = [0, 2, 1],
    selected = 0
  function roster() {
    const level = [t('资格 A', 'Skill A'), t('资格 B', 'Skill B')]
    const errors = assignments.map((who, i) =>
      who < 0
        ? t('缺岗', 'Vacant')
        : !skills[who].includes(need[i])
          ? t('缺少指定资格', 'Missing qualification')
          : i > 0 && assignments[i - 1] === who
            ? t('不能连续两晚值班', 'No consecutive nights')
            : '',
    )
    const problems = errors.filter(Boolean).length
    const title =
      '<div class="kicker">NIGHT SHIFT　/　03</div><h1>' +
      t('夜班排班', 'Night coverage') +
      '</h1><p class="meta">' +
      t(
        '模拟人员与岗位资格。每晚一人，不能连排两晚。',
        'Sample staff and qualifications. One per night, no consecutive nights.',
      ) +
      '</p>'
    const summary =
      '<div class="sheet"><div class="kicker">' +
      t('有效夜班', 'Covered nights') +
      '</div><strong class="big">' +
      (3 - problems) +
      ' / 3</strong><div class="meter"><i style="width:' +
      ((3 - problems) * 100) / 3 +
      '%"></i></div></div>'
    const people =
      '<h2>' +
      t('人员与资格', 'Staff & skills') +
      '</h2>' +
      team
        .map(
          (name, i) =>
            '<div class="row"><b>' +
            name +
            '</b><span>' +
            skills[i].map((n) => level[n]).join(' · ') +
            '</span></div>',
        )
        .join('')
    const pick =
      v === 1
        ? '<div class="tools">' +
          team
            .map(
              (name, i) =>
                '<button data-person="' +
                i +
                '" aria-pressed="' +
                (selected === i) +
                '">' +
                name +
                '</button>',
            )
            .join('') +
          '</div>'
        : ''
    const form = shifts
      .map((i) => {
        const id = 'shift-' + i,
          who = assignments[i]
        return (
          '<div class="block"><label for="' +
          id +
          '">' +
          iso(i + 1) +
          ' · ' +
          level[need[i]] +
          '</label><select id="' +
          id +
          '" aria-describedby="state-' +
          i +
          '" aria-invalid="' +
          !!errors[i] +
          '">' +
          [-1, 0, 1, 2, 3]
            .map(
              (n) =>
                '<option value="' +
                n +
                '" ' +
                (n === who ? 'selected' : '') +
                '>' +
                (team[n] || t('待安排', 'Unassigned')) +
                '</option>',
            )
            .join('') +
          '</select>' +
          (v === 1
            ? '<button class="link" data-assign="' +
              i +
              '">' +
              t('安排 ', 'Assign ') +
              team[selected] +
              ' · ' +
              iso(i + 1) +
              '</button>'
            : '') +
          '<small id="state-' +
          i +
          '" class="' +
          (errors[i] ? 'error' : 'ok') +
          '">' +
          (errors[i] || t('资格匹配', 'Eligible')) +
          '</small></div>'
        )
      })
      .join('')
    const actions =
      '<p role="status" id="msg" class="' +
      (problems ? 'error' : 'ok') +
      '">' +
      (problems
        ? errors.filter(Boolean).join(' · ')
        : done
          ? t('模拟排班已确认，未实际派班。', 'Demo confirmed. No shifts sent.')
          : t('可确认 · 仅供演示', 'Ready · Demo only')) +
      '</p><button id="repair" class="link">' +
      t('自动修复冲突', 'Repair conflicts') +
      '</button><button class="go" id="commit" ' +
      (problems ? 'disabled' : '') +
      '>' +
      (done ? t('撤回', 'Undo') : t('确认示例排班', 'Confirm demo roster')) +
      '</button>'
    if (v === 0) frame('SHIFT / A', title + form, summary + actions + people)
    if (v === 1) frame('SHIFT / B', title + people + pick, form + actions)
    if (v === 2) frame('SHIFT / C', summary + title + actions, form + people)
    function refresh(id) {
      done = false
      draw()
      q(id).focus()
    }
    for (const i of shifts) {
      q('#shift-' + i).onchange = (e) => {
        assignments[i] = Number(e.target.value)
        refresh('#shift-' + i)
      }
      if (v === 1)
        q('[data-assign="' + i + '"]').onclick = () => {
          assignments[i] = selected
          refresh('#shift-' + i)
        }
    }
    for (const b of root.querySelectorAll('[data-person]'))
      b.onclick = () => {
        selected = Number(b.dataset.person)
        draw()
        q('[data-person="' + selected + '"]').focus()
      }
    q('#repair').onclick = () => {
      for (const i of shifts) {
        const eligible = (n) => skills[n]?.includes(need[i]) && n !== assignments[i - 1]
        if (!eligible(assignments[i]))
          assignments[i] = team.findIndex((_, n) => eligible(n) && n !== assignments[i + 1])
        if (assignments[i] < 0) assignments[i] = team.findIndex((_, n) => eligible(n))
      }
      refresh('#commit')
    }
    q('#commit').onclick = () => {
      if (!problems) {
        done = !done
        draw()
        q('#commit').focus()
      }
    }
  }
  function draw() {
    if (item.id === 'roster') return roster()
    item.id === 'image' ? pictureLab() : item.type === 'stay' ? stay() : other()
  }
  draw()
}
