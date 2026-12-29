import { chromium } from 'playwright'
const url = process.argv[2]
const root = process.argv[3]
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1536, height: 900 }, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36' })
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 })
await page.waitForTimeout(4500)
await page.evaluate(async () => {
  const step = window.innerHeight
  for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)) }
  window.scrollTo(0, 0); await document.fonts.ready
})
await page.waitForTimeout(800)
const out = await page.evaluate((root) => {
  const roots = [...document.querySelectorAll(root)].filter((el) => {
    const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1
  })
  const lines = []
  const walk = (el, depth) => {
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el)
    if (r.width < 1 || r.height < 1) return
    const txt = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').slice(0, 40)
    lines.push(`${'  '.repeat(depth)}${el.tagName.toLowerCase()}.${(el.className || '').toString().slice(0, 28)} [${Math.round(r.x)},${Math.round(r.y + scrollY)},${Math.round(r.width)}x${Math.round(r.height)}] fs${cs.fontSize} lh${cs.lineHeight} fw${cs.fontWeight} ${cs.fontFamily.split(',')[0]} ${txt ? '«' + txt + '»' : ''}`)
    for (const child of el.children) walk(child, depth + 1)
  }
  roots.slice(0, 2).forEach((r) => walk(r, 0))
  return lines.join('\n')
}, root)
console.log(out)
await browser.close()
