"use client"

import { useState } from "react"
import Image from "next/image"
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
  type CompactProject,
} from "@/content/curated"
import { Ext, Shot, StatusTag, VHeader, VariantShell, useV } from "./shared"

const pad = (n: number) => String(n).padStart(2, "0")

function CompactRows({ items, start }: { items: CompactProject[]; start: number }) {
  const { t } = useV()
  return (
    <ol className="v5-rows">
      {items.map((item, i) => (
        <li key={item.id} className="v5-row v5-row-static">
          <span className="v5-n">{pad(start + i)}</span>
          <div className="v5-row-main">
            <h3>{t(item.name)}</h3>
            <p>{t(item.line)}</p>
            <p className="v5-links">
              {item.demo && <Ext href={item.demo}>{t(ui.demo)}</Ext>}
              {item.repo && <Ext href={item.repo}>{t(ui.repo)}</Ext>}
            </p>
          </div>
          <StatusTag status={item.status} className="v5-meta" />
        </li>
      ))}
    </ol>
  )
}

function Body() {
  const { t } = useV()
  const [active, setActive] = useState(featured[0].id)
  const [open, setOpen] = useState<string[]>([])
  const current = featured.find((project) => project.id === active) ?? featured[0]

  const toggle = (id: string) =>
    setOpen((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))

  const n = {
    community: featured.length + 1,
    awards: featured.length + community.length + 1,
    proto: featured.length + community.length + awards.length + 1,
    earlier: featured.length + community.length + awards.length + prototypes.length + 1,
  }
  const [technical, setTechnical] = useState(false)

  return (
    <>
      <VHeader brand={<span>repetto-a / {t(ui.index).toLowerCase()}</span>} />
      <main id="contenido">
        <section className="v5-hero">
          <Shot shot={profile.portrait} sizes="96px" className="v5-portrait" priority />
          <div>
            <h1>{profile.name}</h1>
            <p>
              {t(profile.role)} · {profile.location}
            </p>
          </div>
          <div className="vx-actions">
            <a href={`mailto:${profile.email}`}>{t(ui.conversation)} ↗</a>
            <a href={profile.links[0].href}>GitHub ↗</a>
          </div>
        </section>
        <div className="v5-switch">
          <span className="v5-meta">{t({ es: "Enfoque", en: "View" })}</span>
          <button type="button" aria-pressed={!technical} onClick={() => setTechnical(false)}>
            {t(ui.business)}
          </button>
          <button type="button" aria-pressed={technical} onClick={() => setTechnical(true)}>
            {t(ui.engineering)}
          </button>
        </div>
        <div className="v5-layout">
          <div className="v5-index">
            <section id="proyectos" aria-labelledby="v5-projects">
              <h2 id="v5-projects" className="v5-sec">
                <span>A</span>
                {t(ui.featured)}
              </h2>
              <ol className="v5-rows">
                {featured.map((project) => {
                  const isOpen = open.includes(project.id)
                  const showCode = technical && project.repo
                  return (
                    <li
                      key={project.id}
                      id={project.id}
                      className="v5-item"
                      data-active={active === project.id}
                      onMouseEnter={() => setActive(project.id)}
                      onFocus={() => setActive(project.id)}
                    >
                      <div className="v5-entry">
                        <h3>
                          <button
                            type="button"
                            className="v5-row"
                            aria-expanded={isOpen}
                            aria-controls={`v5-panel-${project.id}`}
                            onClick={() => toggle(project.id)}
                          >
                            <span className="v5-n">{project.index}</span>
                            <span className="v5-row-main">
                              <span className="v5-name">{project.name}</span>
                              <span className="v5-kicker">
                                {technical ? project.stack.join(" · ") : t(project.outcome)}
                              </span>
                            </span>
                            <span className="v5-sign" aria-hidden="true">
                              {isOpen ? "−" : "+"}
                            </span>
                          </button>
                        </h3>
                        <a
                          href={showCode || project.url}
                          aria-label={`${showCode ? t(ui.code) : t(ui.visit)}: ${project.name}`}
                        >
                          {showCode ? "GitHub" : t(ui.visit)} ↗
                        </a>
                      </div>
                      <div id={`v5-panel-${project.id}`} className="v5-panel" hidden={!isOpen}>
                        <p className="v5-meta">
                          {t(project.kicker)} · <StatusTag status={project.status} />
                        </p>
                        <p className="v5-sum">{t(project.summary)}</p>
                        <div className="v5-case">
                          <div>
                            <h4>{t(ui.context)}</h4>
                            <p>{t(project.context)}</p>
                          </div>
                          <div>
                            <h4>{t(ui.built)}</h4>
                            <p>{t(project.built)}</p>
                          </div>
                          <div>
                            <h4>{t(ui.proof)}</h4>
                            <p>{t(project.proof)}</p>
                          </div>
                        </div>
                        <dl className="v5-facts">
                          {project.facts.map((fact) => (
                            <div key={fact.label.es}>
                              <dt>{t(fact.label)}</dt>
                              <dd>{t(fact.value)}</dd>
                            </div>
                          ))}
                          <div>
                            <dt>{t(ui.stack)}</dt>
                            <dd>{project.stack.join(" · ")}</dd>
                          </div>
                        </dl>
                        <div className="v5-shots">
                          {project.shots.map((shot) => (
                            <Shot
                              key={shot.src}
                              shot={shot}
                              sizes="(max-width: 899px) 100vw, 380px"
                            />
                          ))}
                        </div>
                        <p className="v5-links">
                          <Ext href={project.url}>{project.urlLabel}</Ext>
                          {project.repo && <Ext href={project.repo}>{t(ui.repo)}</Ext>}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </section>

            <section id="comunidad" aria-labelledby="v5-community">
              <h2 id="v5-community" className="v5-sec">
                <span>B</span>
                {t(ui.community)}
              </h2>
              <ol className="v5-rows">
                {community.map((item, i) => (
                  <li key={item.id} className="v5-row v5-row-static">
                    <span className="v5-n">{pad(n.community + i)}</span>
                    <div className="v5-row-main">
                      <h3>{item.url ? <Ext href={item.url}>{item.name}</Ext> : item.name}</h3>
                      <p>{t(item.body)}</p>
                    </div>
                    <span className="v5-meta">{t(item.role)}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section id="premios" aria-labelledby="v5-awards">
              <h2 id="v5-awards" className="v5-sec">
                <span>C</span>
                {t(ui.awards)}
              </h2>
              <table className="v5-table">
                <thead>
                  <tr>
                    <th scope="col">N.</th>
                    <th scope="col">{t(ui.event)}</th>
                    <th scope="col">{t(ui.project)}</th>
                    <th scope="col">{t(ui.result)}</th>
                    <th scope="col">{t(ui.year)}</th>
                  </tr>
                </thead>
                <tbody>
                  {awards.map((award, i) => (
                    <tr key={award.id}>
                      <td className="v5-n">{pad(n.awards + i)}</td>
                      <th scope="row">{award.event}</th>
                      <td>{award.project}</td>
                      <td>{t(award.result)}</td>
                      <td className="v5-meta">{award.year}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section id="prototipos" aria-labelledby="v5-proto">
              <h2 id="v5-proto" className="v5-sec">
                <span>D</span>
                {t(ui.prototypes)}
              </h2>
              <CompactRows items={prototypes} start={n.proto} />
            </section>

            <section id="anterior" aria-labelledby="v5-earlier">
              <h2 id="v5-earlier" className="v5-sec">
                <span>E</span>
                {t(ui.earlier)}
              </h2>
              <CompactRows items={earlier} start={n.earlier} />
            </section>

            <section aria-labelledby="v5-axes">
              <h2 id="v5-axes" className="v5-sec">
                <span>F</span>
                {t(ui.axes)}
              </h2>
              <ol className="v5-rows">
                {axes.map((axis) => (
                  <li key={axis.id} className="v5-row v5-row-static">
                    <span className="v5-n">F{axis.index.slice(1)}</span>
                    <div className="v5-row-main">
                      <h3>{t(axis.title)}</h3>
                      <p>{t(axis.body)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="v5-creds">
              <h2 id="v5-creds" className="v5-sec">
                <span>G</span>
                {t(ui.credentials)}
              </h2>
              <ul className="v5-creds">
                {credentials.map((item, i) => (
                  <li key={item.es}>
                    <span className="v5-n">G{i + 1}</span>
                    {t(item)}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="v5-preview">
            <div className="v5-preview-frame" key={current.id}>
              <Image
                src={current.shots[0].src}
                width={current.shots[0].width}
                height={current.shots[0].height}
                alt={t(current.shots[0].alt)}
                sizes="420px"
              />
            </div>
            <h2>{current.name}</h2>
            <p>{t(technical ? current.built : current.proof)}</p>
            <div className="v5-links">
              <Ext href={current.url}>{t(ui.visit)}</Ext>
              {current.repo && <Ext href={current.repo}>{t(ui.code)}</Ext>}
            </div>
          </aside>
        </div>

        <section id="contacto" className="v5-contact" aria-labelledby="v5-contact">
          <Shot shot={profile.portrait} sizes="96px" className="v5-portrait" />
          <div>
            <h2 id="v5-contact">{t(ui.contactLine)}</h2>
            <p className="v5-links">
              <a className="vx-ext" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              {profile.links.map((link) => (
                <Ext key={link.href} href={link.href}>
                  {link.label}
                </Ext>
              ))}
            </p>
          </div>
        </section>
      </main>
      <footer className="v5-footer v5-meta">
        <p>{profile.name}</p>
        <p>{profile.location}</p>
      </footer>
    </>
  )
}

export function V5() {
  return (
    <VariantShell id="v5" defaultTheme="dark">
      <Body />
    </VariantShell>
  )
}
