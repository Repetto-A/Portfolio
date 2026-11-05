"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ProjectDetailModal } from "@/components/project-detail-modal"
import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { SectionHeader } from "@/components/layout/section-header"
import {
  ExternalLink,
  Github,
  Code,
  Zap,
  Calendar,
  Eye,
  Shield,
  ScanLine,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import projectsData from "@/content/projects.json"
import { useTranslations, getTranslation, type Translations } from "@/lib/i18n-context"
import { SprintCalendlyButton } from "@/components/sprint/sprint-calendly-button"

const categoryIcons = {
  "Web Application": Code,
  "Business Automation": Zap,
  "Management System": Calendar,
  "AI/ML Research": Eye,
  "Blockchain/DeFi": ExternalLink,
  "Blockchain/AI": ExternalLink,
  "Healthcare System": Calendar,
  "Game / AgTech": Eye,
  "AI / Security Infrastructure": Shield,
  "AI / Industrial Vision": ScanLine,
  "AI / Social Impact": Eye,
}

const RAIL_GAP_PX = 16
const DRAG_THRESHOLD_PX = 8

interface Project {
  id: string
  locales: {
    [key: string]: {
      title: string
      short: string
      description: string
      features: string[]
    }
  }
  status: string
  techStack: string[]
  githubUrl: string | null
  demoUrl: string | null
  images: string[]
  category: keyof typeof categoryIcons
}

export function ProjectsSection() {
  const [translations, locale] = useTranslations()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)
  const projectsRef = useRef<Map<string, Project>>(new Map())
  const railRef = useRef<HTMLDivElement>(null)
  const gestureRef = useRef({ x: 0, scroll: 0, dragged: false })

  const statusConfig = getStatusConfig(translations)

  const projects = projectsData.projects.map(
    (projectData): Project => ({
      ...projectData,
      githubUrl: projectData.githubUrl ?? null,
      demoUrl: projectData.demoUrl ?? null,
      images: projectData.images ?? [],
      status: projectData.status in statusConfig ? projectData.status : "in-progress",
      category: (projectData.category in categoryIcons
        ? projectData.category
        : "Web Application") as keyof typeof categoryIcons,
    })
  )

  projectsRef.current.clear()
  for (const p of projects) projectsRef.current.set(p.id, p)

  const updateRailState = useCallback(() => {
    const el = railRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setCanScrollPrev(el.scrollLeft > 8)
    setCanScrollNext(el.scrollLeft < max - 8)
  }, [])

  const scrollRail = useCallback((direction: 1 | -1) => {
    const el = railRef.current
    if (!el) return
    const first = el.querySelector<HTMLElement>("[data-rail-card]")
    const delta = first ? first.getBoundingClientRect().width + RAIL_GAP_PX : el.clientWidth * 0.82
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollBy({ left: direction * delta, behavior: reduce ? "auto" : "smooth" })
  }, [])

  const handleProjectModalOpen = useCallback((project: Project) => {
    setSelectedProject(project)
    setModalOpen(true)
  }, [])

  const handleModalClose = useCallback(() => {
    setModalOpen(false)
    setSelectedProject(null)
  }, [])

  const wasRailGesture = useCallback(() => {
    const el = railRef.current
    const gesture = gestureRef.current
    const scrolled = el ? Math.abs(el.scrollLeft - gesture.scroll) > DRAG_THRESHOLD_PX : false
    return gesture.dragged || scrolled
  }, [])

  useEffect(() => {
    const el = railRef.current
    if (!el) return
    updateRailState()
    const onScroll = () => {
      if (Math.abs(el.scrollLeft - gestureRef.current.scroll) > DRAG_THRESHOLD_PX) {
        gestureRef.current.dragged = true
      }
      updateRailState()
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", updateRailState)
    return () => {
      el.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", updateRailState)
    }
  }, [updateRailState])

  useEffect(() => {
    const handler = (e: Event) => {
      const projectId = (e as CustomEvent<string>).detail
      const project = projectsRef.current.get(projectId)
      if (project) {
        const card = document.getElementById(`project-${projectId}`)
        if (card) {
          card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
        }
        setTimeout(() => {
          setSelectedProject(project)
          setModalOpen(true)
        }, 400)
      }
    }
    window.addEventListener("open-project", handler)
    return () => window.removeEventListener("open-project", handler)
  }, [])

  return (
    <Section id="projects" variant="default" spacing="default">
      <Container maxWidth="7xl">
        <div data-projects-stage>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              title={getTranslation(translations, "projects.title")}
              description={getTranslation(translations, "projects.description")}
              eyebrow={getTranslation(translations, "projects.eyebrow")}
              className="mb-0 sm:mb-0"
            />
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p className="sprint-kicker text-muted-foreground sm:hidden">
                {getTranslation(translations, "projects.railHint")}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-[var(--sprint-accent)]/50 hover:bg-muted/40 disabled:pointer-events-none disabled:opacity-30"
                  onClick={() => scrollRail(-1)}
                  disabled={!canScrollPrev}
                  aria-label={getTranslation(translations, "projects.railPrev")}
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>
                <button
                  type="button"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-[var(--sprint-accent)]/50 hover:bg-muted/40 disabled:pointer-events-none disabled:opacity-30"
                  onClick={() => scrollRail(1)}
                  disabled={!canScrollNext}
                  aria-label={getTranslation(translations, "projects.railNext")}
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
              </div>
            </div>
          </div>

          <div className="relative mt-10 min-w-0">
            <div
              ref={railRef}
              className="projects-rail flex w-full min-w-0 snap-x snap-proximity gap-4 overflow-x-auto overscroll-x-contain pb-2 pt-1 touch-pan-x"
              role="region"
              aria-label={getTranslation(translations, "projects.railLabel")}
              tabIndex={0}
              onPointerDown={(event) => {
                if (event.pointerType === "mouse" && event.button !== 0) return
                gestureRef.current = {
                  x: event.clientX,
                  scroll: railRef.current?.scrollLeft ?? 0,
                  dragged: false,
                }
              }}
              onPointerMove={(event) => {
                if (Math.abs(event.clientX - gestureRef.current.x) > DRAG_THRESHOLD_PX) {
                  gestureRef.current.dragged = true
                }
              }}
              onPointerCancel={() => {
                gestureRef.current.dragged = true
              }}
              onPointerUp={() => {
                const el = railRef.current
                if (el && Math.abs(el.scrollLeft - gestureRef.current.scroll) > DRAG_THRESHOLD_PX) {
                  gestureRef.current.dragged = true
                }
              }}
              onClickCapture={(event) => {
                if (!wasRailGesture()) return
                event.preventDefault()
                event.stopPropagation()
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") {
                  event.preventDefault()
                  scrollRail(1)
                } else if (event.key === "ArrowLeft") {
                  event.preventDefault()
                  scrollRail(-1)
                }
              }}
            >
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  data-rail-card
                  className="h-auto w-[min(82%,20.5rem)] shrink-0 snap-start"
                >
                  <ProjectCard
                    project={project}
                    locale={locale}
                    translations={translations}
                    statusConfig={statusConfig}
                    index={index}
                    quiet={project.id === "zorrito-finance"}
                    onOpen={handleProjectModalOpen}
                  />
                </div>
              ))}
              <div className="w-3 shrink-0" aria-hidden />
            </div>
            {canScrollNext ? (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent sm:w-16"
              />
            ) : null}
          </div>
          <p className="mt-4 hidden text-sm text-muted-foreground sm:block">
            {getTranslation(translations, "projects.railHint")}
          </p>
        </div>

        <div id="projects-cta" className="mt-16 scroll-mt-20 border-t border-border pt-10">
          <div className="flex max-w-xl flex-col items-start gap-4">
            <h3 className="sprint-display text-[1.5rem] sm:text-[1.875rem]">
              {getTranslation(translations, "projects.collaboration.title")}
            </h3>
            <p className="text-muted-foreground">
              {getTranslation(translations, "projects.collaboration.description")}{" "}
              <Link href="/sprint" className="text-foreground underline underline-offset-4">
                {getTranslation(translations, "contact.companiesCta")}
              </Link>
            </p>
            <SprintCalendlyButton location="home-projects">
              {getTranslation(translations, "hero.cta.talk")}
            </SprintCalendlyButton>
          </div>
        </div>
      </Container>

      <ProjectDetailModal project={selectedProject} isOpen={modalOpen} onClose={handleModalClose} />
    </Section>
  )
}

function ProjectCard({
  project,
  locale,
  translations,
  statusConfig,
  index,
  quiet,
  onOpen,
}: {
  project: Project
  locale: string
  translations: Translations
  statusConfig: ReturnType<typeof getStatusConfig>
  index: number
  quiet: boolean
  onOpen: (project: Project) => void
}) {
  const IconComponent = categoryIcons[project.category] || Code
  const statusStyle =
    statusConfig[project.status as keyof typeof statusConfig] || statusConfig["in-progress"]
  const projectContent = project.locales[locale] || project.locales["en"]

  return (
    <Card
      id={`project-${project.id}`}
      data-project-id={project.id}
      onClick={() => onOpen(project)}
      className="group flex h-full cursor-pointer flex-col overflow-hidden border-border transition-colors duration-300 hover:border-[var(--sprint-accent)]/50"
    >
      {project.images?.[0] ? (
        <div className="relative aspect-video flex-shrink-0 overflow-hidden bg-muted -mt-6">
          <Image
            src={project.images[0]}
            alt={projectContent.title}
            fill
            priority={index === 0}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 82vw, 20.5rem"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      ) : null}

      <CardHeader className="space-y-3 pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <IconComponent className="h-4 w-4 shrink-0 text-primary" aria-hidden />
            <Badge variant="outline" className={statusStyle.color}>
              {statusStyle.label}
            </Badge>
          </div>
          <Badge variant="secondary" className="whitespace-nowrap text-xs">
            {getTranslation(translations, `projects.categories.${project.category}`) ||
              project.category}
          </Badge>
        </div>

        <CardTitle className="pointer-events-none text-lg leading-snug tracking-tight">
          <span className="w-full text-left underline-offset-4 group-hover:underline">
            {projectContent.title}
          </span>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col space-y-4 pt-0">
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {projectContent.short}
        </p>

        {quiet || project.techStack.length === 0 ? null : (
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 3).map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
            {project.techStack.length > 3 ? (
              <Badge variant="outline" className="text-xs text-muted-foreground">
                +{project.techStack.length - 3}
              </Badge>
            ) : null}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-2">
          <div className="flex items-center">
            {project.githubUrl ? (
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="h-4 w-4" aria-hidden />
                <span className="sr-only">GitHub</span>
              </Link>
            ) : null}
            {project.demoUrl ? (
              <Link
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
              >
                <ExternalLink className="h-4 w-4" aria-hidden />
                <span className="sr-only">Demo</span>
              </Link>
            ) : null}
            <Link
              href={`/projects/${project.id}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
              aria-label={getTranslation(translations, "projects.viewFullPage")}
            >
              <Eye className="h-4 w-4" aria-hidden />
              <span className="sr-only">
                {getTranslation(translations, "projects.viewFullPage")}
              </span>
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex min-h-11 items-center px-2.5 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={(e) => {
              e.stopPropagation()
              onOpen(project)
            }}
          >
            {getTranslation(translations, "projects.cta.learnMore")}
          </button>
        </div>
      </CardContent>
    </Card>
  )
}

function getStatusConfig(translations: Translations) {
  return {
    "in-progress": {
      label: getTranslation(translations, "projects.status.in-progress"),
      color: "bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/20",
    },
    production: {
      label: getTranslation(translations, "projects.status.production"),
      color: "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border-emerald-500/20",
    },
    prototype: {
      label: getTranslation(translations, "projects.status.prototype"),
      color: "bg-violet-500/10 text-violet-800 dark:text-violet-300 border-violet-500/20",
    },
    "regional-winner-global-nominee": {
      label: getTranslation(translations, "projects.status.regional-winner-global-nominee"),
      color: "bg-primary/10 text-primary border-primary/20",
    },
  }
}
