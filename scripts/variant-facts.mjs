// Checks Spanish fact strings from content/curated.ts across all variants.
// Usage: pnpm build && pnpm start, then: node scripts/variant-facts.mjs [baseUrl]
import { readFileSync } from "node:fs"
import { chromium } from "@playwright/test"

const base = process.argv[2] ?? "http://localhost:3000"
const source = readFileSync("content/curated.ts", "utf8")
// Facts end before the `ui` dictionary, which holds interface labels each variant may skip.
const facts = source.slice(0, source.indexOf("export const ui"))
// Alt text belongs to images; short outcome summaries belong to the dual-view index.
const common = facts.replace(/\b(?:alt|outcome):\s*\{[^}]*\}/g, "")
const outcomes = [...facts.matchAll(/outcome:\s*\{[^}]*\}/g)].map((m) => m[0]).join("\n")
const extract = (text) =>
  [...text.matchAll(/\bes:\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => JSON.parse(`"${m[1]}"`))
const norm = (text) => text.replace(/\s+/g, " ").toLowerCase()

const browser = await chromium.launch()
let missing = 0
for (const id of ["v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8", "v9"]) {
  const page = await browser.newPage()
  await page.goto(`${base}/${id}`, { waitUntil: "networkidle" })
  const strings = extract(["v5", "v7", "v8", "v9"].includes(id) ? common + outcomes : common)
  const text = norm(await page.locator(".vx").textContent())
  const absent = [...new Set(strings)].filter((value) => !text.includes(norm(value)))
  missing += absent.length
  console.log(`${id}: ${strings.length - absent.length}/${strings.length} facts rendered`)
  for (const value of absent) console.log(`  missing: ${value.slice(0, 100)}`)
  await page.close()
}
await browser.close()
process.exit(missing ? 1 : 0)
