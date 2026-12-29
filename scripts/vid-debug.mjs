import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1536, height: 900 } })
const logs=[]; page.on('console', m=>logs.push(m.text()))
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(2500)
const info = await page.evaluate(async () => {
  const v = document.querySelector('video')
  const out = { autoplay: v.autoplay, muted: v.muted, paused: v.paused, readyState: v.readyState, networkState: v.networkState, currentSrc: v.currentSrc, error: v.error && v.error.code, canH264: v.canPlayType('video/mp4; codecs="avc1.42E01E"'), canVP9: v.canPlayType('video/webm; codecs="vp9"') }
  const p = v.play().catch((e) => String(e))
  out.playResult = await p
  await new Promise((r) => setTimeout(r, 1200))
  out.after = { paused: v.paused, t: v.currentTime }
  return out
})
console.log(JSON.stringify(info, null, 1))
console.log(logs.join('\n'))
await browser.close()
