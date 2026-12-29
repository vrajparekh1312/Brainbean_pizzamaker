/**
 * Functional smoke test for the replica's interactive pieces.
 *   node scripts/functional.mjs
 * Exits non-zero if an assertion fails.
 */
import { chromium } from 'playwright'

const URL = process.env.APP_URL || 'http://localhost:5173/'
const results = []
const check = (name, pass, detail = '') => {
  results.push({ name, pass, detail })
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`)
}

const browser = await chromium.launch()

/* ------------------------------- desktop ---------------------------------- */
{
  const page = await browser.newPage({ viewport: { width: 1536, height: 900 } })
  await page.goto(URL, { waitUntil: 'networkidle' })

  // Header store pill starts on the default label
  const pillBefore = await page.locator('header button', { hasText: /select store|petersham|werribee/i }).first().innerText()
  check('header store pill renders', !!pillBefore, pillBefore.trim())

  // CTA copy before switching
  const ctaBefore = await page.locator('header a', { hasText: /order online/i }).first().innerText()
  check('header CTA renders', /order online/i.test(ctaBefore), ctaBefore.trim())

  // Open store modal
  await page.locator('header button', { hasText: /select store|petersham|werribee/i }).first().click()
  await page.waitForSelector('[role="dialog"][aria-labelledby="store-modal-title"]', { state: 'visible' })
  check('store modal opens', true)

  // Choose the Werribee card then continue
  await page.getByRole('button', { name: /werribee/i }).first().click()
  await page.getByRole('button', { name: /continue to store/i }).click()
  await page.waitForTimeout(1200)

  const modalHidden = await page.locator('[role="dialog"][aria-labelledby="store-modal-title"]').isHidden()
  check('store modal closes after continue', modalHidden)

  const pillAfter = (await page.locator('header button').first().innerText()).trim()
  check('header pill reflects the chosen store', /werribee/i.test(pillAfter), pillAfter)

  const heroCopy = await page.locator('main section').first().innerText()
  check('hero copy swaps to the chosen store', /werribee/i.test(heroCopy))

  const stored = await page.evaluate(() => window.localStorage.getItem('tpm_selected_store'))
  check('selection persists to localStorage', stored === 'werribee', String(stored))

  // Reload keeps the selection
  await page.reload({ waitUntil: 'networkidle' })
  const pillPersisted = (await page.locator('header button').first().innerText()).trim()
  check('selection survives reload', /werribee/i.test(pillPersisted), pillPersisted)

  // Deep link overrides the stored value
  await page.goto(`${URL}?store=petersham`, { waitUntil: 'networkidle' })
  const pillDeepLink = (await page.locator('header button').first().innerText()).trim()
  check('?store= deep link selects that store', /petersham/i.test(pillDeepLink), pillDeepLink)

  // Floating app widget
  await page.getByRole('button', { name: /toggle download app window/i }).click()
  await page.waitForTimeout(400)
  const widgetOpen = await page.locator('[role="dialog"][aria-label="Download the app"]').evaluate((el) => getComputedStyle(el).visibility)
  check('download-app popup opens', widgetOpen === 'visible', widgetOpen)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(400)
  const widgetClosed = await page.locator('[role="dialog"][aria-label="Download the app"]').evaluate((el) => getComputedStyle(el).visibility)
  check('download-app popup closes on Escape', widgetClosed === 'hidden', widgetClosed)

  // Video is actually playing
  const videoState = await page.evaluate(async () => {
    const v = document.querySelector('video')
    if (!v) return null
    v.scrollIntoView({ block: 'center' })
    await new Promise((r) => setTimeout(r, 2500))
    return { paused: v.paused, currentTime: v.currentTime, readyState: v.readyState, w: v.videoWidth }
  })
  check('hero-section video autoplays', !!videoState && !videoState.paused && videoState.currentTime > 0, JSON.stringify(videoState))

  // Marquee animation is running
  const marquee = await page.evaluate(() => {
    // CSS Modules scopes @keyframes names, so match on the prefix.
    const track = [...document.querySelectorAll('div')].find((el) =>
      /smoothMarquee/.test(getComputedStyle(el).animationName),
    )
    if (!track) return null
    const cs = getComputedStyle(track)
    return `${cs.animationDuration} ${cs.animationIterationCount}`
  })
  check('review marquee animates', marquee === '35s infinite', String(marquee))

  await page.close()
}

/* ------------------------------- mobile ----------------------------------- */
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  await page.goto(URL, { waitUntil: 'networkidle' })

  const burger = page.locator('header button[aria-controls="mobile-navigation"]')
  check('mobile burger button exists', await burger.isVisible())
  await burger.click()
  await page.waitForTimeout(500)
  const drawerVisible = await page.locator('#mobile-navigation').isVisible()
  check('mobile drawer opens', drawerVisible)

  const locked = await page.evaluate(() => document.body.classList.contains('is-locked'))
  check('body scroll locks while the drawer is open', locked)

  await page.keyboard.press('Escape')
  await page.waitForTimeout(500)
  check('mobile drawer closes on Escape', await page.locator('#mobile-navigation').isHidden())

  const horizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  check('no horizontal overflow at 390px', horizontalOverflow <= 0, `${horizontalOverflow}px`)

  await page.close()
}

await browser.close()
const failed = results.filter((r) => !r.pass)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
process.exit(failed.length ? 1 : 0)
