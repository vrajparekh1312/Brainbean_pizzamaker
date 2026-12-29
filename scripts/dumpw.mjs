import { chromium } from 'playwright'
const url = process.argv[2], width = +process.argv[3], root = process.argv[4], depth = +(process.argv[5] || 4)
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width, height: 900 }, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36' })
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 })
await page.waitForTimeout(3500)
await page.evaluate(() => document.fonts.ready)
const out = await page.evaluate(({ root, depth }) => {
  const els = [...document.querySelectorAll(root)].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1 })
  const lines = []
  const walk = (el, d) => {
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el)
    if (r.width < 1 || r.height < 1) return
    const txt = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').slice(0, 30)
    lines.push(`${'  '.repeat(d)}${el.tagName.toLowerCase()}.${(el.className || '').toString().slice(0, 26)} [${Math.round(r.x)},${Math.round(r.y + scrollY)},${Math.round(r.width)}x${Math.round(r.height)}] ${cs.position} bg${cs.backgroundColor} ${txt ? '«' + txt + '»' : ''}`)
    if (d < depth) for (const c of el.children) walk(c, d + 1)
  }
  els.slice(0, 2).forEach((e) => walk(e, 0))
  return lines.join('\n')
}, { root, depth })
console.log(out)
await browser.close()
