"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  statusLabel,
  ui,
  type L,
  type Locale,
  type Shot as ShotData,
  type Status,
  type VariantId,
} from "@/content/curated"

type Theme = "light" | "dark"
type ShellId = VariantId | "index"
type DefaultTheme = Theme | "system"

interface VariantContext {
  id: ShellId
  locale: Locale
  theme: Theme
  t: (value: L) => string
  toggleLocale: () => void
  toggleTheme: () => void
}

const Ctx = createContext<VariantContext | null>(null)

export function useV(): VariantContext {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useV must be used inside VariantShell")
  return ctx
}

const LOCALE_KEY = "preferred-locale"

/** Runs before paint: applies the stored or default theme to the variant root. */
function themeScript(id: ShellId, defaultTheme: DefaultTheme) {
  return `(function(){try{var e=document.currentScript.parentElement,s=localStorage.getItem("vtheme-${id}"),d="${defaultTheme}";if(s!=="light"&&s!=="dark"){s=d==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):d}e.setAttribute("data-theme",s)}catch(_){}})()`
}

export function VariantShell({
  id,
  defaultTheme,
  className = "",
  children,
}: {
  id: ShellId
  defaultTheme: DefaultTheme
  className?: string
  children: ReactNode
}) {
  const [theme, setTheme] = useState<Theme>(defaultTheme === "dark" ? "dark" : "light")
  const [locale, setLocale] = useState<Locale>("es")

  useEffect(() => {
    const stored = localStorage.getItem(`vtheme-${id}`)
    if (stored === "light" || stored === "dark") setTheme(stored)
    else if (defaultTheme === "system")
      setTheme(matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    if (localStorage.getItem(LOCALE_KEY) === "en") setLocale("en")
  }, [id, defaultTheme])

  useEffect(() => {
    document.documentElement.lang = locale
    return () => {
      document.documentElement.lang = "en"
    }
  }, [locale])

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark"
      localStorage.setItem(`vtheme-${id}`, next)
      return next
    })
  }, [id])

  const toggleLocale = useCallback(() => {
    setLocale((current) => {
      const next = current === "es" ? "en" : "es"
      localStorage.setItem(LOCALE_KEY, next)
      return next
    })
  }, [])

  const t = useCallback((value: L) => value[locale], [locale])

  return (
    <Ctx.Provider value={{ id, locale, theme, t, toggleLocale, toggleTheme }}>
      <div
        className={`vx ${id} ${className}`}
        data-theme={theme}
        lang={locale}
        suppressHydrationWarning
      >
        <script dangerouslySetInnerHTML={{ __html: themeScript(id, defaultTheme) }} />
        <a className="vx-skip" href="#contenido">
          {t(ui.skip)}
        </a>
        {children}
      </div>
    </Ctx.Provider>
  )
}

export function LangToggle({ className = "" }: { className?: string }) {
  const { locale, toggleLocale, t } = useV()
  return (
    <button type="button" className={`vx-ctl ${className}`} onClick={toggleLocale}>
      <span data-on={locale === "es"}>ES</span>
      <span className="vx-ctl-sep">/</span>
      <span data-on={locale === "en"}>EN</span>
      <span className="sr-only">{t(ui.langSwitch)}</span>
    </button>
  )
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme, t } = useV()
  return (
    <button
      type="button"
      className={`vx-ctl ${className}`}
      onClick={toggleTheme}
      aria-label={t(theme === "dark" ? ui.themeLight : ui.themeDark)}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
      </svg>
    </button>
  )
}

export interface NavItem {
  href: string
  label: L
}

export const defaultNav: NavItem[] = [
  { href: "#proyectos", label: ui.featured },
  { href: "#comunidad", label: ui.navCommunity },
  { href: "#premios", label: ui.navAwards },
  { href: "#contacto", label: ui.contact },
]

/** Header with brand, anchors, language and theme. Collapses to a disclosure under 900px. */
export function VHeader({
  brand,
  items = defaultNav,
  className = "",
}: {
  brand: ReactNode
  items?: NavItem[]
  className?: string
}) {
  const { t } = useV()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className={`vx-header ${className}`} data-open={open}>
      <div className="vx-header-bar">
        <a className="vx-brand" href="#contenido">
          {brand}
        </a>
        <div className="vx-header-ctls">
          <LangToggle />
          <ThemeToggle />
          <button
            type="button"
            className="vx-ctl vx-menu-btn"
            aria-expanded={open}
            aria-controls="vx-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {t(open ? ui.close : ui.menu)}
          </button>
        </div>
      </div>
      <nav id="vx-nav" className="vx-nav" aria-label={t(ui.index)}>
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {t(item.label)}
              </a>
            </li>
          ))}
          <li>
            <Link href="/variants" prefetch={false} className="vx-nav-all">
              {t(ui.allVariants)}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export function Shot({
  shot,
  sizes,
  priority = false,
  className = "",
}: {
  shot: ShotData
  sizes: string
  priority?: boolean
  className?: string
}) {
  const { t } = useV()
  return (
    <Image
      src={shot.src}
      width={shot.width}
      height={shot.height}
      alt={t(shot.alt)}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  )
}

export function StatusTag({ status, className = "" }: { status: Status; className?: string }) {
  const { t } = useV()
  return (
    <span className={`vx-status ${className}`} data-status={status}>
      {t(statusLabel[status])}
    </span>
  )
}

/** External link that opens in a new tab with a text arrow, no icon font. */
export function Ext({
  href,
  children,
  className = "",
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`vx-ext ${className}`}>
      {children}
      <span aria-hidden="true" className="vx-arrow">
        {" "}
        ↗
      </span>
    </a>
  )
}
