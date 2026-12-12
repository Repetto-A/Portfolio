// Checks that every Spanish fact string in content/curated.ts is rendered by all six variants.
// Usage: pnpm build && pnpm start, then: node scripts/variant-facts.mjs [baseUrl]
import { readFileSync } from "node:fs"
import { chromium } from "@playwright/test"

const base = process.argv[2] ?? "http://localhost:3000"
const source = readFileSync("content/curated.ts", "utf8")
// Facts end before the `ui` dictionary, which holds interface labels each variant may skip.
const facts = source.slice(0, source.indexOf("export const ui"))
// Alt texts live in attributes, not in the visible text.
const strings = [
  ...facts.replace(/alt:\s*\{[^}]*\}/g, "").matchAll(/\bes:\s*"((?:[^"\\]|\\.)*)"/g),
].map((m) => JSON.parse(`"${m[1]}"`))
const norm = (text) => text.replace(/\s+/g, " ").toLowerCase()

const browser = await chromium.launch()
let missing = 0
for (const id of ["v1", "v2", "v3", "v4", "v5", "v6"]) {
  const page = await browser.newPage()
  await page.goto(`${base}/${id}`, { waitUntil: "networkidle" })
  const text = norm(await page.evaluate(() => document.body.textContent ?? ""))
  const absent = [...new Set(strings)].filter((value) => !text.includes(norm(value)))
  missing += absent.length
  console.log(`${id}: ${strings.length - absent.length}/${strings.length} facts rendered`)
  for (const value of absent) console.log(`  missing: ${value.slice(0, 100)}`)
  await page.close()
}
await browser.close()
process.exit(missing ? 1 : 0)
