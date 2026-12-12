"use client"

import { useEffect, useRef } from "react"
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
} from "@/content/curated"
import { Ext, Shot, StatusTag, VHeader, VariantShell, useV } from "./shared"

/** Fades blocks in once as they enter the viewport. Content stays visible without JS. */
function useReveal() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.setAttribute("data-reveal", "in")
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: "0px 0px -8% 0px" }
    )
    items.forEach((item) => {
      if (item.getBoundingClientRect().top > innerHeight) {
        item.setAttribute("data-reveal", "out")
        observer.observe(item)
      }
    })
    return () => observer.disconnect()
  }, [])
  return ref
}

function Body() {
  const { t } = useV()
  const ref = useReveal()
  return (
    <>
      <VHeader brand={<span>{profile.name}</span>} />
      <main id="contenido" ref={ref}>
        <section className="v3-hero">
          <div>
            <p className="v3-pill">
              {t(profile.role)} · {profile.location}
            </p>
            <h1>
              {t({ es: "Soy Alejandro.", en: "I’m Alejandro." })}{" "}
              <span>{t({ es: "Fundé NEXA.", en: "I started NEXA." })}</span>
            </h1>
            <p className="v3-lead">
              {t({
                es: "Cada comunidad tech tenía su propio calendario. Armé una agenda compartida. Hoy NEXA conecta a más de 50 comunidades y más de 300.000 builders en LATAM.",
                en: "Each tech community had its own calendar. I built a shared one. Today NEXA connects over 50 communities and over 300,000 builders across Latin America.",
              })}
            </p>
            <p className="v3-actions">
              <a className="v3-btn" href="#nexa">
                {t({ es: "Conocé NEXA", en: "Explore NEXA" })} ↓
              </a>
              <a className="v3-btn v3-btn-ghost" href={`mailto:${profile.email}`}>
                {t(ui.conversation)} ↗
              </a>
            </p>
          </div>
          <div className="v3-album">
            <Shot
              shot={profile.portrait}
              sizes="(max-width: 899px) 64vw, 410px"
              priority
              className="v3-portrait"
            />
            <a href="#farmhero">
              <Shot shot={profile.team} sizes="(max-width: 899px) 30vw, 175px" />
              NASA Space Apps ↘
            </a>
          </div>
        </section>
        <div className="v3-work">
          {community.map((item) => (
            <a key={item.id} href={item.url || "#comunidad"}>
              <span>{t(item.role)} ↗</span>
              <strong>{item.name}</strong>
              {t(item.body)}
            </a>
          ))}
        </div>
        <section id="proyectos" className="v3-section" aria-labelledby="v3-projects">
          <h2 id="v3-projects" className="v3-h2">
            {t(ui.featured)}
          </h2>
          {featured.map((project) => (
            <article key={project.id} id={project.id} className="v3-project" data-reveal="">
              <div className="v3-project-media">
                <Shot shot={project.shots[0]} sizes="(max-width: 899px) 100vw, 620px" />
              </div>
              <div className="v3-project-body">
                <p className="v3-pill">
                  {project.index} · {t(project.kicker)}
                </p>
                <h3>{project.name}</h3>
                <p className="v3-sum">{t(project.summary)}</p>
                <dl className="v3-facts">
                  {project.facts.map((fact) => (
                    <div key={fact.label.es}>
                      <dt>{t(fact.label)}</dt>
                      <dd>{t(fact.value)}</dd>
                    </div>
                  ))}
                  <div>
                    <dt>{t(ui.status)}</dt>
                    <dd>
                      <StatusTag status={project.status} />
                    </dd>
                  </div>
                </dl>
                <details className="v3-details">
                  <summary>
                    {t(ui.caseStudy)}
                    <span aria-hidden="true" className="v3-plus" />
                  </summary>
                  <div className="v3-case">
                    <h4>{t(ui.context)}</h4>
                    <p>{t(project.context)}</p>
                    <h4>{t(ui.built)}</h4>
                    <p>{t(project.built)}</p>
                    <h4>{t(ui.proof)}</h4>
                    <p>{t(project.proof)}</p>
                    <h4>{t(ui.stack)}</h4>
                    <p>{project.stack.join(", ")}</p>
                    {project.shots[1] && (
                      <Shot shot={project.shots[1]} sizes="(max-width: 899px) 100vw, 520px" />
                    )}
                  </div>
                </details>
                <p className="v3-links">
                  <Ext href={project.url}>{project.urlLabel}</Ext>
                  {project.repo && <Ext href={project.repo}>{t(ui.repo)}</Ext>}
                </p>
              </div>
            </article>
          ))}
        </section>

        <section id="comunidad" className="v3-section" aria-labelledby="v3-community">
          <h2 id="v3-community" className="v3-h2">
            {t(ui.community)}
          </h2>
          <ul className="v3-three">
            {community.map((item) => (
              <li key={item.id} className="v3-card" data-reveal="">
                <span className="v3-pill">{t(item.role)}</span>
                <h3>{item.url ? <Ext href={item.url}>{item.name}</Ext> : item.name}</h3>
                <p>{t(item.body)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="premios" className="v3-section" aria-labelledby="v3-awards">
          <h2 id="v3-awards" className="v3-h2">
            {t(ui.awards)}
          </h2>
          <div className="v3-card v3-tablecard" data-reveal="">
            <table className="v3-table">
              <thead>
                <tr>
                  <th scope="col">{t(ui.event)}</th>
                  <th scope="col">{t(ui.year)}</th>
                  <th scope="col">{t(ui.project)}</th>
                  <th scope="col">{t(ui.result)}</th>
                </tr>
              </thead>
              <tbody>
                {awards.map((award) => (
                  <tr key={award.id}>
                    <th scope="row">{award.event}</th>
                    <td>{award.year}</td>
                    <td>{award.project}</td>
                    <td>{t(award.result)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="prototipos" className="v3-section" aria-labelledby="v3-proto">
          <h2 id="v3-proto" className="v3-h2">
            {t(ui.prototypes)}
          </h2>
          <ul className="v3-list">
            {prototypes.map((item) => (
              <li key={item.id} className="v3-card">
                <StatusTag status={item.status} className="v3-pill" />
                <h3>{t(item.name)}</h3>
                <p>{t(item.line)}</p>
                <p className="v3-links">{item.repo && <Ext href={item.repo}>{t(ui.repo)}</Ext>}</p>
              </li>
            ))}
          </ul>
        </section>

        <figure className="v3-stage">
          <Shot shot={profile.stage} sizes="(max-width: 1240px) 100vw, 1200px" />
        </figure>

        <section className="v3-section" aria-labelledby="v3-axes">
          <h2 id="v3-axes" className="v3-eyebrow">
            {t(ui.axes)}
          </h2>
          <ol className="v3-three">
            {axes.map((axis) => (
              <li key={axis.id} className="v3-card" data-reveal="">
                <span className="v3-num">{axis.index}</span>
                <h3>{t(axis.title)}</h3>
                <p>{t(axis.body)}</p>
              </li>
            ))}
          </ol>
          <div className="v3-creds-wrap" data-reveal="">
            <Shot
              shot={profile.pitch}
              sizes="(max-width: 899px) 100vw, 380px"
              className="v3-team"
            />
            <div>
              <h2 className="v3-eyebrow">{t(ui.credentials)}</h2>
              <ul className="v3-creds">
                {credentials.map((item) => (
                  <li key={item.es}>{t(item)}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="anterior" className="v3-section" aria-labelledby="v3-earlier">
          <h2 id="v3-earlier" className="v3-h2">
            {t(ui.earlier)}
          </h2>
          <ul className="v3-list v3-list-grid">
            {earlier.map((item) => (
              <li key={item.id} className="v3-card" data-reveal="">
                <StatusTag status={item.status} className="v3-pill" />
                <h3>{t(item.name)}</h3>
                <p>{t(item.line)}</p>
                <p className="v3-links">
                  {item.demo && <Ext href={item.demo}>{t(ui.demo)}</Ext>}
                  {item.repo && <Ext href={item.repo}>{t(ui.repo)}</Ext>}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contacto" className="v3-section" aria-labelledby="v3-contact">
          <div className="v3-card v3-contact">
            <h2 id="v3-contact">{t(ui.contactLine)}</h2>
            <p className="v3-actions">
              <a className="v3-btn" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </p>
            <ul className="v3-links">
              {profile.links.map((link) => (
                <li key={link.href}>
                  <Ext href={link.href}>{link.label}</Ext>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer className="v3-footer">
        <p>
          {profile.name} · {profile.location}
        </p>
      </footer>
    </>
  )
}

export function V3() {
  return (
    <VariantShell id="v3" defaultTheme="light">
      <Body />
    </VariantShell>
  )
}
