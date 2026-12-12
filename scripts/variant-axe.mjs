// Runs axe (WCAG 2.1 A/AA) on every variant, in both themes.
// Usage: pnpm build && pnpm start, then: node scripts/variant-axe.mjs [baseUrl]
import { chromium } from "@playwright/test"
import { AxeBuilder } from "@axe-core/playwright"

const base = process.argv[2] ?? "http://localhost:3000"
const routes = ["v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8", "v9", "variants"]
const browser = await chromium.launch()
let total = 0
for (const route of routes) {
  for (const theme of ["light", "dark"]) {
    for (const width of [390, 1440]) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        colorScheme: theme,
        reducedMotion: "reduce",
      })
      const id = route === "variants" ? "index" : route
      await context.addInitScript(
        ([key, value]) => localStorage.setItem(key, value),
        [`vtheme-${id}`, theme]
      )
      const page = await context.newPage()
      await page.goto(`${base}/${route}`, { waitUntil: "networkidle" })
      await page.evaluate(() => {
        document.querySelectorAll("details").forEach((details) => (details.open = true))
        document
          .querySelectorAll('main button[aria-expanded="false"]')
          .forEach((button) => button.click())
      })
      await page.waitForTimeout(400)
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
        .analyze()
      total += violations.length
      console.log(`${route} ${theme} ${width}: ${violations.length} violations`)
      for (const violation of violations) {
        console.log(`  ${violation.id} (${violation.nodes.length})`)
        for (const node of violation.nodes.slice(0, 4))
          console.log(`    ${node.target.join(" ")} | ${node.any[0]?.message ?? ""}`.slice(0, 260))
      }
      await context.close()
    }
  }
}
await browser.close()
process.exit(total ? 1 : 0)
