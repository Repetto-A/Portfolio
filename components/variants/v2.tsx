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
        <section className="v2-grid v2-hero">
          <p className="v2-tag v2-c1">00</p>
          <h1>{t(profile.headline)}</h1>
          <dl className="v2-meta">
            <div>
              <dt>{t(ui.about)}</dt>
              <dd>{t(profile.role)}</dd>
            </div>
            <div>
              <dt>Base</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>{t(ui.contact)}</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
          </dl>
          <p className="v2-intro">{t(profile.intro)}</p>
        </section>

        <section className="v2-grid v2-row" aria-labelledby="v2-axes">
          <h2 id="v2-axes" className="v2-tag v2-c1">
            {t(ui.axes)}
          </h2>
          <ol className="v2-axes">
            {axes.map((axis) => (
              <li key={axis.id}>
                <span className="v2-idx">{axis.index}</span>
                <h3>{t(axis.title)}</h3>
                <p>{t(axis.body)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="v2-grid v2-row" aria-labelledby="v2-creds">
          <h2 id="v2-creds" className="v2-tag v2-c1">
            {t(ui.credentials)}
          </h2>
          <ol className="v2-creds">
            {credentials.map((item, i) => (
              <li key={item.es}>
                <span className="v2-idx">{String(i + 1).padStart(2, "0")}</span>
                {t(item)}
              </li>
            ))}
          </ol>
        </section>

        <section id="proyectos" aria-labelledby="v2-projects">
          <div className="v2-grid v2-row v2-title">
            <p className="v2-tag v2-c1">01</p>
            <h2 id="v2-projects">{t(ui.featured)}</h2>
          </div>
          {featured.map((project) => (
            <article key={project.id} id={project.id} className="v2-grid v2-project">
              <p className="v2-idx v2-big">{project.index}</p>
              <div className="v2-phead">
                <p className="v2-tag">{t(project.kicker)}</p>
                <h3>{project.name}</h3>
                <p className="v2-sum">{t(project.summary)}</p>
                <dl className="v2-facts">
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
                    <dd>{project.stack.join(" / ")}</dd>
                  </div>
                </dl>
                <p className="v2-links">
                  <Ext href={project.url}>{project.urlLabel}</Ext>
                  {project.repo && <Ext href={project.repo}>{t(ui.repo)}</Ext>}
                </p>
              </div>
              <div className="v2-shots">
                {project.shots.map((shot) => (
                  <Shot key={shot.src} shot={shot} sizes="(max-width: 899px) 100vw, 50vw" />
                ))}
              </div>
              <div className="v2-case">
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
            </article>
          ))}
        </section>

        <section id="comunidad" className="v2-grid v2-row" aria-labelledby="v2-community">
          <p className="v2-tag v2-c1">02</p>
          <h2 id="v2-community" className="v2-h2">
            {t(ui.community)}
          </h2>
          <ul className="v2-axes v2-comm">
            {community.map((item) => (
              <li key={item.id}>
                <span className="v2-tag">{t(item.role)}</span>
                <h3>{item.url ? <Ext href={item.url}>{item.name}</Ext> : item.name}</h3>
                <p>{t(item.body)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="premios" className="v2-grid v2-row" aria-labelledby="v2-awards">
          <p className="v2-tag v2-c1">03</p>
          <h2 id="v2-awards" className="v2-h2">
            {t(ui.awards)}
          </h2>
          <div className="v2-wide">
            <table className="v2-table">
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
                    <td className="v2-idx">{award.year}</td>
                    <th scope="row">{award.event}</th>
                    <td>{award.project}</td>
                    <td>{t(award.result)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="prototipos" className="v2-grid v2-row" aria-labelledby="v2-proto">
          <p className="v2-tag v2-c1">04</p>
          <h2 id="v2-proto" className="v2-h2">
            {t(ui.prototypes)}
          </h2>
          <ul className="v2-wide v2-list">
            {prototypes.map((item) => (
              <li key={item.id}>
                <h3>{t(item.name)}</h3>
                <p>{t(item.line)}</p>
                <StatusTag status={item.status} />
                <span className="v2-links">
                  {item.repo && <Ext href={item.repo}>{t(ui.repo)}</Ext>}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="anterior" className="v2-grid v2-row" aria-labelledby="v2-earlier">
          <p className="v2-tag v2-c1">05</p>
          <h2 id="v2-earlier" className="v2-h2">
            {t(ui.earlier)}
          </h2>
          <ul className="v2-wide v2-list">
            {earlier.map((item) => (
              <li key={item.id}>
                <h3>{t(item.name)}</h3>
                <p>{t(item.line)}</p>
                <StatusTag status={item.status} />
                <span className="v2-links">
                  {item.demo && <Ext href={item.demo}>{t(ui.demo)}</Ext>}
                  {item.repo && <Ext href={item.repo}>{t(ui.repo)}</Ext>}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contacto" className="v2-grid v2-row v2-contact" aria-labelledby="v2-contact">
          <p className="v2-tag v2-c1">06</p>
          <h2 id="v2-contact">{t(ui.contactLine)}</h2>
          <div className="v2-contact-links">
            <a className="v2-mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <ul>
              {profile.links.map((link) => (
                <li key={link.href}>
                  <Ext href={link.href}>{link.label}</Ext>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer className="v2-grid v2-footer">
        <p>{profile.name}</p>
        <p>{profile.location}</p>
      </footer>
    </>
  )
}

export function V2() {
  return (
    <VariantShell id="v2" defaultTheme="dark">
      <Body />
    </VariantShell>
  )
}
