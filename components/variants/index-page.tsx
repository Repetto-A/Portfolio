"use client"

import Image from "next/image"
import Link from "next/link"
import { variantsMeta, type L } from "@/content/curated"
import { LangToggle, ThemeToggle, VariantShell, useV } from "./shared"

const copy = {
  title: { es: "Seis variantes, el mismo contenido", en: "Six variants, the same content" },
  intro: {
    es: "Cambian la estética, el layout, la tipografía y el movimiento. Los hechos son los mismos en las seis. Abrí cada una, probá claro y oscuro, y elegí cuál seguir puliendo.",
    en: "Look, layout, type and motion change. The facts are the same in all six. Open each one, try light and dark, and pick which to keep polishing.",
  },
  open: { es: "Abrir", en: "Open" },
  default: { es: "Tema por defecto", en: "Default theme" },
  light: { es: "Claro", en: "Light" },
  dark: { es: "Oscuro", en: "Dark" },
  system: { es: "Sistema", en: "System" },
  shot: { es: "Captura de", en: "Screenshot of" },
  home: { es: "Volver al sitio actual", en: "Back to the current site" },
} satisfies Record<string, L>

const widths = [1440, 768, 390] as const
const themes = ["light", "dark"] as const

function Body() {
  const { t } = useV()
  return (
    <>
      <header className="ix-header">
        <Link href="/" className="ix-home">
          {t(copy.home)}
        </Link>
        <div className="vx-header-ctls">
          <LangToggle />
          <ThemeToggle />
        </div>
      </header>
      <main id="contenido" className="ix-main">
        <h1>{t(copy.title)}</h1>
        <p className="ix-intro">{t(copy.intro)}</p>
        <ol className="ix-list">
          {variantsMeta.map((variant) => (
            <li key={variant.id} className="ix-item">
              <div className="ix-head">
                <p className="ix-id">/{variant.id}</p>
                <h2>{t(variant.name)}</h2>
                <p className="ix-idea">{t(variant.idea)}</p>
                <p className="ix-meta">
                  {t(copy.default)}: {t(copy[variant.defaultTheme])}
                </p>
                <Link href={`/${variant.id}`} className="ix-open">
                  {t(copy.open)} /{variant.id}
                  <span aria-hidden="true"> →</span>
                </Link>
              </div>
              <ul className="ix-shots">
                {themes.map((theme) =>
                  widths.map((width) => (
                    <li key={`${theme}-${width}`} data-w={width}>
                      <a href={`/variants/shots/${variant.id}-${width}-${theme}.jpg`}>
                        <Image
                          src={`/variants/shots/${variant.id}-${width}-${theme}.jpg`}
                          alt={`${t(copy.shot)} ${t(variant.name)}, ${width} px, ${t(copy[theme]).toLowerCase()}`}
                          width={width === 390 ? 390 : width === 768 ? 512 : 720}
                          height={width === 390 ? 844 : width === 768 ? 683 : 450}
                          sizes={width === 1440 ? "(max-width: 899px) 60vw, 28vw" : "20vw"}
                        />
                        <span className="ix-cap">
                          {width} · {t(copy[theme])}
                        </span>
                      </a>
                    </li>
                  ))
                )}
              </ul>
            </li>
          ))}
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
