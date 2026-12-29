import { writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'
const url = process.argv[2]
const out = process.argv[3]
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1536, height: 900 }, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36' })
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 })
await page.waitForTimeout(5000)
await page.evaluate(async () => {
  const step = window.innerHeight
  for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)) }
  window.scrollTo(0, 0); await document.fonts.ready
})
await page.waitForTimeout(1200)
const data = await page.evaluate(() => {
  const out = []
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect()
    if (r.width < 1100 || r.height < 90) continue
    const cs = getComputedStyle(el)
    if (cs.position === 'fixed' || cs.position === 'absolute') continue
    out.push({
      tag: el.tagName.toLowerCase(),
      cls: (el.className || '').toString().slice(0, 60),
      y: Math.round(r.y + scrollY),
      h: Math.round(r.height),
      w: Math.round(r.width),
      pad: cs.padding,
      mar: cs.margin,
      bg: cs.backgroundColor,
      lh: cs.lineHeight,
      ff: cs.fontFamily.split(',')[0],
    })
  }
  return { height: document.body.scrollHeight, out }
})
await writeFile(out, JSON.stringify(data, null, 0))
console.log('page height', data.height, 'blocks', data.out.length)
await browser.close()
