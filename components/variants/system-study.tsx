import { useState } from "react"
import { featured, profile, ui } from "@/content/curated"
import { useV } from "./shared"

const flow = [
  {
    label: { es: "Registro", en: "Registration" },
    title: { es: "La familia registra.", en: "A family registers." },
    detail: {
      es: "La familia registra a quien busca. El sistema convierte cada rostro en una huella de 512 dimensiones.",
      en: "A family registers a missing loved one. The system encodes each face as a 512-dimensional vector.",
    },
  },
  {
    label: { es: "Búsqueda", en: "Search" },
    title: { es: "El sistema compara.", en: "The system compares." },
    detail: {
      es: "Una foto nueva se compara con todo el registro en alrededor de medio segundo. La API devuelve posibles coincidencias, no una identidad.",
      en: "A new photo is compared with the entire registry in about half a second. The API returns potential matches, not an identity.",
    },
  },
  {
    label: { es: "Verificación", en: "Verification" },
    title: { es: "Una persona verifica.", en: "A person verifies." },
    detail: {
      es: "Una coincidencia entre rostros puede ser un error. Por eso la decisión final queda siempre en manos de una persona.",
      en: "A face match can be wrong. That’s why a person always makes the final decision.",
    },
  },
]

function VectorDiagram({ step }: { step: number }) {
  return (
    <svg className="v2-vector" aria-hidden="true" viewBox="0 0 480 320" fill="none">
      <defs>
        <pattern id="lattice" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r=".8" fill="currentColor" opacity=".23" />
        </pattern>
      </defs>
      <rect width="480" height="320" fill="url(#lattice)" />
      <path d="M0 160h480M240 0v320" stroke="currentColor" opacity=".4" strokeDasharray="3 6" />
      <g transform="translate(240 160) rotate(-22)">
        {Array.from({ length: 45 }, (_, i) => {
          const x = (i - 22) * 5
          return (
            <ellipse
              key={i}
              cx={x}
              rx={72}
              ry={112}
              stroke={Math.abs(i - 11 * (step + 1)) < 4 ? "var(--accent)" : "currentColor"}
              strokeWidth={Math.abs(i - 11 * (step + 1)) < 4 ? 2 : 1}
              transform={`rotate(${(i - 22) * 3.5} ${x} 0)`}
            />
          )
        })}
      </g>
      <path
        stroke="currentColor"
        d="M0 10h20M10 0v20M460 310h20M470 300v20M460 10h20M470 0v20M0 310h20M10 300v20"
      />
    </svg>
  )
}

export function SystemStudy() {
  const { t } = useV()
  const [step, setStep] = useState(1)
  const project = featured[1]
  return (
    <section className="v2-grid v2-study">
      <div className="v2-overview">
        <p className="v2-tag">
          {t(profile.role)} / {profile.location}
        </p>
        <h1>
          {t({ es: "Reconocimiento facial", en: "Face recognition" })}{" "}
          <span>{t({ es: "en producción.", en: "in production." })}</span>
        </h1>
        <p>
          {t({
            es: "En Somos Huella, familias de Venezuela buscan a sus seres queridos. Diseñé la búsqueda para sugerir coincidencias sin delegar la identificación en un modelo.",
            en: "Families in Venezuela use Somos Huella to look for missing loved ones. I designed the search to suggest matches without letting a model decide who someone is.",
          })}
        </p>
        <div className="vx-actions">
          <a href={project.repo}>{t(ui.code)} ↗</a>
          <a href="#somos-huella">{t(ui.readCase)} ↓</a>
          <a href={`mailto:${profile.email}`}>{t(ui.conversation)} ↗</a>
        </div>
      </div>
      <div className="v2-architecture">
        <div className="v2-tag">
          Somos Huella <span>512 D / 0{t({ es: ",", en: "." })}5 s</span>
        </div>
        <VectorDiagram step={step} />
        <div className="v2-steps">
          {flow.map((item, i) => (
            <button
              key={item.label.es}
              type="button"
              onClick={() => setStep(i)}
              aria-pressed={step === i}
            >
              0{i + 1} {t(item.label)}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          <strong>{t(flow[step].title)}</strong> {t(flow[step].detail)}
        </p>
      </div>
      <p className="v2-tools">
        {project.stack.map((tool) => (
          <span key={tool}>{tool}</span>
        ))}
      </p>
    </section>
  )
}
