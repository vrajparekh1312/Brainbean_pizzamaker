import { chromium } from 'playwright'
const FONTS = {
  Kaushan: '/node_modules/@fontsource/kaushan-script/files/kaushan-script-latin-400-normal.woff2',
  Yellowtail: '/node_modules/@fontsource/yellowtail/files/yellowtail-latin-400-normal.woff2',
  Norican: '/node_modules/@fontsource/norican/files/norican-latin-400-normal.woff2',
  Pacifico: '/node_modules/@fontsource/pacifico/files/pacifico-latin-400-normal.woff2',
  Caveat700: '/node_modules/@fontsource/caveat/files/caveat-latin-700-normal.woff2',
}
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1600, height: 500 }, deviceScaleFactor: 1 })
await page.goto('http://localhost:5173/fonttest.html')
const faces = Object.entries(FONTS)
  .map(([name, url]) => `@font-face{font-family:${name};src:url(${url});font-display:block}`)
  .join('\n')
await page.setContent(`<html><head><style>${faces}
body{background:#000;margin:0}
span{white-space:nowrap;font-size:100px;color:#fff;line-height:1.5;display:inline-block}
</style></head><body>
${Object.keys(FONTS).map((f) => `<div><span data-font="${f}" style="font-family:${f}">Made Fresh. Made for You.</span></div>`).join('')}
${Object.keys(FONTS).map((f) => `<div><span data-video data-font="${f}" style="font-family:${f}">Crafted Fresh Daily</span></div>`).join('')}
</body></html>`)
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(500)
const loaded = await page.evaluate(() => [...document.fonts].map((f) => `${f.family} ${f.status}`))
console.log('faces:', loaded.join(', '))
const widths = await page.evaluate(() => {
  const out = {}
  document.querySelectorAll('span').forEach((s) => {
    out[(s.hasAttribute('data-video') ? 'video:' : 'hero:') + s.dataset.font] = +s.getBoundingClientRect().width.toFixed(1)
  })
  return out
})
console.log(JSON.stringify(widths, null, 1))
console.log('size to hit hero width 204:')
for (const [k, v] of Object.entries(widths)) if (k.startsWith('hero:')) console.log('  ', k.slice(5).padEnd(10), (204 / v * 100).toFixed(2))
console.log('size to hit video width 187.2:')
for (const [k, v] of Object.entries(widths)) if (k.startsWith('video:')) console.log('  ', k.slice(6).padEnd(10), (187.2 / v * 100).toFixed(2))
await browser.close()
