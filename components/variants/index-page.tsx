"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { profile, variantsMeta, type L } from "@/content/curated"
import { LangToggle, ThemeToggle, VariantShell, useV } from "./shared"

const copy = {
  title: { es: "Nueve formas de presentar mi trabajo", en: "Nine ways to present my work" },
  intro: {
    es: "Para capacitar a tu equipo, probá el taller. Si tenés que decidir una inversión, mirá la hoja de ruta. Para evaluar mi trabajo técnico, abrí el índice de pruebas.",
    en: "Try the workshop for team training, the roadmap for investment decisions or the index of proof to assess my engineering work.",
  },
  training: { es: "Capacitaciones", en: "Training" },
  business: { es: "Gerencia", en: "Management" },
  engineering: { es: "Recruiter tech", en: "Tech recruiter" },
  both: { es: "Ambos perfiles", en: "Both audiences" },
  all: { es: "Todas", en: "All" },
  default: { es: "Original", en: "Default" },
  light: { es: "Claro", en: "Light" },
  dark: { es: "Oscuro", en: "Dark" },
  system: { es: "Sistema", en: "System" },
  audience: { es: "Audiencia", en: "Audience" },
  size: { es: "Ancho de captura", en: "Screenshot width" },
  theme: { es: "Tema de captura", en: "Screenshot theme" },
  enlarge: { es: "Ampliar captura", en: "Enlarge screenshot" },
} satisfies Record<string, L>

function Body() {
  const { t, theme } = useV()
  const [filter, setFilter] = useState<"all" | "training" | "business" | "engineering">("all")
  const [mode, setMode] = useState<"default" | "light" | "dark">("default")
  const [width, setWidth] = useState(1440)
  return (
    <>
      <header className="ix-header">
        <Link href="/">← {profile.name}</Link>
        <div className="vx-header-ctls">
          <LangToggle />
          <ThemeToggle />
        </div>
      </header>
      <main id="contenido">
        <h1>{t(copy.title)}</h1>
        <p className="ix-intro">{t(copy.intro)}</p>
        <div className="ix-bar">
          <div role="group" aria-label={t(copy.audience)}>
            {(["all", "training", "business", "engineering"] as const).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {t(copy[key])}
              </button>
            ))}
          </div>
          <div role="group" aria-label={t(copy.size)}>
            {[1440, 768, 390].map((w) => (
              <button key={w} type="button" aria-pressed={w === width} onClick={() => setWidth(w)}>
                {w} px
              </button>
            ))}
          </div>
          <div role="group" aria-label={t(copy.theme)}>
            {(["default", "light", "dark"] as const).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={mode === key}
                onClick={() => setMode(key)}
              >
                {t(copy[key])}
              </button>
            ))}
          </div>
        </div>
        <ol className="ix-gallery" data-width={width}>
          {variantsMeta
            .filter((v) =>
              filter === "training"
                ? "training" in v
                : filter === "all" || v.audience === "both" || filter === v.audience
            )
            .map((v) => {
              const original = v.defaultTheme === "system" ? theme : v.defaultTheme
              const shotTheme = mode === "default" ? original : mode
              const src = `/variants/shots/${v.id}-${width}-${shotTheme}.jpg`
              return (
                <li key={v.id}>
                  <a href={`/${v.id}`} className="ix-open">
                    <Image
                      alt={`${t(v.name)}, ${width} px, ${t(copy[shotTheme])}`}
                      src={src}
                      width={width}
                      height={width === 1440 ? 900 : width === 768 ? 1024 : 844}
                      sizes="(max-width: 759px) 95vw, 48vw"
                    />
                    <div className="ix-name">
                      <span>{v.id}</span>
                      <h2>{t(v.name)}</h2>
                      <span aria-hidden="true">↗</span>
                    </div>
                  </a>
                  <p>{t(v.idea)}</p>
                  <div className="ix-meta">
                    <span>
                      {t(copy[v.audience])} / {t(copy[v.defaultTheme])}
                    </span>
                    <a href={src}>{t(copy.enlarge)} ↗</a>
                  </div>
                </li>
              )
            })}
        </ol>
      </main>
    </>
  )
}

export function VariantsIndex() {
  return (
    <VariantShell id="index" defaultTheme="system" className="ix">
      <Body />
    </VariantShell>
  )
}
