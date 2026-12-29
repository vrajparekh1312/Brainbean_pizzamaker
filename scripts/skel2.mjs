import { chromium } from 'playwright'
const url = process.argv[2], width = +process.argv[3]
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width, height: 900 }, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36' })
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 })
await page.waitForTimeout(4500)
await page.evaluate(async () => {
  const step = window.innerHeight
  for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 70)) }
  window.scrollTo(0, 0); await document.fonts.ready
})
await page.waitForTimeout(600)
const out = await page.evaluate((width) => {
  const lines = []
  for (const el of document.querySelectorAll('section, footer, main > *, body > div')) {
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el)
    if (r.width < width * 0.8 || r.height < 80) continue
    lines.push(`${Math.round(r.y + scrollY)} h${Math.round(r.height)} ${el.tagName.toLowerCase()}.${(el.className || '').toString().slice(0, 30)} bg${cs.backgroundColor} pad[${cs.padding}]`)
  }
  return { h: document.body.scrollHeight, lines }
}, width)
console.log('page', out.h)
console.log(out.lines.join('\n'))
await browser.close()
