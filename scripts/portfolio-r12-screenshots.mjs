import { chromium } from "@playwright/test"
import { mkdir } from "node:fs/promises"
import path from "node:path"

const BASE = process.env.BASE_URL || "http://127.0.0.1:3000"
const OUT = "docs/screenshots/sprint-premium/r12"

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

async function clipStage(page, dest, vp) {
  const box = await page.locator("[data-projects-stage]").boundingBox()
  if (!box) throw new Error(`no stage box for ${dest}`)
  await page.screenshot({
    path: dest,
    clip: {
      x: Math.max(0, box.x),
      y: Math.max(0, box.y),
      width: Math.min(box.width, vp.width - Math.max(0, box.x)),
      height: Math.min(box.height, vp.height - Math.max(0, box.y)),
    },
  })
  console.log(dest)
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
  await page.waitForTimeout(500)
  await page.locator('nav[aria-label="Main"]').evaluate((el) => {
    el.style.visibility = "hidden"
  })

  const stage = page.locator("[data-projects-stage]")
  await stage.scrollIntoViewIfNeeded()
  await page.waitForTimeout(250)

  const startPath = path.join(OUT, `projects-${vp.name}.png`)
  await stage.screenshot({ path: startPath })
  console.log(startPath)

  await page.locator(".projects-rail").evaluate((el) => {
    const card = el.querySelector("[data-rail-card]")
    const gap = 16
    const width = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.82
    el.scrollTo({ left: width * 3, behavior: "auto" })
  })
  await page.waitForTimeout(400)
  const midPath = path.join(OUT, `projects-mid-${vp.name}.png`)
  await clipStage(page, midPath, vp)

  await page.locator(".projects-rail").evaluate((el) => {
    el.scrollTo({ left: el.scrollWidth, behavior: "auto" })
  })
  await page.waitForTimeout(400)
  const railMetrics = await page.locator(".projects-rail").evaluate((el) => ({
    left: Math.round(el.scrollLeft),
    width: Math.round(el.scrollWidth),
    client: Math.round(el.clientWidth),
  }))
  console.log("rail", vp.name, railMetrics)
  const endPath = path.join(OUT, `projects-end-${vp.name}.png`)
  await clipStage(page, endPath, vp)

  if (vp.name === "mobile") {
    await page.locator(".projects-rail").evaluate((el) => {
      el.scrollTo({ left: 0, behavior: "auto" })
    })
    await page.waitForTimeout(200)
    const card = page.locator("[data-rail-card]").first()
    const box = await card.boundingBox()
    await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.4)
    await page.mouse.down()
    await page.mouse.move(box.x + 20, box.y + box.height * 0.4, { steps: 12 })
    await page.mouse.up()
    await page.waitForTimeout(300)
    const dialogs = await page.locator('[role="dialog"]').count()
    const scrolled = await page.locator(".projects-rail").evaluate((el) => el.scrollLeft)
    console.log("swipe-guard", { dialogs, scrolled: Math.round(scrolled) })
  }

  await context.close()
}

await browser.close()
