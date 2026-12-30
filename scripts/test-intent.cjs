// 双语任务与约束交叉，结果按原句逐项保存
const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict')
const plan = require(path.resolve(process.argv[2] || 'skills/prism-ui/assets/composer-rules.js'))
const tasks = [
  ['Travel', '移动端民宿预订', 'mobile hotel booking'],
  ['Retail', '电商商城', 'retail shop'],
  ['Finance', '金融仪表盘', 'finance dashboard'],
  ['Learning', '在线课程', 'learning course'],
  ['Professional services', '律师事务所', 'law firm'],
  ['Dining', '餐厅点餐', 'restaurant'],
  ['Knowledge base', '企业知识库', 'knowledge base'],
  ['Workspace', '团队协作', 'team collaboration'],
  ['Events', '活动门票', 'event ticket'],
  ['Editorial', '新闻杂志', 'news magazine'],
]
const specs = [
  ['先用绿色，改成粉色', 'first green, switch to pink', { palette: 3 }],
  ['先用粉色，改成绿色', 'start pink then change to green', { palette: 1 }],
  [
    '粉色为主，绿色只用于成功提示',
    'primary pink, green only for success',
    { palette: 3, successPalette: 1 },
  ],
  ['绿色为主，成功提示用粉色', 'green primary, pink success message', { palette: 1, successPalette: 3 }],
  ['禁止蓝色', 'no blue', { blocked: [0, 5] }],
  ['不要超过 200ms 的动效', 'animation at most 200ms', { max: 200 }],
  ['动画至少 0.7 秒', 'motion at least 0.7 seconds', { min: 700 }],
  [
    '距离开售还有 30 秒，点击展示票根',
    'sale starts in 30 seconds, show a ticket on tap',
    { business: true },
  ],
  ['不要轮播，改用日历选日期', 'no carousel, use a date picker', { control: 'date', no: 4 }],
  [
    '必须使用纯黑背景，禁止任何黑色背景',
    'must use black background, no black background',
    { conflict: true },
  ],
  ['深蓝色，不要紫色', 'navy, no purple', { palette: 5 }],
  ['动画时长 300 毫秒，倒计时 10 秒', '300ms animation, 10s countdown', { duration: 300 }],
  ['不要 3D 动画，保留导航', 'no 3D animation, keep navigation', { no: 0, still: false }],
  ['不要任何动画', 'no animations', { still: true }],
  [
    '不要绿色，成功提示用橙色，主色粉色',
    'no green, orange for success, primary pink',
    { palette: 3, successPalette: 2 },
  ],
  ['使用轮播，不要日历', 'use carousel, no calendar', { component: 4 }],
  ['三秒后刷新，动效 180ms', 'refresh after 3 seconds, motion 180ms', { duration: 180 }],
  ['不超过 90ms 的动效', 'animation at most 90ms', { max: 90 }],
  ['动效至少 500ms，不超过 150ms', 'motion at least 500ms, at most 150ms', { conflict: true }],
  ['使用深蓝色，仅禁用轮播', 'use navy, only disable carousel', { palette: 5, no: 4 }],
]
const rows = []
for (const [name, zh, en] of tasks)
  for (const [a, b, expected] of specs) {
    let pair = []
    for (const [task, desc] of [
      [zh, a],
      [en, b],
    ]) {
      const brief = task + ', ' + desc,
        p = plan(brief, 'en')
      const fails = Object.keys(expected).filter((k) => {
        const e = expected[k]
        if (k === 'business')
          return (
            p.duration !==
            plan(task + ', ' + desc.slice(desc.lastIndexOf(desc.includes('，') ? '，' : ',') + 1), 'en')
              .duration
          )
        if (k === 'no') return p.component === e
        if (k === 'blocked')
          return e.includes(p.palette) || !e.every((i) => p.excluded.palettes.includes(i))
        if (k === 'max') return p.duration > e
        if (k === 'min') return p.duration < e
        return p[k] !== e
      })
      if (!expected.conflict && p.conflict) fails.push('unexpected conflict')
      const top = p.topTasks || [p.name]
      const out = {
        brief,
        expected,
        task: name,
        choice: p.name,
        top,
        first: p.name === name,
        covered: top.includes(name),
        fails,
        values: [p.palette, p.successPalette, p.duration, p.component, p.control, p.conflict],
      }
      pair.push(out)
      rows.push(out)
    }
    for (const r of pair)
      r.same =
        pair[0].choice === pair[1].choice &&
        JSON.stringify(pair[0].values) === JSON.stringify(pair[1].values)
  }
const count = (f) => rows.filter(f).length
const report = {
  samples: rows.length,
  violations: count((r) => r.fails.length),
  first: count((r) => r.first),
  top3: count((r) => r.covered),
  samePairs: count((r) => r.same) / 2,
  conflicts: count((r) => r.expected.conflict && !r.fails.length),
  expectedConflicts: count((r) => r.expected.conflict),
}
console.log(report)
if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify({ report, rows }, null, 2))
if (report.violations) {
  console.log(
    rows
      .filter((r) => r.fails.length)
      .slice(0, 3)
      .map((r) => [r.brief, r.fails, r.values]),
  )
  process.exitCode = 1
}
