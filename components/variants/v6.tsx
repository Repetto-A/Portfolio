"use client"

import { useRef, type ReactNode } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import {
  awards,
  axes,
  community,
  credentials,
  earlier,
  featured,
  profile,
  prototypes,
  ui,
  type Axis,
  type CompactProject,
} from "@/content/curated"
import { Ext, Shot, StatusTag, VHeader, VariantShell, useV, type NavItem } from "./shared"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const roman = ["I", "II", "III"]

const nav: NavItem[] = [
  ...axes.map((axis, i) => ({
    href: `#capitulo-${i + 1}`,
    label: { es: `${roman[i]}. ${axis.title.es}`, en: `${roman[i]}. ${axis.title.en}` },
  })),
  { href: "#contacto", label: ui.contact },
]

function Chapter({ axis, n, children }: { axis: Axis; n: number; children: ReactNode }) {
  const { t } = useV()
  return (
    <section id={`capitulo-${n}`} className="v6-ch" data-tone={n} aria-labelledby={`v6-ch-${n}`}>
      <header className="v6-opener">
        <span className="v6-numeral" data-numeral={roman[n - 1]} aria-hidden="true" />
        <p className="v6-label v6-rise">
          {t(ui.chapter)} {roman[n - 1]}
        </p>
        <h2 id={`v6-ch-${n}`} className="v6-rise">
          {t(axis.title)}
        </h2>
        <p className="v6-thesis v6-rise">{t(axis.body)}</p>
      </header>
      {children}
    </section>
  )
}

function Compact({ items }: { items: CompactProject[] }) {
  const { t } = useV()
  return (
    <ul className="v6-compact">
      {items.map((item) => (
        <li key={item.id} className="v6-rise">
          <h4>{t(item.name)}</h4>
          <p>{t(item.line)}</p>
          <p className="v6-links">
            <StatusTag status={item.status} className="v6-label" />
            {item.demo && <Ext href={item.demo}>{t(ui.demo)}</Ext>}
            {item.repo && <Ext href={item.repo}>{t(ui.repo)}</Ext>}
          </p>
        </li>
      ))}
    </ul>
  )
}

function Body() {
  const { t } = useV()
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".v6-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
        })
        gsap.utils.toArray<HTMLElement>(".v6-ch").forEach((chapter) => {
          const numeral = chapter.querySelector(".v6-numeral")
          gsap.fromTo(
            numeral,
            { yPercent: 18 },
            {
              yPercent: -28,
              ease: "none",
              scrollTrigger: {
                trigger: chapter.querySelector(".v6-opener"),
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          )
        })
        gsap.set(".v6-rise", { opacity: 0, y: 28 })
        ScrollTrigger.batch(".v6-rise", {
          start: "top 96%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.08,
              overwrite: true,
            }),
        })
      })
    },
    { scope }
  )

  return (
    <div ref={scope}>
      <div className="v6-progress" aria-hidden="true" />
      <VHeader brand={<span>{profile.name}</span>} items={nav} />
      <main id="contenido">
        <section className="v6-intro">
          <p className="v6-label">
            {t(profile.role)} · {profile.location}
          </p>
          <h1>{t(profile.headline)}</h1>
          <div className="v6-intro-row">
            <Shot
              shot={profile.portrait}
              sizes="(max-width: 899px) 40vw, 220px"
              priority
              className="v6-portrait"
            />
            <div>
              <p className="v6-lead">{t(profile.intro)}</p>
              <ol className="v6-toc">
                {axes.map((axis, i) => (
                  <li key={axis.id}>
                    <a href={`#capitulo-${i + 1}`}>
                      <span className="v6-label">{roman[i]}</span>
                      {t(axis.title)}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <Chapter axis={axes[0]} n={1}>
          <div id="proyectos" className="v6-inner">
            <h3 className="v6-sub">{t(ui.featured)}</h3>
            {featured.map((project) => (
              <article key={project.id} id={project.id} className="v6-project">
                <div className="v6-project-text">
                  <p className="v6-label v6-rise">
                    {project.index} · {t(project.kicker)}
                  </p>
                  <h4 className="v6-rise">{project.name}</h4>
                  <p className="v6-sum v6-rise">{t(project.summary)}</p>
                  <dl className="v6-story v6-rise">
                    <div>
                      <dt>{t(ui.context)}</dt>
                      <dd>{t(project.context)}</dd>
                    </div>
                    <div>
                      <dt>{t(ui.built)}</dt>
                      <dd>{t(project.built)}</dd>
                    </div>
                    <div>
                      <dt>{t(ui.proof)}</dt>
                      <dd>{t(project.proof)}</dd>
                    </div>
                  </dl>
                  <p className="v6-links v6-rise">
                    <Ext href={project.url}>{project.urlLabel}</Ext>
                    {project.repo && <Ext href={project.repo}>{t(ui.repo)}</Ext>}
                  </p>
                </div>
                <div className="v6-project-side">
                  <figure className="v6-rise">
                    <Shot shot={project.shots[0]} sizes="(max-width: 899px) 100vw, 46vw" />
                  </figure>
                  <dl className="v6-facts v6-rise">
                    <div>
                      <dt>{t(ui.status)}</dt>
                      <dd>
                        <StatusTag status={project.status} />
                      </dd>
                    </div>
                    {project.facts.map((fact) => (
                      <div key={fact.label.es}>
                        <dt>{t(fact.label)}</dt>
                        <dd>{t(fact.value)}</dd>
                      </div>
                    ))}
                    <div>
                      <dt>{t(ui.stack)}</dt>
                      <dd>{project.stack.join(", ")}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
            <div id="prototipos" className="v6-block">
              <h3 className="v6-sub">{t(ui.prototypes)}</h3>
              <Compact items={prototypes} />
            </div>
            <div id="anterior" className="v6-block">
              <h3 className="v6-sub">{t(ui.earlier)}</h3>
              <Compact items={earlier} />
            </div>
          </div>
        </Chapter>

        <Chapter axis={axes[1]} n={2}>
          <div id="premios" className="v6-inner">
            <figure className="v6-wide v6-rise">
              <Shot shot={profile.stage} sizes="(max-width: 1200px) 100vw, 1150px" />
            </figure>
            <h3 className="v6-sub">{t(ui.awards)}</h3>
            <table className="v6-table">
              <thead>
                <tr>
                  <th scope="col">{t(ui.year)}</th>
                  <th scope="col">{t(ui.event)}</th>
                  <th scope="col">{t(ui.project)}</th>
                  <th scope="col">{t(ui.result)}</th>
                </tr>
              </thead>
              <tbody>
                {awards.map((award) => (
                  <tr key={award.id} className="v6-rise">
                    <td className="v6-label">{award.year}</td>
                    <th scope="row">{award.event}</th>
                    <td>{award.project}</td>
                    <td>{t(award.result)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Chapter>

        <Chapter axis={axes[2]} n={3}>
          <div id="comunidad" className="v6-inner">
            <h3 className="v6-sub">{t(ui.community)}</h3>
            <ul className="v6-community">
              {community.map((item) => (
                <li key={item.id} className="v6-rise">
                  <p className="v6-label">{t(item.role)}</p>
                  <h4>{item.url ? <Ext href={item.url}>{item.name}</Ext> : item.name}</h4>
                  <p>{t(item.body)}</p>
                </li>
              ))}
            </ul>
            <div className="v6-block v6-creds-row">
              <figure className="v6-rise">
                <Shot shot={profile.team} sizes="(max-width: 899px) 70vw, 320px" />
              </figure>
              <div>
                <h3 className="v6-sub">{t(ui.credentials)}</h3>
                <ul className="v6-creds">
                  {credentials.map((item) => (
                    <li key={item.es} className="v6-rise">
                      {t(item)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Chapter>

        <section id="contacto" className="v6-contact" aria-labelledby="v6-contact">
          <p className="v6-label">{t(ui.contact)}</p>
          <h2 id="v6-contact">{t(ui.contactLine)}</h2>
          <a className="v6-mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <ul className="v6-links">
            {profile.links.map((link) => (
              <li key={link.href}>
                <Ext href={link.href}>{link.label}</Ext>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="v6-footer v6-label">
        <p>
          {profile.name} · {profile.location}
        </p>
      </footer>
    </div>
  )
}

export function V6() {
  return (
    <VariantShell id="v6" defaultTheme="light">
      <Body />
    </VariantShell>
  )
}
