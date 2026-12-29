import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
await mkdir('/home/user/analysis/live', { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: 1536, height: 900 },
  deviceScaleFactor: 1.25,
  userAgent:
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
})
page.on('requestfailed', (r) => console.log('FAILED', r.url().slice(0, 120)))
await page.goto('https://thepizzamaker.com.au/', { waitUntil: 'domcontentloaded', timeout: 90000 })
await page.waitForTimeout(6000)
// scroll through to trigger lazy content
await page.evaluate(async () => {
  const step = window.innerHeight
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y)
    await new Promise((r) => setTimeout(r, 120))
  }
  window.scrollTo(0, 0)
})
await page.waitForTimeout(3000)
await page.evaluate(() => document.fonts.ready)
const h = await page.evaluate(() => document.body.scrollHeight)
console.log('live scrollHeight (css):', h)
await page.screenshot({ path: '/home/user/analysis/live/live-full.png', fullPage: true })
await browser.close()
console.log('saved')
