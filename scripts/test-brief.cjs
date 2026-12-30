// 每组断言只检查需求明确指定的约束，不把样本命中率当作真实用户准确率。
const assert = require('node:assert/strict')
const plan = require('../skills/prism-ui/assets/composer-rules.js')
const cases = [
  ['金融仪表盘，不要 3D，保留筛选导航', { component: 1, system: 'IBM Carbon' }],
  ['SaaS admin dashboard. No 3D. Use compact tabs.', { component: 1 }],
  ['移动端酒店预订，列表选择日期，不要轮播', { component: 1 }],
  ['A booking calendar for a salon, no swipe gestures', { component: 1 }],
  ['电商网站，想用粉色，不要蓝紫', { palette: 3 }],
  ['Pink store without purple or green', { palette: 3 }],
  ['No pink, use mint for a shop', { palette: 1 }],
  ['避免绿色和橙色，使用紫色', { palette: 0 }],
  ['手机电商，禁止动画', { duration: 0, still: true }],
  ['手机电商，不要动画', { duration: 0, still: true }],
  ['不要 3D 动画，保留导航', { component: 1, still: false }],
  ['No 3D animation, keep navigation', { component: 1, still: false }],
  ['No animation, even on a bold event page', { duration: 0, still: true }],
  ['Mobile photo gallery, reduced motion', { component: 3, still: true, mobile: true }],
  ['avoid motion for this store', { duration: 0 }],
  ['Turn off animations for the dashboard', { duration: 0 }],
  ['关闭所有动效，保留粉色收藏按钮', { duration: 0, component: 2, palette: 3 }],
  ['禁止动效，动画时长 600ms', { duration: 0 }],
  ['明亮的电商网站，不用粉色', { palette: 0 }],
  ['不要轮播和 3D，用收藏按钮', { component: 2 }],
  ['禁止滑动，改用导航', { component: 1 }],
  ['票务活动，禁用3D效果', { component: 1 }],
  ['Avoid carousel and swipe, use navigation', { component: 1 }],
  ['Mobile shop, no favorites or carousel', { component: 1 }],
  ['绿色电商收藏按钮，时长 280ms', { duration: 280, palette: 1, component: 2 }],
  ['Use green with a 0.45s animation', { duration: 450, palette: 1 }],
  ['黑白长文新闻阅读', { palette: 4, name: '编辑出版' }],
  ['高端律师事务所官网，深蓝色，预约咨询', { palette: 5, name: '专业服务' }],
  ['企业知识库，黑白简洁，长文阅读', { palette: 4, name: '知识库' }],
  ['儿童阅读应用，绘本目录和阅读进度', { name: '阅读学习' }],
  ['餐厅菜单，支持点餐和购物车', { name: '餐饮点单', component: 2 }],
  ['Newsroom, monochrome editorial design', { palette: 4, name: 'Editorial' }],
  ['Law firm, navy palette', { palette: 5, name: 'Professional services' }],
  ['Restaurant menu with a cart', { name: 'Dining', component: 2 }],
  ['Portfolio workshop', { name: 'Collection' }],
  ['静态作品集，蓝紫色画廊', { duration: 0, palette: 0, component: 3 }],
  ['不要蓝紫，不要绿色，不要粉色，不要橙色，不要黑白，不要深蓝', { conflict: true }],
  ['No navigation, no gallery, no favorites, no 3d, no swipe', { conflict: true }],
  ['not only purple but also pink', { conflict: false }],
  ['不要动画，保留静态预览', { duration: 0 }],
  ['只使用青绿，不用暖色', { palette: 1 }],
  ['No green. Make it green.', { palette: 0 }],
  ['Use pink, avoid purple and 3D, keep navigation', { palette: 3, component: 1 }],
  ['不要粉色和紫色，使用青绿', { palette: 1 }],
  ['No animation for a mobile shop', { still: true, duration: 0 }],
  ['避免使用动画，蓝紫色作品集', { duration: 0 }],
  ['银行表格，拒绝3D，禁用动画', { duration: 0, component: 1 }],
  ['不要3D、轮播、导航，使用画廊', { component: 3 }],
  ["Don't use purple. Use navy and no animation.", { palette: 5, duration: 0 }],
  ['Do not use 3D, use a gallery instead', { component: 3 }],
  ['Never use green. Use pink.', { palette: 3 }],
  ['无3D，保留导航', { component: 1 }],
  ['不要3D也不要动画，保留收藏', { component: 2, still: true }],
  ['no purple or animations, keep the favorite button', { component: 2, still: true }],
  ['避免橙色和动效，用深蓝', { palette: 5, duration: 0 }],
  ['不要蓝紫用粉色，减少动画', { palette: 3, duration: 0 }],
  ['no 3D animation and no carousel, use navigation', { component: 1, still: false }],
  ['避免使用黑白，选择蓝色', { palette: 5 }],
  ['no black and white, monochrome design', { palette: 0 }],
  ['手机电商禁止使用轮播以及动画，想要绿色收藏按钮', { palette: 1, component: 2, duration: 0 }],
]
let failed = 0
for (const [brief, expected] of cases) {
  const p = plan(brief, /[一-龥]/.test(brief) ? 'zh' : 'en')
  for (const [k, v] of Object.entries(expected))
    if (p[k] !== v) {
      console.error(brief, k, p[k], 'expected', v)
      failed++
      break
    }
}
console.log('Brief cases', cases.length, 'failed', failed)
assert.equal(failed, 0)
