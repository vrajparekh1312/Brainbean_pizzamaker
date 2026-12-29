import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'
const targets = [
  { name: 'mine', url: 'http://localhost:5173/' },
  { name: 'live', url: 'https://thepizzamaker.com.au/' },
]
const widths = [1200, 991, 768, 576, 390]
await mkdir('/home/user/analysis/responsive', { recursive: true })
const browser = await chromium.launch()
for (const t of targets) {
  for (const width of widths) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 })
    const page = await ctx.newPage()
    await page.goto(t.url, { waitUntil: 'domcontentloaded', timeout: 90000 })
    await page.waitForTimeout(t.name === 'live' ? 5000 : 1200)
    await page.evaluate(async () => {
      const step = window.innerHeight
      for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)) }
      window.scrollTo(0, 0); await document.fonts.ready
    })
    await page.waitForTimeout(800)
    const h = await page.evaluate(() => document.body.scrollHeight)
    await page.screenshot({ path: `/home/user/analysis/responsive/${t.name}-${width}.png`, fullPage: true })
    console.log(t.name, width, 'height', h)
    await ctx.close()
  }
}
await browser.close()
