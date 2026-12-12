// Captures the comparison screenshots used by /variants.
// Usage: pnpm build && pnpm start, then: node scripts/variant-shots.mjs [baseUrl]
import { chromium } from "@playwright/test"

const base = process.argv[2] ?? "http://localhost:3000"
const variants = ["v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8", "v9"]
const viewports = [
  { width: 1440, height: 900 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
]
const themes = ["light", "dark"]

const browser = await chromium.launch()
let failed = 0
for (const id of variants) {
  for (const viewport of viewports) {
    for (const theme of themes) {
      const context = await browser.newContext({ viewport, colorScheme: theme })
      await context.addInitScript(
        ([key, value]) => localStorage.setItem(key, value),
        [`vtheme-${id}`, theme]
      )
      const page = await context.newPage()
      await page.goto(`${base}/${id}`, { waitUntil: "networkidle" })
      await page.waitForTimeout(600)
      const overflow = await page.evaluate(() =>
        Math.max(
          ...[document.documentElement, document.querySelector(".vx")].map(
            (el) => el.scrollWidth - el.clientWidth
          )
        )
      )
      const h1 = await page.locator("h1").count()
      if (overflow > 0 || h1 !== 1) {
        failed++
        console.error(`FAIL ${id} ${viewport.width} ${theme}: overflow ${overflow}, h1 ${h1}`)
      }
      if (viewport.width !== 1024)
        await page.screenshot({
          path: `public/variants/shots/${id}-${viewport.width}-${theme}.jpg`,
          type: "jpeg",
          quality: 85,
        })
      await context.close()
    }
  }
}
await browser.close()
console.log(
  failed
    ? `${failed} failures`
    : "54 screenshots, 72 layouts including 1024px, no overflow, one h1 each"
)
process.exit(failed ? 1 : 0)
