import { chromium } from "@playwright/test"
import sharp from "sharp"
import { mkdir } from "node:fs/promises"
import { existsSync } from "node:fs"
import path from "node:path"

const ROOT = path.resolve("public/projects")
const TMP = "/tmp/nexa-live"
await mkdir(TMP, { recursive: true })

async function optimizePng(src, dest, { width = 1600 } = {}) {
  const img = sharp(src).rotate()
  const meta = await img.metadata()
  const resized =
    meta.width && meta.width > width ? img.resize({ width, withoutEnlargement: true }) : img
  await resized.png({ compressionLevel: 9 }).toFile(dest)
}

const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
})

const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  locale: "es-AR",
})
const page = await context.newPage()

const shots = [
  { url: "https://nexa.builders", file: "home" },
  { url: "https://nexa.builders/comunidades", file: "comunidades" },
  { url: "https://nexa.builders/eventos", file: "eventos" },
]

for (const shot of shots) {
  const dest = path.join(TMP, `${shot.file}.png`)
  try {
    await page.goto(shot.url, { waitUntil: "domcontentloaded", timeout: 45000 })
    await page.waitForTimeout(2500)
    await page.screenshot({ path: dest, fullPage: false })
    console.log("captured", dest)
  } catch (err) {
    console.error("failed", shot.url, err.message)
  }
}

await context.close()
await browser.close()

const mapping = [
  ["home.png", "nexa-1.png"],
  ["comunidades.png", "nexa-2.png"],
  ["eventos.png", "nexa-3.png"],
]

for (const [srcName, destName] of mapping) {
  const src = path.join(TMP, srcName)
  if (!existsSync(src)) continue
  const dest = path.join(ROOT, destName)
  await optimizePng(src, dest)
  console.log("nexa", dest)
}

const lockupSvg = "/tmp/nexa-assets/nexa-brand/lockup-a-caps-color.svg"
if (existsSync(lockupSvg)) {
  const svg = await sharp(lockupSvg)
    .resize({ width: 980, withoutEnlargement: true })
    .png()
    .toBuffer()
  await sharp({
    create: {
      width: 1600,
      height: 900,
      channels: 3,
      background: { r: 247, g: 242, b: 234 },
    },
  })
    .composite([{ input: svg, gravity: "center" }])
    .png({ compressionLevel: 9, quality: 82 })
    .toFile(path.join(ROOT, "nexa-4.png"))
  console.log("nexa lockup", path.join(ROOT, "nexa-4.png"))
}
