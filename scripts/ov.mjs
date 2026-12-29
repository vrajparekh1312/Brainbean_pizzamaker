import { chromium } from 'playwright'
const browser = await chromium.launch()
for (const [name,url,sel] of [['live','https://thepizzamaker.com.au/','.l2-overlay'],['mine','http://localhost:5173/','section:nth-of-type(2) article div:nth-of-type(2)']]) {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } })
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 })
  await page.waitForTimeout(3500)
  const r = await page.evaluate((sel) => { const el = document.querySelector(sel); if(!el) return null; const cs = getComputedStyle(el); return { bgImage: cs.backgroundImage.slice(0,200), bg: cs.backgroundColor, mix: cs.mixBlendMode, opacity: cs.opacity } }, sel)
  console.log(name, JSON.stringify(r))
  await page.close()
}
await browser.close()
