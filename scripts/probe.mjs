/**
 * Computed-style probe: loads a page, locates elements by their visible text,
 * and dumps geometry + the typography/box properties that matter for the
 * replica. Run against the live site and the replica, then diff the JSON.
 *
 *   node scripts/probe.mjs <url> <outfile>
 */
import { writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const url = process.argv[2] || 'http://localhost:5173/'
const out = process.argv[3] || 'analysis/probe-mine.json'

const TEXTS = [
  'Select Store',
  'ORDER ONLINE',
  'Made Fresh. Made for You.',
  'THE PIZZA MAKER',
  'ORDER FROM PETERSHAM',
  'ORDER FROM WERRIBEE',
  'Top Deals',
  'FEAST DEALS',
  'PIZZA',
  'EXPLORE',
  'PASTA',
  'Why Choose Us',
  'Crafted Fresh Daily',
  'THE PIZZA MAKER SINCE 2013',
  'WHAT OUR CUSTOMERS SAY',
  'CHOOSE YOUR NEAREST STORE',
  'Petersham',
  'Order Online',
  'Get Directions',
  'Quick Links',
  'Our Locations',
  'Opening Hours',
  '© 2026 The Pizza Maker. All Rights Reserved.',
  'DOWNLOAD APP',
]

const PROPS = [
  'fontFamily',
  'fontSize',
  'fontWeight',
  'lineHeight',
  'letterSpacing',
  'color',
  'backgroundColor',
  'textTransform',
  'textAlign',
  'padding',
  'margin',
  'borderRadius',
  'borderTopWidth',
  'borderTopColor',
  'boxShadow',
  'display',
  'gap',
  'gridTemplateColumns',
  'maxWidth',
]

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1536, height: 900 }, deviceScaleFactor: 1 })
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 })
await page.waitForTimeout(5000)
await page.evaluate(async () => {
  const step = window.innerHeight
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y)
    await new Promise((r) => setTimeout(r, 100))
  }
  window.scrollTo(0, 0)
  await document.fonts.ready
})
await page.waitForTimeout(1500)

const data = await page.evaluate(
  ({ TEXTS, PROPS }) => {
    const norm = (s) => s.replace(/\s+/g, ' ').trim().toLowerCase()
    const all = [...document.querySelectorAll('body *')]
    const result = { page: { height: document.body.scrollHeight, width: innerWidth }, probes: {} }

    for (const text of TEXTS) {
      const target = norm(text)
      const visible = (el) => {
        const r = el.getBoundingClientRect()
        if (r.width < 1 || r.height < 1) return false
        const cs = getComputedStyle(el)
        return cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0'
      }
      const candidates = all.filter((el) => norm(el.textContent || '') === target && visible(el))
      if (!candidates.length) {
        result.probes[text] = null
        continue
      }
      // smallest visible element containing exactly the text = the leaf that renders it
      candidates.sort((a, b) => a.getBoundingClientRect().width * a.getBoundingClientRect().height - b.getBoundingClientRect().width * b.getBoundingClientRect().height)
      const el = candidates[0]
      const cs = getComputedStyle(el)
      const r = el.getBoundingClientRect()
      const styles = {}
      for (const p of PROPS) styles[p] = cs[p]
      result.probes[text] = {
        tag: el.tagName.toLowerCase(),
        cls: (el.className || '').toString().slice(0, 120),
        rect: {
          x: +r.x.toFixed(1),
          y: +(r.y + scrollY).toFixed(1),
          w: +r.width.toFixed(1),
          h: +r.height.toFixed(1),
        },
        styles,
      }
    }
    return result
  },
  { TEXTS, PROPS },
)

await writeFile(out, JSON.stringify(data, null, 1))
console.log('wrote', out)
await browser.close()
