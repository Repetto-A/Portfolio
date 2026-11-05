import { chromium } from "@playwright/test"
import { mkdir, copyFile } from "node:fs/promises"
import path from "node:path"

const BASE = process.env.BASE_URL || "http://127.0.0.1:3000"
const OUT = "docs/screenshots/sprint-premium/r13"
const ART = "/opt/cursor/artifacts/sprint-premium-r13"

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

async function measureHome(page) {
  return page.evaluate(() => {
    const nav = document.querySelector('nav[aria-label="Main"]')
    const img = document.querySelector("[data-home-hero] img")
    const chip = [...document.querySelectorAll("[data-home-hero] p")]
      .find((p) => (p.textContent || "").includes("+300"))
      ?.closest("div.rounded-xl")
    const h1 = document.querySelector("[data-home-hero] h1")
    const navBox = nav?.getBoundingClientRect()
    const overlap = (a, b) => {
      if (!a || !b) return null
      const x = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left))
      const y = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top))
      return { area: x * y, gap: b.top - a.bottom }
    }
    return {
      navBottom: navBox?.bottom,
      h1Top: h1?.getBoundingClientRect().top,
      photoTop: img?.getBoundingClientRect().top,
      chipTop: chip?.getBoundingClientRect().top,
      overlapPhoto: overlap(navBox, img?.getBoundingClientRect()),
      overlapChip: overlap(navBox, chip?.getBoundingClientRect()),
      floating: [...document.querySelectorAll("[aria-hidden='true']")].some(
        (el) =>
          (el.textContent || "").includes("Alejandro Repetto") &&
          getComputedStyle(el).position === "fixed" &&
          getComputedStyle(el).opacity !== "0"
      ),
    }
  })
}

const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
})

await mkdir(OUT, { recursive: true })
await mkdir(`${OUT}/before`, { recursive: true })
await mkdir(ART, { recursive: true })

for (const name of ["home-desktop.png", "home-mobile.png"]) {
  try {
    await copyFile(`/tmp/r13-before/${name}`, path.join(OUT, "before", name))
  } catch {
    /* before shots are optional if this script is re-run later */
  }
}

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
  })

  await page.goto(`${BASE}/`, { waitUntil: "networkidle", timeout: 60000 })
  await page.waitForSelector("[data-home-hero] h1", { timeout: 20000 })
  await waitReady(page)
  await page.waitForTimeout(400)

  const metrics = await measureHome(page)
  console.log("HOME", vp.name, JSON.stringify(metrics))

  const homePath = path.join(OUT, `home-${vp.name}.png`)
  await page.screenshot({ path: homePath })
  console.log(homePath)

  await page.evaluate(() => window.scrollTo(0, 180))
  await page.waitForTimeout(250)
  const scrolledPath = path.join(OUT, `home-${vp.name}-scrolled.png`)
  await page.screenshot({ path: scrolledPath })
  console.log(scrolledPath)

  await page.goto(`${BASE}/sprint`, { waitUntil: "networkidle", timeout: 60000 })
  await waitReady(page)
  await page.waitForTimeout(400)
  const sprintPath = path.join(OUT, `sprint-${vp.name}.png`)
  await page.screenshot({ path: sprintPath })
  console.log(sprintPath)

  await context.close()
}

await browser.close()
