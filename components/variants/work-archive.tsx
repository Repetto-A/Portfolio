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
import { Ext, Shot, StatusTag, useV } from "./shared"

export function WorkArchive() {
  const { t } = useV()
  return (
    <section id="proyectos" className="tr-block tr-archive">
      <p className="tr-tag">
        {t(profile.role)} / {profile.location}
      </p>
      <h2>{t({ es: "Qué construí", en: "What I’ve built" })}</h2>
      {featured.map((project) => (
        <details key={project.id} id={project.id}>
          <summary>
            <strong>{project.name}</strong>
            <span>{t(project.outcome)}</span>
          </summary>
          <div className="tr-case">
            <div>
              <Shot shot={project.shots[0]} sizes="(max-width: 800px) 90vw, 480px" />
              <div className="tr-links">
                <Ext href={project.url}>{project.urlLabel}</Ext>
                {project.repo && <Ext href={project.repo}>{t(ui.repo)}</Ext>}
              </div>
            </div>
            <div>
              <p className="tr-tag">
                {t(project.kicker)} / <StatusTag status={project.status} />
              </p>
              <h3>{t(project.summary)}</h3>
              {(["context", "built", "proof"] as const).map((key) => (
                <p key={key}>
                  <strong>{t(ui[key])}: </strong>
                  {t(project[key])}
                </p>
              ))}
              <ul>
                {project.facts.map((f) => (
                  <li key={f.label.es}>
                    {t(f.label)}: {t(f.value)}
                  </li>
                ))}
              </ul>
              <p>{project.stack.join(" · ")}</p>
            </div>
          </div>
        </details>
      ))}
      <h3>{t(ui.community)}</h3>
      {community.map((c) => (
        <p key={c.id}>
          <strong>
            {c.url ? <Ext href={c.url}>{c.name}</Ext> : c.name} · {t(c.role)}
          </strong>{" "}
          / {t(c.body)}
        </p>
      ))}
      <h3>{t(ui.awards)}</h3>
      <table aria-label={t(ui.awards)}>
        <thead>
          <tr>
            <th>{t(ui.event)}</th>
            <th>{t(ui.project)}</th>
            <th>{t(ui.result)}</th>
          </tr>
        </thead>
        <tbody>
          {awards.map((a) => (
            <tr key={a.id}>
              <th scope="row">
                {a.event} {a.year}
              </th>
              <td>{a.project}</td>
              <td>{t(a.result)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>{t(ui.earlier)}</h3>
      {[...prototypes, ...earlier].map((item) => (
        <p key={item.id}>
          <strong>{t(item.name)}</strong> · <StatusTag status={item.status} /> / {t(item.line)}{" "}
          {item.demo && <Ext href={item.demo}>{t(ui.demo)}</Ext>}{" "}
          {item.repo && <Ext href={item.repo}>{t(ui.repo)}</Ext>}
        </p>
      ))}
      <details>
        <summary>{t(ui.credentials)}</summary>
        <ul>
          {credentials.map((c) => (
            <li key={c.es}>{t(c)}</li>
          ))}
        </ul>
        {axes.map((a) => (
          <p key={a.id}>
            <strong>{t(a.title)}</strong> / {t(a.body)}
          </p>
        ))}
      </details>
      <div className="tr-links">
        {profile.links.map((link) => (
          <Ext key={link.href} href={link.href}>
            {link.label}
          </Ext>
        ))}
      </div>
    </section>
  )
}
