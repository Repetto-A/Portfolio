import projectsData from "@/content/projects.json"
import sitemap from "@/app/sitemap"

describe("projects data", () => {
  const projects = projectsData.projects

  it("includes Agromaq and does not list Kraken POS", () => {
    const ids = projects.map((p) => p.id)
    expect(ids).toContain("agromaq")
    expect(ids).not.toContain("kraken-pos")
  })

  it("keeps the full project set and orders it for C-level / AI execution", () => {
    expect(projects).toHaveLength(10)
    expect(projects.map((p) => p.id)).toEqual([
      "nexa",
      "consentinel",
      "braintumorai-web",
      "lavirginia-qc",
      "somos-huella",
      "farmhero",
      "roxium-dao-ops",
      "nasa-spaceapps",
      "agromaq",
      "zorrito-finance",
    ])
    expect(projects[0].id).toBe("nexa")
    expect(projects[projects.length - 1].id).toBe("zorrito-finance")
    expect(projects.map((p) => p.id).indexOf("agromaq")).toBeGreaterThan(5)
  })

  it("never re-adds Kraken POS in ids, titles, copy, images or routes", () => {
    const blob = JSON.stringify(projectsData).toLowerCase()
    expect(blob).not.toContain("kraken")
    expect(blob).not.toContain("kraken-pos")
    expect(blob).not.toContain("/projects/kraken")

    const urls = sitemap().map((entry) => entry.url.toLowerCase())
    expect(urls.some((url) => url.includes("kraken"))).toBe(false)
    expect(urls.some((url) => url.includes("/projects/agromaq"))).toBe(true)
  })

  it("every project has a unique id", () => {
    const ids = projects.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it("every project has bilingual title, short, description and features", () => {
    for (const project of projects) {
      for (const locale of ["en", "es"] as const) {
        const copy = project.locales[locale]
        expect(copy.title).toBeTruthy()
        expect(copy.short).toBeTruthy()
        expect(copy.description).toBeTruthy()
        expect(copy.features.length).toBeGreaterThan(0)
      }
    }
  })

  it("Agromaq copy has no em dashes", () => {
    const project = projects.find((p) => p.id === "agromaq")!
    const blob = JSON.stringify(project.locales)
    expect(blob).not.toContain("—")
    expect(blob).not.toContain("–")
  })

  it("Agromaq has a live demo and DEMO screenshots", () => {
    const agromaq = projects.find((p) => p.id === "agromaq")!
    expect(agromaq.demoUrl).toBe("https://cotizador.nexa.builders")
    expect(agromaq.images).toEqual([
      "/projects/agromaq-1.png",
      "/projects/agromaq-2.png",
      "/projects/agromaq-3.png",
    ])
    expect(agromaq.githubUrl).toBeNull()
  })

  it("marks ConSentinel and Virgia as production", () => {
    expect(projects.find((p) => p.id === "consentinel")!.status).toBe("production")
    expect(projects.find((p) => p.id === "lavirginia-qc")!.status).toBe("production")
  })

  it("wires real Roxium DAO Ops product screenshots", () => {
    const roxium = projects.find((p) => p.id === "roxium-dao-ops")!
    expect(roxium.images.length).toBeGreaterThanOrEqual(2)
    expect(roxium.images[0]).toMatch(/^\/projects\/roxium-/)
    expect(roxium.githubUrl).toBe("https://github.com/Repetto-A/Roxium-Dao-Ops-Front")
  })

  it("wires live Somos Huella product screenshots", () => {
    const somos = projects.find((p) => p.id === "somos-huella")!
    expect(somos.images.length).toBeGreaterThanOrEqual(2)
    expect(somos.images[0]).toMatch(/^\/projects\/somoshuella-/)
    expect(somos.demoUrl).toBe("https://somoshuella.org")
  })

  it("keeps Nexa public figures at +50 communities and +3M people", () => {
    const nexa = projects.find((p) => p.id === "nexa")!
    const blob = JSON.stringify(nexa.locales)
    expect(blob).toContain("+50")
    expect(blob).toContain("+3M")
    expect(blob).not.toContain("+54")
    expect(blob).not.toContain("+500")
  })
})
