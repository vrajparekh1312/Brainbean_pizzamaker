import { chromium } from 'playwright'
const url = process.argv[2]
const selectors = process.argv[3].split('|')
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1536, height: 900 }, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36' })
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 })
await page.waitForTimeout(4500)
await page.evaluate(async () => {
  const step = window.innerHeight
  for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)) }
  window.scrollTo(0, 0); await document.fonts.ready
})
await page.waitForTimeout(1000)
const data = await page.evaluate((selectors) => {
  const res = {}
  for (const sel of selectors) {
    const el = document.querySelector(sel)
    if (!el) { res[sel] = null; continue }
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el)
    res[sel] = {
      rect: [Math.round(r.x), Math.round(r.y + scrollY), Math.round(r.width), Math.round(r.height)],
      pad: cs.padding, mar: cs.margin, gap: cs.gap, bg: cs.backgroundColor, radius: cs.borderRadius,
      ff: cs.fontFamily.split(',')[0], fs: cs.fontSize, fw: cs.fontWeight, lh: cs.lineHeight, ls: cs.letterSpacing,
      ta: cs.textAlign, tt: cs.textTransform, mw: cs.maxWidth, gtc: cs.gridTemplateColumns, disp: cs.display,
    }
  }
  return res
}, selectors)
for (const [k, v] of Object.entries(data)) console.log(k, '=>', v ? JSON.stringify(v) : 'MISSING')
await browser.close()
