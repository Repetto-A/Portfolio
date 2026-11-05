import { test, expect, type Page } from "@playwright/test"

/**
 * Home hero vs sticky nav, plus UI removals that still matter for /sprint premium.
 *
 * The hero→navbar floating title was removed: it clipped on desktop, hid the
 * h1 on mobile with no clone, and did not earn its keep for a C-level ICP.
 */

async function waitForStable(page: Page) {
  await page.evaluate(() => document.fonts?.ready)
  await page.waitForTimeout(300)
}

async function getOverlap(page: Page, a: string, b: string) {
  return page.evaluate(
    ({ aSel, bSel }) => {
      const elA = document.querySelector(aSel)
      const elB = document.querySelector(bSel)
      if (!elA || !elB) return { area: 0, missing: true }
      const A = elA.getBoundingClientRect()
      const B = elB.getBoundingClientRect()
      const x = Math.max(0, Math.min(A.right, B.right) - Math.max(A.left, B.left))
      const y = Math.max(0, Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top))
      return { area: x * y, aBottom: A.bottom, bTop: B.top }
    },
    { aSel: a, bSel: b }
  )
}

test.describe("Home hero clears sticky nav", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
    await waitForStable(page)
  })

  test("photo and +300 chip sit below the nav at rest", async ({ page }) => {
    const navPhoto = await getOverlap(page, 'nav[aria-label="Main"]', "[data-home-hero] img")
    const chipHandle = page.locator("[data-home-hero]").getByText("+300").locator("xpath=ancestor::div[contains(@class,'rounded-xl')]").first()
    await expect(chipHandle).toBeVisible()
    const navChip = await page.evaluate(() => {
      const nav = document.querySelector('nav[aria-label="Main"]')
      const chip = [...document.querySelectorAll("[data-home-hero] p")].find((p) =>
        (p.textContent || "").includes("+300")
      )?.closest("div.rounded-xl")
      if (!nav || !chip) return { area: 0, missing: true, gap: 0 }
      const A = nav.getBoundingClientRect()
      const B = chip.getBoundingClientRect()
      const x = Math.max(0, Math.min(A.right, B.right) - Math.max(A.left, B.left))
      const y = Math.max(0, Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top))
      return { area: x * y, gap: B.top - A.bottom, missing: false }
    })

    expect(navPhoto.missing).toBeFalsy()
    expect(navPhoto.area).toBe(0)
    expect(navChip.missing).toBeFalsy()
    expect(navChip.area).toBe(0)
    expect(navChip.gap).toBeGreaterThanOrEqual(8)
  })

  test("hero name and nav brand stay visible; no floating clone", async ({ page }) => {
    const h1 = page.locator("[data-home-hero] h1")
    await expect(h1).toBeVisible()
    await expect(h1).toContainText("Alejandro Repetto")

    const brand = page.locator('nav[aria-label="Main"] a').filter({ hasText: "Alejandro Repetto" })
    await expect(brand).toBeVisible()

    const heroOpacity = await h1.evaluate((el) => getComputedStyle(el).opacity)
    const brandOpacity = await brand.evaluate((el) => getComputedStyle(el).opacity)
    expect(parseFloat(heroOpacity)).toBeGreaterThan(0.9)
    expect(parseFloat(brandOpacity)).toBeGreaterThan(0.9)

    await page.evaluate(() => window.scrollTo(0, 160))
    await page.waitForTimeout(200)

    const clone = await page.evaluate(() => {
      return [...document.querySelectorAll("[aria-hidden='true']")].some(
        (el) =>
          (el.textContent || "").includes("Alejandro Repetto") &&
          getComputedStyle(el as HTMLElement).position === "fixed"
      )
    })
    expect(clone).toBe(false)
    await expect(brand).toBeVisible()
  })
})

test.describe("Sprint name is static", () => {
  test("no floating clone on /sprint, brand stays put", async ({ page }) => {
    await page.goto("/sprint")
    await waitForStable(page)

    const brand = page.getByRole("navigation", { name: "Principal" }).getByText("Alejandro Repetto")
    await expect(brand).toBeVisible()

    const clone = await page.evaluate(() => {
      return [...document.querySelectorAll("[aria-hidden='true']")].some(
        (el) =>
          (el.textContent || "").includes("Alejandro Repetto") &&
          getComputedStyle(el as HTMLElement).position === "fixed"
      )
    })
    expect(clone).toBe(false)
  })
})

test.describe("Page renders content", () => {
  test("page has visible hero title and nav", async ({ page }) => {
    await page.goto("/")
    await waitForStable(page)

    const h1 = page.locator("h1")
    await expect(h1).toBeVisible()
    await expect(h1).toContainText("Alejandro Repetto")

    const nav = page.locator("nav")
    await expect(nav).toBeVisible()

    const bodyHeight = await page.evaluate(() => document.body.scrollHeight)
    expect(bodyHeight).toBeGreaterThan(500)
  })
})

test.describe("UI Removals", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
    await waitForStable(page)
  })

  test("View Achievements button is NOT in the hero DOM", async ({ page }) => {
    const heroSection = page.locator("[data-home-hero]")
    await expect(heroSection.getByText("View Achievements")).not.toBeVisible()
    await expect(heroSection.getByText("Ver Logros")).not.toBeVisible()
  })

  test("navbar does NOT contain Skills or Awards items (desktop)", async ({ page }) => {
    const nav = page.locator("nav")
    await expect(nav.getByText("Skills", { exact: true })).not.toBeVisible()
    await expect(nav.getByText("Awards", { exact: true })).not.toBeVisible()
    await expect(nav.getByText("Habilidades", { exact: true })).not.toBeVisible()
    await expect(nav.getByText("Logros", { exact: true })).not.toBeVisible()
  })

  test("Awards section does NOT contain 'These awards' explanatory text", async ({ page }) => {
    const awardsSection = page.locator("#awards")
    await expect(awardsSection.getByText(/These awards reflect/)).not.toBeVisible()
    await expect(awardsSection.getByText(/Estos premios reflejan/)).not.toBeVisible()
  })

  test("Awards section does NOT contain the description subtitle", async ({ page }) => {
    const awardsSection = page.locator("#awards")
    await expect(awardsSection.getByText(/Acknowledged achievements/)).not.toBeVisible()
    await expect(awardsSection.getByText(/Logros reconocidos/)).not.toBeVisible()
  })

  test("contact section intro paragraph ('Get In Touch' heading + description) is removed", async ({
    page,
  }) => {
    const contactSection = page.locator("#contact")
    const h2InContact = contactSection.locator("h2")
    await expect(h2InContact).not.toBeVisible()
    await expect(contactSection.getByText(/Ready to discuss your next project/)).not.toBeVisible()
  })

  test("'Interested in collaborating?' matches contact-level heading size", async ({ page }) => {
    const collabHeading = page.getByText("Interested in collaborating?")
    await expect(collabHeading).toBeVisible()
    const styles = await collabHeading.evaluate((el) => {
      const cs = window.getComputedStyle(el)
      return { fontWeight: cs.fontWeight, fontSize: cs.fontSize }
    })
    expect(styles.fontWeight).toBe("700")
    expect(parseFloat(styles.fontSize)).toBeGreaterThanOrEqual(30)
  })
})

test.describe("Mobile: navbar removals", () => {
  test("mobile nav menu does NOT contain Skills or Awards", async ({ page }) => {
    const viewport = page.viewportSize()
    if (viewport && viewport.width >= 768) {
      test.skip()
      return
    }

    await page.goto("/")
    await waitForStable(page)

    const menuButton = page.getByRole("button", { name: /toggle menu/i })
    await menuButton.click()
    await page.waitForTimeout(200)

    const mobileMenu = page.locator("nav")
    await expect(mobileMenu.getByText("Skills", { exact: true })).not.toBeVisible()
    await expect(mobileMenu.getByText("Awards", { exact: true })).not.toBeVisible()
  })
})
