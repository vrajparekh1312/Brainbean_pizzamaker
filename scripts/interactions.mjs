import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'
await mkdir('/home/user/analysis/interactions', { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1536, height: 800 }, deviceScaleFactor: 1 })
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })

const shot = async (name) => {
  await page.waitForTimeout(600)
  await page.screenshot({ path: `/home/user/analysis/interactions/${name}.png` })
  console.log('shot', name)
}

// Locations mega menu
const loc = page.locator('header li', { hasText: /^Locations/ }).first()
if (await loc.count()) {
  await loc.locator('a').first().hover()
  await shot('01-locations-mega')
  await page.mouse.move(10, 400)
}
// Menu dropdown
const menu = page.locator('header li', { hasText: /^Menu/ }).first()
if (await menu.count()) {
  await menu.locator('a').first().hover()
  await shot('02-menu-dropdown')
  await page.mouse.move(10, 400)
}
// Store modal
await page.locator('header button', { hasText: /select store|petersham|werribee/i }).first().click()
await page.waitForTimeout(500)
await shot('03-store-modal')
await page.keyboard.press('Escape')
await page.waitForTimeout(400)
// App widget
await page.getByRole('button', { name: /toggle download app window/i }).click()
await shot('04-app-widget')
await page.keyboard.press('Escape')
await page.close()

// Mobile drawer
const m = await browser.newPage({ viewport: { width: 390, height: 844 } })
await m.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await m.locator('header button[aria-controls="mobile-navigation"]').click()
await m.waitForTimeout(700)
await m.screenshot({ path: '/home/user/analysis/interactions/05-mobile-drawer.png' })
console.log('shot 05-mobile-drawer')
await m.close()
await browser.close()
