// Run against a local production build. No inquiry is sent.
import assert from "node:assert/strict"
import { chromium } from "@playwright/test"

const base = process.argv[2] ?? "http://localhost:3000"
const browser = await chromium.launch()
try {
  for (const lang of ["es", "en"]) {
    const page = await browser.newPage()
    await page.addInitScript((locale) => localStorage.setItem("preferred-locale", locale), lang)
    for (const route of ["v7", "v8", "v9", "variants"]) {
      await page.goto(`${base}/${route}`, { waitUntil: "networkidle" })
      assert.equal(await page.locator(".vx").getAttribute("lang"), lang)
      assert.equal(await page.locator("h1").count(), 1)
      assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/)
      assert.equal(
        await page.locator('link[rel="canonical"]').getAttribute("href"),
        "https://www.repetto-a.com"
      )
      await page.evaluate(() =>
        document.querySelectorAll("details").forEach((d) => (d.open = true))
      )
      for (const width of [390, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 })
        const invalid = await page.evaluate(() => {
          return Array.from(document.querySelectorAll(".vx a, .vx summary, .vx button, .vx"))
            .filter((el) => {
              const r = el.getBoundingClientRect()
              return (
                r.width &&
                (r.width < 44 ||
                  r.height < 44 ||
                  r.right > innerWidth + 1 ||
                  el.scrollWidth > el.clientWidth + 1)
              )
            })
            .map((el) => el.outerHTML.slice(0, 100))
        })
        assert.deepEqual(invalid, [], `${lang} ${route} ${width}: ${invalid}`)
      }
      if (route === "variants") {
        await page.locator(".ix-bar button").nth(1).click()
        assert.deepEqual(
          await page.locator(".ix-open").evaluateAll((links) => links.map((link) => link.pathname)),
          ["/v7", "/v8", "/v9"]
        )
        continue
      }
      if (route === "v7") {
        const controls = page.locator(".tr-sheet button")
        for (const index of [1, 2, 0]) {
          await controls.nth(index).click()
          const label = await controls.nth(index).textContent()
          assert.ok((await page.locator("#ejemplo h3").textContent()).startsWith(label))
          const inquiry = new URL(await page.locator("#ejemplo a.tr-cta").getAttribute("href"))
          assert.equal(inquiry.protocol, "mailto:")
          assert.ok(inquiry.searchParams.get("subject").endsWith(label))
          assert.equal(await page.locator("#practica details").getAttribute("open"), null)
          await page.locator("#practica summary").click()
          assert.ok(await page.locator("#practica details div").isVisible())
        }
      }
      if (route === "v8") {
        const steps = new Set()
        for (const control of await page.locator(".tr-map button").all()) {
          await control.click()
          steps.add(await page.locator(".tr-map h2").textContent())
        }
        assert.equal(steps.size, 3)
      }
      if (route === "v9") {
        const assessment = page.locator("#diagnostico")
        for (let mask = 0; mask < 8; mask++) {
          for (let step = 0; step < 3; step++)
            await assessment
              .locator("button")
              .nth((mask >> step) & 1)
              .click()
          const expected = mask & 1 ? 1 : mask & 2 ? 0 : 2
          assert.equal(
            await assessment.locator("h2").textContent(),
            await page.locator("#programas h3").nth([1, 2, 0][expected]).textContent()
          )
          for (let step = 0; step < 3; step++) await assessment.locator("button").last().click()
        }
      }
      const pdf = await page.pdf({
        format: "A4",
        margin: { top: "18mm", bottom: "18mm", left: "17mm", right: "17mm" },
      })
      assert.equal(pdf.toString("latin1").match(/\/Type \/Page\b/g)?.length, 1)
      console.log(`${route} ${lang}: layouts, controls and single-page print passed`)
    }
    await page.close()
  }
} finally {
  await browser.close()
}
