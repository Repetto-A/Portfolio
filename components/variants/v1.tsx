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
      <VHeader brand={<span>{profile.name}</span>} />
      <main id="contenido">
        <section className="v1-cover">
          <div className="v1-story">
            <p className="v1-kicker">
              {t(profile.role)} / {profile.location}
            </p>
            <h1>
              {t({ es: "Una fábrica,", en: "One factory," })}{" "}
              <em>{t({ es: "demasiadas planillas.", en: "too many spreadsheets." })}</em>
            </h1>
            <p>
              {t({
                es: "Agromaq necesitaba cotizar maquinaria sin juntar datos de distintas planillas. Construí un sistema que conecta cada presupuesto con el cliente, el pedido y el stock.",
                en: "Agromaq needed to quote machinery without piecing together spreadsheets. I built a system that connects each quote to the customer, order and inventory.",
              })}
            </p>
            <div className="vx-actions">
              <a href="#agromaq">{t(ui.readCase)} ↓</a>
              <a href={`mailto:${profile.email}`}>
                {t({ es: "Hablemos de tu caso", en: "Tell me about yours" })} ↗
              </a>
            </div>
          </div>
          <figure>
            <div className="v1-print">
              <Shot shot={featured[4].shots[0]} sizes="(max-width: 899px) 90vw, 550px" priority />
            </div>
            <figcaption>
              Fig. 01 / Agromaq{" "}
              <span>{t({ es: "Cotización lista para emitir", en: "Quote ready to issue" })}</span>
            </figcaption>
          </figure>
        </section>
        <div className="v1-notes">
          <a href="#nexa">
            <span className="v1-kicker">NEXA ↘</span>
            {t({
              es: "Fundé una red de más de 50 comunidades.",
              en: "I founded a network of over 50 communities.",
            })}
          </a>
          <a href="#somos-huella">
            <span className="v1-kicker">Somos Huella ↘</span>
            {t({
              es: "La IA compara rostros. Una persona verifica.",
              en: "AI compares faces. A human verifies.",
            })}
          </a>
          <a href="#comunidad">
            <span className="v1-kicker">UCEL / CRIA ↘</span>
            {t({
              es: "Enseño IA a profesionales y equipos.",
              en: "I teach AI to professionals and teams.",
            })}
          </a>
        </div>
        <section id="proyectos" className="v1-section">
          <header className="v1-sechead">
            <p className="v1-label">{t(ui.index)}</p>
            <h2>{t(ui.featured)}</h2>
          </header>
          <ol className="v1-toc">
            {featured.map((project) => (
              <li key={project.id}>
                <a href={`#${project.id}`}>
                  <span className="v1-num">{project.index}</span>
                  <span className="v1-toc-name">{project.name}</span>
                  <span className="v1-toc-kicker">{t(project.kicker)}</span>
                </a>
              </li>
            ))}
          </ol>

          {featured.map((project) => (
            <article key={project.id} id={project.id} className="v1-article">
              <div className="v1-cols">
                <div className="v1-main">
                  <p className="v1-label">
                    {project.index} · {t(project.kicker)}
                  </p>
                  <h3>{project.name}</h3>
                  <p className="v1-lead">{t(project.summary)}</p>
                  <h4>{t(ui.context)}</h4>
                  <p>{t(project.context)}</p>
                  <h4>{t(ui.built)}</h4>
                  <p>{t(project.built)}</p>
                  <h4>{t(ui.proof)}</h4>
                  <p>{t(project.proof)}</p>
                  <p className="v1-links">
                    <Ext href={project.url}>{project.urlLabel}</Ext>
                    {project.repo && <Ext href={project.repo}>{t(ui.repo)}</Ext>}
                  </p>
                </div>
                <aside className="v1-margin" aria-label={`${t(ui.note)}: ${project.name}`}>
                  <dl className="v1-facts">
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
                </aside>
              </div>
              <div className="v1-plates" data-count={project.shots.length}>
                {project.shots.map((shot, i) => (
                  <figure key={shot.src}>
                    <Shot shot={shot} sizes="(max-width: 899px) 100vw, 560px" />
                    <figcaption>
                      Fig. {project.index}.{i + 1} · {t(shot.alt)}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section id="comunidad" className="v1-section">
          <header className="v1-sechead">
            <p className="v1-label">BOTR · UCEL · CRIA</p>
            <h2>{t(ui.community)}</h2>
          </header>
          <ul className="v1-community">
            {community.map((item) => (
              <li key={item.id}>
                <p className="v1-label">{t(item.role)}</p>
                <h3>{item.url ? <Ext href={item.url}>{item.name}</Ext> : item.name}</h3>
                <p>{t(item.body)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="premios" className="v1-section">
          <header className="v1-sechead">
            <p className="v1-label">2022 · 2026</p>
            <h2>{t(ui.awards)}</h2>
          </header>
          <div className="v1-tablewrap">
            <table className="v1-table">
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
                    <td>{award.year}</td>
                    <th scope="row">{award.event}</th>
                    <td>{award.project}</td>
                    <td>{t(award.result)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="prototipos" className="v1-section">
          <header className="v1-sechead">
            <p className="v1-label">{t(ui.note)}</p>
            <h2>{t(ui.prototypes)}</h2>
          </header>
          <ul className="v1-list">
            {prototypes.map((item) => (
              <li key={item.id}>
                <h3>{t(item.name)}</h3>
                <p>{t(item.line)}</p>
                <p className="v1-meta">
                  <StatusTag status={item.status} />
                  {item.repo && <Ext href={item.repo}>{t(ui.repo)}</Ext>}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="v1-section">
          <div className="v1-cols">
            <div className="v1-main">
              <h2>{t(ui.about)}</h2>
              <ol className="v1-axes">
                {axes.map((axis) => (
                  <li key={axis.id}>
                    <span className="v1-num">{axis.index}</span>
                    <h2>{t(axis.title)}</h2>
                    <p>{t(axis.body)}</p>
                  </li>
                ))}
              </ol>
            </div>
            <aside className="v1-margin" aria-label={t(ui.credentials)}>
              <Shot
                shot={profile.portrait}
                sizes="(max-width: 899px) 120px, 200px"
                className="v1-portrait"
              />
              <p className="v1-label">{t(ui.credentials)}</p>
              <ul className="v1-creds">
                {credentials.map((item) => (
                  <li key={item.es}>{t(item)}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section id="anterior" className="v1-section">
          <header className="v1-sechead">
            <p className="v1-label">{t(ui.index)}</p>
            <h2>{t(ui.earlier)}</h2>
          </header>
          <ul className="v1-list">
            {earlier.map((item) => (
              <li key={item.id}>
                <h3>{t(item.name)}</h3>
                <p>{t(item.line)}</p>
                <p className="v1-meta">
                  <StatusTag status={item.status} />
                  {item.demo && <Ext href={item.demo}>{t(ui.demo)}</Ext>}
                  {item.repo && <Ext href={item.repo}>{t(ui.repo)}</Ext>}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contacto" className="v1-section v1-contact">
          <p className="v1-label">{t(ui.contact)}</p>
          <h2>{t(ui.contactLine)}</h2>
          <p>
            <a className="v1-mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </p>
          <ul className="v1-social">
            {profile.links.map((link) => (
              <li key={link.href}>
                <Ext href={link.href}>{link.label}</Ext>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="v1-footer">
        <p>
          {profile.name} · {profile.location}
        </p>
      </footer>
    </>
  )
}

export function V1() {
  return (
    <VariantShell id="v1" defaultTheme="light">
      <Body />
    </VariantShell>
  )
}
