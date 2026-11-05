import { chromium } from "@playwright/test"
import { mkdir } from "node:fs/promises"
import path from "node:path"

const BASE = process.env.BASE_URL || "http://127.0.0.1:3000"
const OUT = "docs/screenshots/sprint-premium/r11"

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
]

async function waitReady(page) {
  await page.waitForFunction(() => {
    const bg = getComputedStyle(document.body).backgroundColor
    return bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent"
  })
}

const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
})

await mkdir(OUT, { recursive: true })

for (const vp of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    colorScheme: "dark",
    deviceScaleFactor: 1,
    locale: "es-AR",
  })
  const page = await context.newPage()
  await page.addInitScript(() => {
    localStorage.setItem("theme", "dark")
    localStorage.setItem("preferred-locale", "es")
    document.documentElement.classList.add("dark")
    document.documentElement.classList.remove("light")
  })

  await page.goto(`${BASE}/`, { waitUntil: "networkidle", timeout: 60000 })
  await page.waitForSelector("#projects", { timeout: 20000 })
  await waitReady(page)
  await page.locator("#project-nexa img").waitFor({ timeout: 15000 })
  await page.waitForTimeout(400)

  await page.locator('nav[aria-label="Main"]').evaluate((el) => {
    el.style.visibility = "hidden"
  })

  const awards = page.locator("#awards")
  await awards.scrollIntoViewIfNeeded()
  await page.waitForTimeout(200)
  const awardsPath = path.join(OUT, `awards-${vp.name}.png`)
  await awards.screenshot({ path: awardsPath })
  console.log(awardsPath)

  const stage = page.locator("[data-projects-stage]")
  await stage.scrollIntoViewIfNeeded()
  await page.waitForTimeout(200)
  const projectsPath = path.join(OUT, `projects-${vp.name}.png`)
  await stage.screenshot({ path: projectsPath })
  console.log(projectsPath)

  await page.locator(".projects-rail").evaluate((el) => {
    el.scrollTo({ left: el.scrollWidth, behavior: "auto" })
  })
  await page.waitForTimeout(500)
  const railMetrics = await page.locator(".projects-rail").evaluate((el) => ({
    left: Math.round(el.scrollLeft),
    width: Math.round(el.scrollWidth),
    client: Math.round(el.clientWidth),
  }))
  console.log("rail", vp.name, railMetrics)
  const stageBox = await page.locator("[data-projects-stage]").boundingBox()
  const endPath = path.join(OUT, `projects-end-${vp.name}.png`)
  await page.screenshot({
    path: endPath,
    clip: {
      x: Math.max(0, stageBox.x),
      y: Math.max(0, stageBox.y),
      width: Math.min(stageBox.width, vp.width - Math.max(0, stageBox.x)),
      height: Math.min(stageBox.height, vp.height - Math.max(0, stageBox.y)),
    },
  })
  console.log(endPath)

  const contact = page.locator("#contact")
  await contact.scrollIntoViewIfNeeded()
  await page.waitForTimeout(200)
  const contactPath = path.join(OUT, `contact-${vp.name}.png`)
  await contact.screenshot({ path: contactPath })
  console.log(contactPath)

  await context.close()
}

await browser.close()
