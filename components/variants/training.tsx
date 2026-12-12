"use client"

import { useState } from "react"
import { featured, profile, ui, type L } from "@/content/curated"
import { areas, questions, routeSteps, services } from "@/content/training"
import { Shot, useV, VariantShell, VHeader } from "./shared"
import { WorkArchive } from "./work-archive"

type Edition = "v7" | "v8" | "v9"
const nav = [
  { href: "#programas", label: { es: "Servicios", en: "Services" } },
  { href: "#ejemplo", label: { es: "Ejemplo", en: "Example" } },
  { href: "#proyectos", label: { es: "Portfolio", en: "Portfolio" } },
  { href: "#contacto", label: ui.contact },
]

function Inquiry({ service, area }: { service: number; area?: number }) {
  const { t, locale } = useV()
  const name = t(services[service].title)
  const team = area === undefined ? "" : t(areas[area].label)
  const subject = team ? `${name}: ${team}` : name
  const body =
    locale === "es"
      ? `Hola Alejandro, me gustaría pedirte una propuesta de ${subject}.\n\nEmpresa y equipo: ${team}\nCantidad de personas: \nTarea que queremos mejorar: \nQué probamos hasta ahora: `
      : `Hi Alejandro, I'd like a proposal for ${subject}.\n\nCompany and team: ${team}\nTeam size: \nTask we'd like to improve: \nWhat we've tried: `
  return (
    <a
      className="tr-cta"
      href={`mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
    >
      {t(services[service].cta)} <span aria-hidden="true">↗</span>
    </a>
  )
}

function Bio() {
  const { t } = useV()
  return (
    <div className="tr-bio">
      <Shot shot={profile.portrait} sizes="56px" />
      <div>
        <strong>{profile.name}</strong>
        <p>
          {t({
            es: "Docente en UCEL. Consultor y capacitador en CRIA.",
            en: "UCEL lecturer. Consultant and instructor at CRIA.",
          })}
        </p>
      </div>
    </div>
  )
}

function Options({
  items,
  selected,
  onSelect,
  label,
}: {
  items: L[]
  selected: number
  onSelect: (index: number) => void
  label: L
}) {
  const { t } = useV()
  return (
    <div className="tr-options" role="group" aria-label={t(label)}>
      {items.map((item, i) => (
        <button
          key={item.es}
          type="button"
          aria-pressed={i === selected}
          onClick={() => onSelect(i)}
        >
          {t(item)}
        </button>
      ))}
    </div>
  )
}

function Worksheet({ area, change }: { area: number; change: (i: number) => void }) {
  const { t } = useV()
  const sample = areas[area]
  return (
    <section className="tr-sheet">
      <Options
        label={{ es: "Área del taller", en: "Workshop team" }}
        selected={area}
        onSelect={change}
        items={areas.map((a) => a.label)}
      />
      <div className="tr-paper" aria-live="polite">
        <div className="tr-tag">
          {t({ es: "Ejercicio de muestra", en: "Sample exercise" })} <span> / 0{area + 1}</span>
        </div>
        <h2>{t(sample.task)}</h2>
        <p>{t(sample.prompt)}</p>
        <ol>
          <li>{t(sample.practice)}</li>
          <li>{t(sample.check)}</li>
        </ol>
        <strong>
          <mark>{t(sample.output)}</mark>
        </strong>
      </div>
    </section>
  )
}

function Exercise({ area, change }: { area: number; change: (i: number) => void }) {
  const { t } = useV()
  const sample = areas[area]
  return (
    <section className="tr-block tr-brief" id="practica">
      <p className="tr-tag">
        {t({ es: "Probá el taller / Caso ficticio", en: "Try the workshop / Fictional case" })}
      </p>
      <h2>{t({ es: "Aprobarías este borrador?", en: "Would you approve this draft?" })}</h2>
      <Options
        items={areas.map((a) => a.label)}
        selected={area}
        onSelect={change}
        label={{ es: "Elegí un ejercicio", en: "Choose an exercise" }}
      />
      <article key={area} aria-live="polite">
        <dl>
          <div>
            <dt>{t({ es: "Fuente", en: "Source" })}</dt>
            <dd>{t(sample.source)}</dd>
          </div>
          <div>
            <dt>{t({ es: "Borrador de IA", en: "AI draft" })}</dt>
            <dd>{t(sample.draft)}</dd>
          </div>
        </dl>
        <details>
          <summary>{t({ es: "Ver cómo lo revisaría", en: "See my review" })}</summary>
          <div>{t(sample.review)}</div>
        </details>
      </article>
      <div className="tr-links">
        <a href="#ejemplo">
          {t({ es: "Ver propuesta para", en: "View brief for" })} {t(sample.label)} ↓
        </a>
      </div>
    </section>
  )
}

function Terrain() {
  const { t } = useV()
  const [step, setStep] = useState(0)
  return (
    <section className="tr-map">
      <div className="tr-tag">
        {t({ es: "Ejemplo de roadmap / I+D", en: "Sample roadmap / R&D" })}
      </div>
      <svg viewBox="0 0 520 236" aria-hidden="true" fill="none">
        <defs>
          <pattern id="points" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r=".9" fill="currentColor" opacity=".32" />
          </pattern>
        </defs>
        <rect width="520" height="236" fill="url(#points)" />
        {Array.from({ length: 30 }, (_, i) => (
          <path
            key={i}
            d="M-14 155 Q85 14 192 90 T400 74 Q470 22 565 71"
            stroke="currentColor"
            opacity=".38"
            strokeWidth=".75"
            transform={`translate(0 ${i * 6 - 73}) rotate(${i * 0.9 - 13} 260 118)`}
          />
        ))}
        <path
          d="M48 185 L248 118 L454 47"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeDasharray="6 5"
        />
        {[
          [48, 185],
          [248, 118],
          [454, 47],
        ].map(([x, y], i) => (
          <g transform={`translate(${x} ${y})`} key={x}>
            {step === i && <circle r="30" stroke="var(--accent)" strokeWidth="1.5" />}
            <circle
              r="19"
              fill={step === i ? "var(--accent)" : "var(--bg)"}
              stroke="var(--accent)"
              strokeWidth="2"
            />
            <text
              textAnchor="middle"
              y="5"
              fill={step === i ? "var(--bg)" : "var(--accent)"}
              fontSize="14"
              fontWeight="700"
            >
              0{i + 1}
            </text>
          </g>
        ))}
      </svg>
      <Options
        label={{ es: "Etapas", en: "Stages" }}
        selected={step}
        onSelect={setStep}
        items={routeSteps.map((s) => s.name)}
      />
      <div aria-live="polite">
        <h2>{t(routeSteps[step].title)}</h2>
        <p>{t(routeSteps[step].example)}</p>
      </div>
    </section>
  )
}

function Assessment() {
  const { t } = useV()
  const [answers, setAnswers] = useState<boolean[]>([])
  const index = answers.length
  const result = !answers[0] ? 1 : !answers[1] ? 0 : 2
  return (
    <section className="tr-test" id="diagnostico">
      <div className="tr-tag">
        {t({ es: "Autoevaluación", en: "Self-assessment" })} /{" "}
        {Math.min(index + 1, questions.length)} {t({ es: "de", en: "of" })} {questions.length}
      </div>
      <div aria-live="polite">
        {index < questions.length ? (
          <h2>{t(questions[index])}</h2>
        ) : (
          <>
            <h2>{t(services[result].title)}</h2>
            <p>
              {t(
                answers.every(Boolean)
                  ? {
                      es: "Ya revisan el trabajo. Antes de sumar otra capacitación, comparen esa muestra con la próxima y definan si hace falta intervenir.",
                      en: "You already review work. Compare this sample with the next before deciding if further training is needed.",
                    }
                  : !answers[0]
                    ? {
                        es: "Antes de capacitar, elijan una tarea y quién decide si la prueba funcionó.",
                        en: "Before training, pick one task and someone to judge whether the trial worked.",
                      }
                    : !answers[1]
                      ? {
                          es: "Ya tienen una prioridad. Conviene practicarla juntos hasta poder repetirla y detectar errores.",
                          en: "You have a priority. Practice together until the team can repeat the task and catch mistakes.",
                        }
                      : {
                          es: "El próximo paso es contrastar lo que el equipo dice que usa con una muestra de trabajo real.",
                          en: "Compare what people report using against a sample of actual work.",
                        }
              )}
            </p>
          </>
        )}
      </div>
      <div className="tr-links">
        {index < questions.length ? (
          <>
            {[true, false].map((value) => (
              <button
                key={String(value)}
                type="button"
                onClick={() => setAnswers([...answers, value])}
              >
                {value ? t({ es: "Sí", en: "Yes" }) : "No"}
              </button>
            ))}
          </>
        ) : (
          <Inquiry service={result} />
        )}
        {index > 0 && (
          <button type="button" onClick={() => setAnswers(answers.slice(0, -1))}>
            {t({ es: "Volver", en: "Back" })}
          </button>
        )}
      </div>
      <small>
        {t({
          es: "Tus respuestas no se guardan ni se envían.",
          en: "Your answers are not stored or sent.",
        })}
      </small>
    </section>
  )
}

function Brief({
  area,
  change,
  service,
}: {
  area: number
  change: (i: number) => void
  service: number
}) {
  const { t } = useV()
  const sample = areas[area]
  return (
    <section id="ejemplo" className="tr-block tr-brief">
      <div className="tr-tag">
        {profile.name} /{" "}
        {t({ es: "Propuesta de trabajo · Ejemplo", en: "Sample engagement brief" })}
      </div>
      <h2>{t({ es: "Para compartir con gerencia", en: "Share with management" })}</h2>
      <Options
        label={{ es: "Elegí un equipo", en: "Choose a team" }}
        selected={area}
        onSelect={change}
        items={areas.map((a) => a.label)}
      />
      <article aria-live="polite">
        <h3>
          {t(sample.label)} / {t(sample.task)}
        </h3>
        <dl>
          <div>
            <dt>{t({ es: "Objetivo", en: "Goal" })}</dt>
            <dd>{t(sample.prompt)}</dd>
          </div>
          <div>
            <dt>{t({ es: "En el taller", en: "In the workshop" })}</dt>
            <dd>
              {t(sample.practice)} {t(sample.check)}
            </dd>
          </div>
          <div>
            <dt>{t({ es: "Qué queda", en: "Deliverable" })}</dt>
            <dd>
              {t(sample.output)}. {t(services[0].take)}
            </dd>
          </div>
          <div>
            <dt>{t({ es: "Regla de uso", en: "Data policy" })}</dt>
            <dd>
              {t({
                es: "Solo usamos ejemplos públicos o ficticios. El responsable del área valida los resultados antes de compartirlos.",
                en: "We only use public or fictional examples. The team lead checks results before sharing.",
              })}
            </dd>
          </div>
          <div>
            <dt>{t({ es: "Qué medimos", en: "What we measure" })}</dt>
            <dd>
              {t(sample.measure)} {t(services[2].work)}
            </dd>
          </div>
          <div>
            <dt>{t({ es: "Decisión", en: "Decision" })}</dt>
            <dd>
              {t({
                es: "Seguir con la herramienta actual, evaluar otra o probar un desarrollo propio. El piloto se presupuesta aparte y solo si hace falta.",
                en: "Keep the current tool, evaluate another or test a custom solution. A pilot is scoped separately and only if needed.",
              })}
            </dd>
          </div>
        </dl>
        <p>
          {profile.name} · {t(profile.role)} · {profile.email}
        </p>
      </article>
      <div className="tr-links">
        <button className="tr-cta" type="button" onClick={() => window.print()}>
          {t({ es: "Imprimir o guardar PDF", en: "Print or save PDF" })} ↓
        </button>
        <Inquiry service={service} area={area} />
      </div>
    </section>
  )
}

function SalesBody({ id }: { id: Edition }) {
  const { t } = useV()
  const [area, setArea] = useState(0)
  const primary = id === "v7" ? 0 : id === "v8" ? 1 : 2
  return (
    <>
      <VHeader brand={profile.name} items={nav} />
      <main id="contenido">
        {id === "v7" && (
          <section className="tr-hero">
            <div>
              <p className="tr-tag">
                {t({ es: "Capacitaciones de IA para empresas", en: "AI workshops for companies" })}
              </p>
              <h1>
                {t({ es: "Traé una tarea.", en: "Bring a task." })}{" "}
                <em>{t({ es: "Llevate un método.", en: "Leave with a method." })}</em>
              </h1>
              <p className="tr-lead">
                {t({
                  es: "Entreno a tu equipo para resolver una tarea con IA, detectar dónde falla y repetirla sin depender de mí.",
                  en: "I train your team to tackle a task with AI, spot where it goes wrong and repeat it without relying on me.",
                })}
              </p>
              <div className="tr-links">
                <Inquiry service={0} area={area} />
                <a href="#practica">{t({ es: "Probá el taller", en: "Try the workshop" })} ↓</a>
              </div>
              <Bio />
            </div>
            <Worksheet area={area} change={setArea} />
          </section>
        )}
        {id === "v8" && (
          <section className="tr-hero">
            <div>
              <p className="tr-tag">
                {t({
                  es: "Asesoría y capacitación para gerencia",
                  en: "Advisory and training for leadership",
                })}
              </p>
              <h1>
                {t({ es: "Dónde invertir en IA", en: "Where to invest in AI" })}{" "}
                <em>{t({ es: "y dónde no.", en: "and where not to." })}</em>
              </h1>
              <p className="tr-lead">
                {t({
                  es: "Relevo procesos, capacito a tu equipo y te dejo un plan de inversión. Si alcanza con lo que ya pagás, esa es mi recomendación.",
                  en: "I review workflows, train your team and deliver an investment plan. If your current tools are enough, that’s what I’ll recommend.",
                })}
              </p>
              <div className="tr-links">
                <Inquiry service={1} />
                <a href="#ejemplo">{t({ es: "Ver entregable", en: "See sample" })} ↓</a>
              </div>
              <Bio />
            </div>
            <Terrain />
          </section>
        )}
        {id === "v9" && (
          <>
            <section className="tr-stage">
              <div>
                <p className="tr-tag">
                  {t({ es: "Formación y adopción de IA", en: "AI training and adoption" })}
                </p>
                <h1>
                  {t({ es: "Qué cambia después", en: "What changes after" })}{" "}
                  <em>{t({ es: "del taller?", en: "the workshop?" })}</em>
                </h1>
                <p className="tr-lead">
                  {t({
                    es: "Capacito a tu equipo y vuelvo a mirar cómo trabaja. Medimos qué sigue usando, qué errores detecta y dónde necesita apoyo.",
                    en: "I train your team and follow up on their work. We check what they still use, what mistakes they catch and where they need help.",
                  })}
                </p>
                <div className="tr-links">
                  <a className="tr-cta" href="#diagnostico">
                    {t({ es: "Hacer la autoevaluación", en: "Assess your team" })} ↓
                  </a>
                  <a href="#programas">{t({ es: "Ver servicios", en: "Services" })} ↓</a>
                </div>
              </div>
              <figure>
                <Shot
                  shot={featured.find((project) => project.id === "consentinel")!.shots[0]}
                  sizes="(max-width: 800px) 100vw, 51vw"
                  priority
                />
                <figcaption>ConSentinel / Platanus Hack 2026</figcaption>
              </figure>
            </section>
            <div className="tr-check">
              <Bio />
              <Assessment />
            </div>
          </>
        )}
        {id === "v7" && <Exercise area={area} change={setArea} />}
        <section id="programas" className="tr-block">
          <p className="tr-tag">{t({ es: "Servicios para empresas", en: "For companies" })}</p>
          <h2>{t({ es: "Qué necesita tu equipo?", en: "What does your team need?" })}</h2>
          <p className="tr-info">
            {t({
              es: "Podés contratar cada servicio por separado. No hace falta encargar un desarrollo.",
              en: "Each service stands on its own. You don’t need to commission software.",
            })}
          </p>
          {[primary, ...[0, 1, 2].filter((i) => i !== primary)].map((i) => {
            const offer = services[i]
            return (
              <article key={i} className="tr-offer">
                <div>
                  <h3>{t(offer.title)}</h3>
                  <p>{t(offer.need)}</p>
                </div>
                <div>
                  <p>{t(offer.work)}</p>
                  <p>
                    <strong>{t({ es: "Te llevás:", en: "You get:" })}</strong> {t(offer.take)}
                  </p>
                  <Inquiry service={i} />
                </div>
              </article>
            )
          })}
        </section>
        <Brief area={area} change={setArea} service={primary} />
        <WorkArchive />
        <section className="tr-block" id="contacto">
          <h2>
            {t({
              es: "Qué tarea te gustaría mejorar?",
              en: "Which task would you like to improve?",
            })}
          </h2>
          <p className="tr-info">
            {t({
              es: "Contame de qué área sos, cuántas personas participarían y qué probaron. No incluyas datos confidenciales.",
              en: "Tell me your team, its size and what you’ve tried. Leave out confidential information.",
            })}
          </p>
          <div className="tr-links">
            <Inquiry service={primary} />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </section>
      </main>
    </>
  )
}

export function Training({ id }: { id: Edition }) {
  return (
    <VariantShell id={id} className="training" defaultTheme={id === "v8" ? "dark" : "light"}>
      <SalesBody id={id} />
    </VariantShell>
  )
}
