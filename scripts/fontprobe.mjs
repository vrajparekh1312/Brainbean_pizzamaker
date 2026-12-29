import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1536, height: 900 }, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' })
const reqs = []
page.on('response', (r) => { if (/\.(woff2?|ttf|otf)/.test(r.url())) reqs.push(`${r.status()} ${r.url().slice(0,140)}`) })
await page.goto('https://thepizzamaker.com.au/', { waitUntil: 'domcontentloaded', timeout: 90000 })
await page.waitForTimeout(6000)
const faces = await page.evaluate(() => [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.style} ${f.status}`))
console.log('FONT FACES LOADED:'); console.log([...new Set(faces)].join('\n'))
console.log('\nFONT REQUESTS:'); console.log(reqs.join('\n'))
await browser.close()
