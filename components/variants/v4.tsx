"use client"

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

function Body() {
  const { t } = useV()
  return (
    <>
      <VHeader brand={<span>A. Repetto</span>} />
      <main id="contenido">
        <section className="v4-poster">
          <div className="v4-mono v4-byline">
            <span>{profile.name}</span>
            <span>{t(profile.role)}</span>
            <span>{profile.location}</span>
          </div>
          <div className="v4-story">
            <div>
              <p className="v4-mono">Platanus Hack / 2026</p>
              <h1>
                <span>~36 h</span>ConSentinel
              </h1>
              <p className="v4-intro">
                {t({
                  es: "Construí el motor de riesgo y el servidor MCP que deciden cuándo un agente de IA puede mover dinero.",
                  en: "I built the risk engine and MCP server that determine when an AI agent can move money.",
                })}
              </p>
              <strong>{t(featured[3].facts[0].value)}</strong>
            </div>
            <Shot shot={featured[3].shots[0]} sizes="(max-width: 799px) 100vw, 52vw" priority />
          </div>
          <div className="v4-choices v4-mono">
            <a href="#consentinel">{t(ui.readCase)} ↓</a>
            <a href={featured[3].repo}>{t(ui.code)} ↗</a>
            <a href={`mailto:${profile.email}`}>{t(ui.conversation)} ↗</a>
          </div>
        </section>
        <section id="proyectos" aria-labelledby="v4-projects">
          <h2 id="v4-projects" className="v4-giant">
            {t(ui.featured)}
          </h2>
          {featured.map((project) => (
            <article key={project.id} id={project.id} className="v4-project">
              <header className="v4-phead">
                <span className="v4-mono">{project.index}</span>
                <h3>{project.name}</h3>
                <span className="v4-mono v4-right">
                  {t(project.kicker)} · <StatusTag status={project.status} />
                </span>
              </header>
              <div className="v4-pgrid">
                <div className="v4-cell v4-ptext">
                  <p className="v4-sum">{t(project.summary)}</p>
                  <h4 className="v4-mono">{t(ui.context)}</h4>
                  <p>{t(project.context)}</p>
                  <h4 className="v4-mono">{t(ui.built)}</h4>
                  <p>{t(project.built)}</p>
                  <h4 className="v4-mono">{t(ui.proof)}</h4>
                  <p>{t(project.proof)}</p>
                </div>
                <div className="v4-pside">
                  <div className="v4-pimg">
                    <Shot shot={project.shots[0]} sizes="(max-width: 899px) 100vw, 50vw" />
                  </div>
                  <dl className="v4-facts">
                    {project.facts.map((fact) => (
                      <div key={fact.label.es} className="v4-cell">
                        <dt className="v4-mono">{t(fact.label)}</dt>
                        <dd>{t(fact.value)}</dd>
                      </div>
                    ))}
                    <div className="v4-cell v4-span">
                      <dt className="v4-mono">{t(ui.stack)}</dt>
                      <dd>{project.stack.join(" · ")}</dd>
                    </div>
                  </dl>
                  <p className="v4-btns">
                    <Ext href={project.url}>{project.urlLabel}</Ext>
                    {project.repo && <Ext href={project.repo}>{t(ui.repo)}</Ext>}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section id="comunidad" className="v4-block" aria-labelledby="v4-community">
          <h2 id="v4-community" className="v4-giant">
            {t(ui.community)}
          </h2>
          <ul className="v4-three">
            {community.map((item) => (
              <li key={item.id} className="v4-cell">
                <span className="v4-mono">{t(item.role)}</span>
                <h3>{item.url ? <Ext href={item.url}>{item.name}</Ext> : item.name}</h3>
                <p>{t(item.body)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="premios" className="v4-block" aria-labelledby="v4-awards">
          <h2 id="v4-awards" className="v4-giant">
            {t(ui.awards)}
          </h2>
          <table className="v4-table">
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
                <tr key={award.id}>
                  <td className="v4-mono">{award.year}</td>
                  <th scope="row">{award.event}</th>
                  <td>{award.project}</td>
                  <td>{t(award.result)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section id="prototipos" className="v4-block" aria-labelledby="v4-proto">
          <h2 id="v4-proto" className="v4-label">
            {t(ui.prototypes)}
          </h2>
          <ul className="v4-rows">
            {prototypes.map((item) => (
              <li key={item.id}>
                <h3>{t(item.name)}</h3>
                <p>{t(item.line)}</p>
                <StatusTag status={item.status} className="v4-mono" />
                <span className="v4-rowlinks">
                  {item.repo && <Ext href={item.repo}>{t(ui.repo)}</Ext>}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="v4-block" aria-labelledby="v4-axes">
          <h2 id="v4-axes" className="v4-label">
            {t(ui.axes)}
          </h2>
          <ol className="v4-three">
            {axes.map((axis) => (
              <li key={axis.id} className="v4-cell">
                <span className="v4-mono">{axis.index}</span>
                <h3>{t(axis.title)}</h3>
                <p>{t(axis.body)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="v4-block" aria-labelledby="v4-creds">
          <h2 id="v4-creds" className="v4-label">
            {t(ui.credentials)}
          </h2>
          <ul className="v4-creds">
            {credentials.map((item) => (
              <li key={item.es} className="v4-cell">
                {t(item)}
              </li>
            ))}
          </ul>
        </section>

        <section id="anterior" className="v4-block" aria-labelledby="v4-earlier">
          <h2 id="v4-earlier" className="v4-label">
            {t(ui.earlier)}
          </h2>
          <ul className="v4-rows">
            {earlier.map((item) => (
              <li key={item.id}>
                <h3>{t(item.name)}</h3>
                <p>{t(item.line)}</p>
                <StatusTag status={item.status} className="v4-mono" />
                <span className="v4-rowlinks">
                  {item.demo && <Ext href={item.demo}>{t(ui.demo)}</Ext>}
                  {item.repo && <Ext href={item.repo}>{t(ui.repo)}</Ext>}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contacto" className="v4-contact" aria-labelledby="v4-contact">
          <h2 id="v4-contact" className="v4-label">
            {t(ui.contactLine)}
          </h2>
          <a className="v4-mail" href={`mailto:${profile.email}`}>
            {t(ui.write)}
            <span aria-hidden="true"> →</span>
          </a>
          <ul className="v4-btns">
            {profile.links.map((link) => (
              <li key={link.href}>
                <Ext href={link.href}>{link.label}</Ext>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="v4-footer v4-mono">
        <p>{profile.name}</p>
        <p>{profile.email}</p>
        <p>{profile.location}</p>
      </footer>
    </>
  )
}

export function V4() {
  return (
    <VariantShell id="v4" defaultTheme="system">
      <Body />
    </VariantShell>
  )
}
