/**
 * Screenshot harness — captures the replica at the reference capture width
 * (1536 CSS px) plus tablet/mobile widths, and reports console errors.
 *
 *   node scripts/shoot.mjs [--full] [--widths=1536,768,390]
 */
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'

const args = process.argv.slice(2)
const fullOnly = args.includes('--full')
const widthArg = args.find((arg) => arg.startsWith('--widths='))
const widths = widthArg ? widthArg.split('=')[1].split(',').map(Number) : [1536]
const outDir = 'screenshots'
const url = process.env.SHOOT_URL || 'http://localhost:5173/'

await mkdir(outDir, { recursive: true })

const browser = await chromium.launch()
const messages = []

for (const width of widths) {
  const height = width === 1536 ? 900 : width === 768 ? 1024 : 844
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1.25,
    reducedMotion: 'no-preference',
  })
  const page = await context.newPage()

  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') {
      messages.push(`[${width}] ${msg.type()}: ${msg.text()}`)
    }
  })
  page.on('pageerror', (err) => messages.push(`[${width}] pageerror: ${err.message}`))
  page.on('requestfailed', (req) =>
    messages.push(`[${width}] requestfailed: ${req.url()} — ${req.failure()?.errorText}`),
  )

  await page.goto(url, { waitUntil: 'networkidle' })
  // Freeze animations at a deterministic point and wait for fonts + images.
  await page.evaluate(async () => {
    await document.fonts.ready
    document.querySelectorAll('img').forEach((img) => {
      img.loading = 'eager'
    })
    window.scrollTo(0, document.body.scrollHeight)
  })
  await page.waitForTimeout(1200)
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(600)

  const file = `${outDir}/desktop-${width}.png`
  await page.screenshot({ path: file, fullPage: true })
  console.log(`saved ${file}`)

  if (!fullOnly) {
    // Hover states for the review folder
    await context.close()
    continue
  }
  await context.close()
}

await browser.close()
if (messages.length) {
  console.log('\n--- console / network issues ---')
  messages.forEach((message) => console.log(message))
} else {
  console.log('\nNo console errors, page errors or failed requests.')
}
