/**
 * Curated content shared by the portfolio variants.
 * Sources: content/projects.json and data/awards.ts from portfolio-sprint-premium,
 * Prognosia and profile copy from cursor/update-repetto-profile-copy-40e9.
 * Variants change layout, type and motion. They never change these facts.
 */

export type Locale = "es" | "en"
export type L = Record<Locale, string>
export type Status = "production" | "prototype" | "in-progress"

export interface Shot {
  src: string
  width: number
  height: number
  alt: L
}

export interface Fact {
  label: L
  value: L
}

export interface FeaturedProject {
  id: string
  index: string
  name: string
  kicker: L
  outcome: L
  summary: L
  context: L
  built: L
  proof: L
  facts: Fact[]
  stack: string[]
  status: Status
  url: string
  urlLabel: string
  repo?: string
  shots: Shot[]
}

export interface CompactProject {
  id: string
  name: L
  line: L
  status: Status
  repo?: string
  demo?: string
}

export interface Award {
  id: string
  event: string
  year: string
  project: string
  result: L
}

export interface CommunityItem {
  id: string
  name: string
  role: L
  body: L
  url?: string
}

export interface Axis {
  id: "tech" | "sport" | "country"
  index: string
  title: L
  body: L
}

export const statusLabel: Record<Status, L> = {
  production: { es: "En producción", en: "In production" },
  prototype: { es: "Prototipo", en: "Prototype" },
  "in-progress": { es: "En desarrollo", en: "In progress" },
}

export const profile = {
  name: "Alejandro Repetto",
  role: { es: "Software Engineer enfocado en IA", en: "Software Engineer focused on AI" } as L,
  location: "Rosario, Argentina",
  email: "contact@repetto-a.com",
  links: [
    { label: "GitHub", href: "https://github.com/Repetto-A" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/alejandro-repetto" },
    { label: "NEXA", href: "https://nexa.builders" },
    { label: "BOTR", href: "https://www.buildersofftherecord.com" },
  ],
  portrait: {
    src: "/alejandro.jpg",
    width: 900,
    height: 1029,
    alt: { es: "Retrato de Alejandro Repetto", en: "Portrait of Alejandro Repetto" },
  } as Shot,
  stage: {
    src: "/variants/speaker.jpg",
    width: 2400,
    height: 800,
    alt: {
      es: "Alejandro presentando ConSentinel sobre un escenario, frente al público",
      en: "Alejandro presenting ConSentinel on stage in front of an audience",
    },
  } as Shot,
  team: {
    src: "/projects/farmhero-5.jpg",
    width: 900,
    height: 1185,
    alt: {
      es: "Alejandro y su equipo junto al banner de NASA Space Apps",
      en: "Alejandro and his team next to the NASA Space Apps banner",
    },
  } as Shot,
  pitch: {
    src: "/projects/farmhero-4.jpg",
    width: 3023,
    height: 3783,
    alt: {
      es: "Alejandro presentando FarmHero con un compañero de equipo",
      en: "Alejandro presenting FarmHero with a teammate",
    },
  } as Shot,
}

export const credentials: L[] = [
  {
    es: "Docente de la Diplomatura en IA Aplicada al Ejercicio Profesional de UCEL",
    en: "Lecturer at UCEL's Diploma in AI Applied to Professional Practice",
  },
  {
    es: "Consultor y capacitador en CRIA: adopción de IA en equipos técnicos y ejecutivos",
    en: "Consultant and trainer at CRIA: AI adoption for technical and executive teams",
  },
  {
    es: "Founder de NEXA: más de 50 comunidades tech y más de 300.000 builders en LATAM",
    en: "Founder of NEXA: over 50 tech communities and over 300,000 builders in LATAM",
  },
  {
    es: "Host de Builders Off The Record (BOTR), stream tech en español",
    en: "Host of Builders Off The Record (BOTR), a tech stream in Spanish",
  },
  { es: "SpaceXAI Ambassador", en: "SpaceXAI Ambassador" },
  { es: "Miembro de SupaSquad (Supabase)", en: "SupaSquad member (Supabase)" },
  {
    es: "Estudiante avanzado de Ingeniería en Sistemas",
    en: "Advanced Systems Engineering student",
  },
  { es: "Speaker y organizador de eventos tech", en: "Speaker and tech event organizer" },
]

export const axes: Axis[] = [
  {
    id: "tech",
    index: "01",
    title: { es: "Tecnología", en: "Technology" },
    body: {
      es: "Software Engineer enfocado en IA y estudiante avanzado de Ingeniería en Sistemas. Programo en serio desde 2022, cuando salí 6to en mi primer torneo ICPC.",
      en: "Software Engineer focused on AI and advanced Systems Engineering student. I have been programming seriously since 2022, when I placed 6th in my first ICPC contest.",
    },
  },
  {
    id: "sport",
    index: "02",
    title: { es: "Deporte y rigor", en: "Sport and rigor" },
    body: {
      es: "Vengo del deporte competitivo. De ahí traigo el método: prepararse, competir y entregar con el reloj corriendo. Las hackathons se juegan igual.",
      en: "I come from competitive sport. That is where the method comes from: prepare, compete and deliver against the clock. Hackathons are played the same way.",
    },
  },
  {
    id: "country",
    index: "03",
    title: { es: "País y comunidad", en: "Country and community" },
    body: {
      es: "Exportar servicios, educación y agarrar la pala. Por eso fundé NEXA, doy clases en UCEL, capacito equipos en CRIA y conduzco BOTR.",
      en: "Exporting services, education and getting to work. That is why I founded NEXA, teach at UCEL, train teams at CRIA and host BOTR.",
    },
  },
]

export const featured: FeaturedProject[] = [
  {
    id: "nexa",
    index: "01",
    name: "NEXA",
    kicker: { es: "La red de comunidades", en: "The network of communities" },
    outcome: {
      es: "Fundé la red que conecta a más de 300.000 builders en LATAM.",
      en: "I founded a network connecting over 300,000 builders across Latin America.",
    },
    summary: {
      es: "Fundé NEXA para que cualquiera pueda encontrar las comunidades y los eventos tech de su ciudad en una sola agenda.",
      en: "I founded NEXA so anyone can find local tech communities and events in one place.",
    },
    context: {
      es: "Las comunidades tech en Argentina crecen aisladas. Cada una organiza eventos, suma miembros y construye su espacio, pero rara vez se cruzan. Eso limita el alcance de todas.",
      en: "Tech communities in Argentina grow in isolation. Each one runs events, adds members and builds its own space, but they rarely cross paths. That limits everyone's reach.",
    },
    built: {
      es: "Construí NEXA para que dejen de crecer solas: perfiles públicos de comunidades, agenda de eventos compartida con sincronización desde Luma, alertas por ubicación y formato, panel para organizadores y un servidor MCP que expone el descubrimiento como tools.",
      en: "I built NEXA so they stop growing alone: public community profiles, a shared event calendar synced from Luma, alerts by location and format, an organizer dashboard and an MCP server that exposes discovery as tools.",
    },
    proof: {
      es: "Hoy la red conecta más de 50 comunidades tech y más de 300.000 builders en LATAM.",
      en: "Today the network connects over 50 tech communities and over 300,000 builders in LATAM.",
    },
    facts: [
      { label: { es: "Rol", en: "Role" }, value: { es: "Founder", en: "Founder" } },
      {
        label: { es: "Comunidades", en: "Communities" },
        value: { es: "Más de 50", en: "Over 50" },
      },
      {
        label: { es: "Builders", en: "Builders" },
        value: { es: "Más de 300.000", en: "Over 300,000" },
      },
      { label: { es: "Alcance", en: "Reach" }, value: { es: "LATAM", en: "LATAM" } },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Model Context Protocol"],
    status: "production",
    url: "https://nexa.builders",
    urlLabel: "nexa.builders",
    shots: [
      {
        src: "/projects/nexa-2.png",
        width: 1440,
        height: 900,
        alt: {
          es: "Directorio de comunidades publicadas en NEXA",
          en: "Directory of communities published on NEXA",
        },
      },
      {
        src: "/projects/nexa-3.png",
        width: 1440,
        height: 900,
        alt: {
          es: "Agenda de próximos eventos de la red NEXA",
          en: "Calendar of upcoming events in the NEXA network",
        },
      },
    ],
  },
  {
    id: "somos-huella",
    index: "02",
    name: "Somos Huella",
    outcome: {
      es: "Búsqueda por rostro en producción, con verificación humana.",
      en: "Face search in production, with human verification.",
    },
    kicker: {
      es: "Reconocimiento facial para reencuentros",
      en: "Face recognition for family reunions",
    },
    summary: {
      es: "Reconocimiento facial para ayudar a familias en Venezuela a reencontrarse con seres queridos desaparecidos. En producción en somoshuella.org.",
      en: "Face recognition that helps families in Venezuela reunite with missing loved ones. In production at somoshuella.org.",
    },
    context: {
      es: "Después de un terremoto hay familias buscando y hay personas encontradas que no pueden decir quiénes son: chicos, personas lesionadas. Faltaba un lugar donde esos dos lados se cruzaran.",
      en: "After an earthquake there are families searching and there are people found who cannot say who they are: children, injured people. There was no place where both sides could meet.",
    },
    built: {
      es: "El flujo es simple: la familia registra, el sistema compara, una persona verifica. Cada rostro se convierte en una huella numérica de 512 dimensiones y las fotos nuevas se contrastan contra todo el registro en alrededor de medio segundo.",
      en: "The flow is simple: the family registers, the system compares, a person verifies. Each face becomes a 512-dimension numeric fingerprint and new photos are matched against the whole registry in about half a second.",
    },
    proof: {
      es: "Está en producción, con sitio público, API y búsqueda por rostro. El sistema nunca identifica de forma automática: sugiere coincidencias y la decisión final siempre es humana.",
      en: "It is in production, with a public site, an API and face search. The system never identifies automatically: it suggests matches and the final decision is always human.",
    },
    facts: [
      {
        label: { es: "Flujo", en: "Flow" },
        value: {
          es: "Registra, compara, verifica",
          en: "Register, compare, verify",
        },
      },
      {
        label: { es: "Huella facial", en: "Face fingerprint" },
        value: { es: "512 dimensiones", en: "512 dimensions" },
      },
      {
        label: { es: "Búsqueda", en: "Search" },
        value: { es: "Alrededor de 0,5 s", en: "About 0.5 s" },
      },
      {
        label: { es: "Decisión final", en: "Final decision" },
        value: { es: "Siempre humana", en: "Always human" },
      },
    ],
    stack: ["Python", "PyTorch", "FastAPI", "Next.js", "PostgreSQL", "pgvector"],
    status: "production",
    url: "https://somoshuella.org",
    urlLabel: "somoshuella.org",
    repo: "https://github.com/Repetto-A/ML-FaceRecognizer",
    shots: [
      {
        src: "/projects/somoshuella-1.jpg",
        width: 1440,
        height: 900,
        alt: {
          es: "Inicio de Somos Huella: volver a encontrar a quien falta",
          en: "Somos Huella home page: finding who is missing",
        },
      },
      {
        src: "/projects/somoshuella-2.jpg",
        width: 1440,
        height: 900,
        alt: {
          es: "Pantalla de búsqueda por foto de Somos Huella",
          en: "Somos Huella search by photo screen",
        },
      },
    ],
  },
  {
    id: "farmhero",
    index: "03",
    name: "FarmHero",
    outcome: {
      es: "Simulador con datos satelitales. Ganador regional en NASA Space Apps.",
      en: "Satellite data simulator. Regional winner at NASA Space Apps.",
    },
    kicker: { es: "NASA Space Apps Challenge", en: "NASA Space Apps Challenge" },
    summary: {
      es: "Simulador educativo que usa datos satelitales de NASA y CONAE para enseñar agricultura sostenible.",
      en: "Educational simulator that uses NASA and CONAE satellite data to teach sustainable agriculture.",
    },
    context: {
      es: "Enseñar gestión de recursos y decisiones de agricultura sostenible con datos reales, no con ejemplos de manual.",
      en: "Teaching resource management and sustainable agriculture decisions with real data, not textbook examples.",
    },
    built: {
      es: "Un juego donde restaurás tierras degradadas con capital limitado. Elegís irrigación, fertilizantes o plaguicidas y la simulación muestra los efectos a corto y largo plazo, con sequías, olas de calor e inundaciones sobre capas satelitales de NASA y CONAE.",
      en: "A game where you restore degraded land with limited capital. You choose irrigation, fertilizers or pesticides and the simulation shows short and long term effects, with droughts, heat waves and floods on top of NASA and CONAE satellite layers.",
    },
    proof: {
      es: "Ganador regional y Global Nominee en NASA Space Apps Challenge. El prototipo salió en 48 horas y siguió iterando después de la hackathon.",
      en: "Regional winner and Global Nominee at NASA Space Apps Challenge. The prototype shipped in 48 hours and kept iterating after the hackathon.",
    },
    facts: [
      {
        label: { es: "Resultado", en: "Result" },
        value: {
          es: "Ganador regional y Global Nominee",
          en: "Regional winner and Global Nominee",
        },
      },
      {
        label: { es: "Datos", en: "Data" },
        value: { es: "Satélites de NASA y CONAE", en: "NASA and CONAE satellites" },
      },
      {
        label: { es: "Prototipo", en: "Prototype" },
        value: { es: "48 horas", en: "48 hours" },
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "NASA & CONAE Data"],
    status: "production",
    url: "https://nasa-farm-hero.vercel.app",
    urlLabel: "nasa-farm-hero.vercel.app",
    repo: "https://github.com/Repetto-A/NASA-FarmHero",
    shots: [
      {
        src: "/projects/farmhero-2.jpg",
        width: 1591,
        height: 885,
        alt: {
          es: "Mecánicas del juego FarmHero con el estado de cada parcela",
          en: "FarmHero game mechanics with the state of each plot",
        },
      },
      {
        src: "/projects/farmhero-1.jpg",
        width: 1587,
        height: 887,
        alt: {
          es: "Reporte de temporada de FarmHero con métricas de la granja",
          en: "FarmHero season report with farm metrics",
        },
      },
    ],
  },
  {
    id: "consentinel",
    index: "04",
    name: "ConSentinel",
    outcome: {
      es: "Permisos para pagos con IA. Favorito del jurado en Platanus Hack.",
      en: "Permissions for AI payments. Judges’ favorite at Platanus Hack.",
    },
    kicker: { es: "Platanus Hack 2026", en: "Platanus Hack 2026" },
    summary: {
      es: "Permisos para agentes de IA que mueven dinero: un kernel que se interpone entre el agente y los fondos del usuario.",
      en: "Permissions for AI agents that move money: a kernel that sits between the agent and the user's funds.",
    },
    context: {
      es: "Los agentes de IA ya ejecutan pagos, transferencias y operaciones de wallet. El permiso binario queda corto: permitir todo o bloquear todo es demasiado tosco.",
      en: "AI agents already execute payments, transfers and wallet operations. Binary permission falls short: allowing everything or blocking everything is too blunt.",
    },
    built: {
      es: "Construí el kernel de permisos, el servidor MCP para validar agentes externos y el motor de riesgo. Cada acción se evalúa contra un grafo de comportamiento por usuario y termina en una de cuatro decisiones: permitir, permitir con auditoría, pedir validación biométrica o denegar.",
      en: "I built the permission kernel, the MCP server to validate external agents and the risk engine. Each action is evaluated against a per-user behavior graph and ends in one of four decisions: allow, allow with audit, require biometric validation or deny.",
    },
    proof: {
      es: "Favorito del jurado en Platanus Hack 2026. Construido en unas 36 horas.",
      en: "Judges' favorite at Platanus Hack 2026. Built in about 36 hours.",
    },
    facts: [
      {
        label: { es: "Resultado", en: "Result" },
        value: { es: "Favorito del jurado", en: "Judges' favorite" },
      },
      {
        label: { es: "Tiempo", en: "Time" },
        value: { es: "Unas 36 horas", en: "About 36 hours" },
      },
      {
        label: { es: "Decisiones", en: "Decisions" },
        value: {
          es: "Permitir, auditar, validar, denegar",
          en: "Allow, audit, validate, deny",
        },
      },
    ],
    stack: ["TypeScript", "Next.js", "MCP", "Zod", "viem", "WebAuthn"],
    status: "production",
    url: "https://consentinel.vercel.app",
    urlLabel: "consentinel.vercel.app",
    repo: "https://github.com/Repetto-A/Consentinel",
    shots: [
      {
        src: "/projects/consentinel-1.png",
        width: 1024,
        height: 682,
        alt: {
          es: "Alejandro presentando ConSentinel sobre un escenario",
          en: "Alejandro presenting ConSentinel on stage",
        },
      },
    ],
  },
  {
    id: "agromaq",
    index: "05",
    name: "Agromaq / Cotibot",
    outcome: {
      es: "Reuní cotizaciones, pedidos y stock de una fábrica en un solo sistema.",
      en: "I brought a factory’s quotes, orders and inventory into one system.",
    },
    kicker: { es: "Gestión industrial", en: "Manufacturing operations" },
    summary: {
      es: "Sistema de cotización y gestión para una fábrica familiar de maquinaria agrícola de cerca de 40 años.",
      en: "Quoting and management system for a family-owned agricultural machinery factory that is close to 40 years old.",
    },
    context: {
      es: "Una fábrica familiar de maquinaria agrícola con cerca de 40 años necesitaba cotizar y gestionar sin depender de planillas sueltas.",
      en: "A family-owned agricultural machinery factory, close to 40 years old, needed to quote and manage without relying on loose spreadsheets.",
    },
    built: {
      es: "Desde el panel se arman cotizaciones y notas de pedido con catálogo, opcionales, descuentos, condiciones de pago, tipo de cambio y cliente por CUIT con consulta a AFIP. El sistema cubre también CRM, proveedores, compras y stock.",
      en: "From the panel you build quotes and order notes with catalog, options, discounts, payment terms, exchange rate and customer lookup by CUIT against AFIP. The system also covers CRM, suppliers, purchasing and stock.",
    },
    proof: {
      es: "El cotizador está en producción. Facturación electrónica ARCA, en homologación.",
      en: "The quoting tool is in production. ARCA electronic invoicing is undergoing certification.",
    },
    facts: [
      {
        label: { es: "Cliente", en: "Client" },
        value: {
          es: "Fábrica familiar, cerca de 40 años",
          en: "Family factory, close to 40 years",
        },
      },
      {
        label: { es: "Alcance", en: "Scope" },
        value: {
          es: "Cotizaciones, CRM, compras, stock",
          en: "Quotes, CRM, purchasing, stock",
        },
      },
      {
        label: { es: "Facturación ARCA", en: "ARCA invoicing" },
        value: { es: "En homologación", en: "In homologation" },
      },
    ],
    stack: ["React", "TypeScript", "FastAPI", "SQLAlchemy", "PostgreSQL", "ReportLab"],
    status: "production",
    url: "https://cotizador.nexa.builders",
    urlLabel: "cotizador.nexa.builders",
    repo: "https://github.com/Repetto-A/cotibot",
    shots: [
      {
        src: "/projects/agromaq-1.png",
        width: 1440,
        height: 810,
        alt: {
          es: "Cotizador de Agromaq con una cotización lista para emitir",
          en: "Agromaq quoting tool with a quote ready to issue",
        },
      },
      {
        src: "/projects/agromaq-2.png",
        width: 1440,
        height: 810,
        alt: {
          es: "Selector de máquina a cotizar en el cotizador de Agromaq",
          en: "Machine picker in the Agromaq quoting tool",
        },
      },
    ],
  },
  {
    id: "roxium",
    index: "06",
    name: "Roxium DAO Ops",
    outcome: {
      es: "Seguimiento de propuestas y tareas con un resumen diario por IA.",
      en: "Proposal and task tracking with a daily AI summary.",
    },
    kicker: { es: "ETH Argentina 2025", en: "ETH Argentina 2025" },
    summary: {
      es: "Operaciones para DAOs: transparencia y visibilidad sobre el estado de proposals y tasks.",
      en: "Operations for DAOs: transparency and visibility over the state of proposals and tasks.",
    },
    context: {
      es: "En un DAO cuesta saber en qué estado está cada proposal y cada task, y a qué tienen que prestarle atención los contribuidores.",
      en: "In a DAO it is hard to know the state of each proposal and task, and what contributors should pay attention to.",
    },
    built: {
      es: "Tracking de proposals y tasks con historial de estados completo, dashboards, analytics y un resumen diario con IA que sintetiza los factores clave.",
      en: "Tracking of proposals and tasks with full state history, dashboards, analytics and a daily AI summary that synthesizes the key factors.",
    },
    proof: {
      es: "Best PowerHouse App en ETH Argentina 2025, el premio del ecosistema PowerHouse.",
      en: "Best PowerHouse App at ETH Argentina 2025, the PowerHouse ecosystem prize.",
    },
    facts: [
      {
        label: { es: "Resultado", en: "Result" },
        value: { es: "Best PowerHouse App", en: "Best PowerHouse App" },
      },
      {
        label: { es: "Evento", en: "Event" },
        value: { es: "ETH Argentina 2025", en: "ETH Argentina 2025" },
      },
      {
        label: { es: "Resumen diario", en: "Daily summary" },
        value: { es: "Con IA", en: "AI powered" },
      },
    ],
    stack: ["TypeScript", "Next.js", "PowerHouse", "Vetra", "LangChain", "GraphQL"],
    status: "production",
    url: "https://roxium-dao-ops.up.railway.app",
    urlLabel: "roxium-dao-ops.up.railway.app",
    repo: "https://github.com/Repetto-A/Roxium-Dao-Ops-Front",
    shots: [
      {
        src: "/projects/roxium-1.jpg",
        width: 1550,
        height: 956,
        alt: {
          es: "Inicio de Roxium DAO Ops: decisiones de DAO trazables",
          en: "Roxium DAO Ops home page: trackable DAO decisions",
        },
      },
      {
        src: "/projects/roxium-3.jpg",
        width: 1414,
        height: 918,
        alt: {
          es: "Tablero de proposals y tasks en Roxium DAO Ops",
          en: "Proposals and tasks board in Roxium DAO Ops",
        },
      },
    ],
  },
]

export const community: CommunityItem[] = [
  {
    id: "botr",
    name: "Builders Off The Record",
    role: { es: "Host", en: "Host" },
    body: {
      es: "Stream tech en español. Conversaciones con gente que construye.",
      en: "Tech stream in Spanish. Conversations with people who build.",
    },
    url: "https://www.buildersofftherecord.com",
  },
  {
    id: "ucel",
    name: "UCEL",
    role: { es: "Docente", en: "Lecturer" },
    body: {
      es: "Diplomatura en IA Aplicada al Ejercicio Profesional.",
      en: "Diploma in AI Applied to Professional Practice.",
    },
  },
  {
    id: "cria",
    name: "CRIA",
    role: { es: "Consultor y capacitador", en: "Consultant and trainer" },
    body: {
      es: "Adopción de IA en equipos técnicos y ejecutivos.",
      en: "AI adoption for technical and executive teams.",
    },
  },
]

export const awards: Award[] = [
  {
    id: "nasa",
    event: "NASA Space Apps Challenge",
    year: "2025",
    project: "FarmHero",
    result: { es: "Ganador regional y Global Nominee", en: "Regional winner and Global Nominee" },
  },
  {
    id: "ethglobal",
    event: "ETH Global",
    year: "2025",
    project: "Zorrito Finance",
    result: { es: "2da Mejor dApp usando Filecoin", en: "2nd Best dApp using Filecoin" },
  },
  {
    id: "ethargentina",
    event: "ETH Argentina",
    year: "2025",
    project: "Roxium DAO Ops",
    result: {
      es: "Best PowerHouse App, premio del ecosistema PowerHouse",
      en: "Best PowerHouse App, PowerHouse ecosystem prize",
    },
  },
  {
    id: "platanus",
    event: "Platanus Hack",
    year: "2026",
    project: "ConSentinel",
    result: {
      es: "Favorito del jurado, en unas 36 horas",
      en: "Judges' favorite, in about 36 hours",
    },
  },
  {
    id: "lavirginia",
    event: "Hackathon de La Virginia (Vercel)",
    year: "2026",
    project: "Control de Calidad de Cápsulas",
    result: {
      es: "2do lugar y seleccionados para Nvidia for Startups, en 6 horas",
      en: "2nd place and selected for Nvidia for Startups, in 6 hours",
    },
  },
  {
    id: "icpc",
    event: "ICPC",
    year: "2022",
    project: "Programación competitiva",
    result: { es: "6to puesto en mi primer torneo", en: "6th place in my first contest" },
  },
]

export const prototypes: CompactProject[] = [
  {
    id: "prognosia",
    name: { es: "Prognosia Health", en: "Prognosia Health" },
    line: {
      es: "Asistente clínico 100% local sobre QVAC, siempre con aprobación humana. Aleph Hackathon 2026.",
      en: "100% local clinical assistant on QVAC, always with human approval. Aleph Hackathon 2026.",
    },
    status: "prototype",
    repo: "https://github.com/Repetto-A/Prognosia",
  },
]

export const earlier: CompactProject[] = [
  {
    id: "zorrito",
    name: { es: "Zorrito Finance", en: "Zorrito Finance" },
    line: {
      es: "Lotería sin pérdidas en la que ahorrás mientras cuidás a tu Zorrito virtual. 2da Mejor dApp usando Filecoin en ETH Global 2025.",
      en: "No-loss lottery where you save while caring for your virtual fox. 2nd Best dApp using Filecoin at ETH Global 2025.",
    },
    status: "in-progress",
    demo: "https://zorrito.vercel.app/",
  },
  {
    id: "lavirginia",
    name: { es: "Control de Calidad de Cápsulas", en: "Capsule Quality Control" },
    line: {
      es: "Visión artificial para control de calidad en una línea de cápsulas de café de La Virginia. CNN propia en PyTorch, construido en 6 horas.",
      en: "Computer vision for quality control on a La Virginia coffee capsule line. Custom PyTorch CNN, built in 6 hours.",
    },
    status: "production",
    repo: "https://github.com/Repetto-A/VirgIA",
  },
  {
    id: "seismic",
    name: {
      es: "Detección Sísmica en la Luna y Marte",
      en: "Seismic Detection on the Moon and Mars",
    },
    line: {
      es: "Modelo LSTM entrenado con datos de misiones Apollo e InSight para filtrar in situ señales sísmicas del ruido en el espacio profundo. 2do puesto NASA 2024.",
      en: "LSTM model trained with Apollo and InSight mission data to filter seismic signals from noise in situ in deep space. 2nd place NASA 2024.",
    },
    status: "production",
    repo: "https://github.com/Repetto-A/AI-Seismic-Detection",
  },
  {
    id: "braintumor",
    name: { es: "Clasificador de Tumores Cerebrales", en: "Brain Tumor Classifier" },
    line: {
      es: "Deep learning que corre completo en el navegador: las imágenes nunca salen de tu dispositivo.",
      en: "Deep learning that runs entirely in the browser: images never leave your device.",
    },
    status: "production",
    repo: "https://github.com/Repetto-A/BrainTumorAI-Web",
    demo: "https://brain-tumor-ai-web.vercel.app",
  },
  {
    id: "realestate",
    name: { es: "Sistema de Gestión Inmobiliaria", en: "Real Estate Management System" },
    line: {
      es: "Gestión de propiedades con calendarios de visita, reservas con notificaciones a los agentes, newsletter y blog.",
      en: "Property management with visit calendars, bookings with agent notifications, newsletter and blog.",
    },
    status: "production",
    repo: "https://github.com/Repetto-A/Real_Estate_System",
    demo: "https://realestatesystem-production.up.railway.app/",
  },
  {
    id: "harness",
    name: {
      es: "Harness & Loop Engineering Academy",
      en: "Harness & Loop Engineering Academy",
    },
    line: {
      es: "Material de capacitación sobre Context Engineering y Spec Driven Development para equipos que trabajan con agentes sobre repos reales.",
      en: "Training material on Context Engineering and Spec Driven Development for teams working with agents on real repos.",
    },
    status: "production",
    repo: "https://github.com/Repetto-A/harness-loop-academy",
    demo: "https://charla-ia-alejandrorepetto.vercel.app",
  },
  {
    id: "clippy",
    name: { es: "Clippy", en: "Clippy" },
    line: {
      es: "Pipeline local-first que toma crudos de streams o capacitaciones, detecta los momentos, recorta clips, los reencuadra y los subtitula.",
      en: "Local-first pipeline that takes raw streams or trainings, finds the moments, cuts clips, reframes and subtitles them.",
    },
    status: "in-progress",
    repo: "https://github.com/Repetto-A/Clippy",
  },
  {
    id: "smartsales",
    name: { es: "Smart Sales AI", en: "Smart Sales AI" },
    line: {
      es: "Orquestador LLM que rutea consultas de ventas, inventario y reporting a agentes de IA especializados.",
      en: "LLM orchestrator that routes sales, inventory and reporting queries to specialized AI agents.",
    },
    status: "in-progress",
    repo: "https://github.com/Repetto-A/agents_orchestrator",
  },
  {
    id: "novabank",
    name: { es: "NovaBank", en: "NovaBank" },
    line: {
      es: "Demo agéntica de Spec Driven Development para IT Patagonia: app de banca digital en vanilla JS con Supabase.",
      en: "Agentic Spec Driven Development demo for IT Patagonia: a digital banking app in vanilla JS with Supabase.",
    },
    status: "in-progress",
    repo: "https://github.com/Repetto-A/NovaBank",
  },
]

export const ui = {
  work: { es: "Trabajo", en: "Work" },
  featured: { es: "Proyectos", en: "Projects" },
  caseStudy: { es: "Caso de estudio", en: "Case study" },
  context: { es: "Contexto", en: "Context" },
  built: { es: "Qué construí", en: "What I built" },
  proof: { es: "Resultado", en: "Outcome" },
  stack: { es: "Stack", en: "Stack" },
  visit: { es: "Ver en vivo", en: "View live" },
  repo: { es: "Repositorio", en: "Repository" },
  demo: { es: "Demo", en: "Demo" },
  navCommunity: { es: "Comunidad", en: "Community" },
  navAwards: { es: "Premios", en: "Awards" },
  navEarlier: { es: "Anterior", en: "Earlier" },
  community: { es: "Comunidad y docencia", en: "Community and teaching" },
  awards: { es: "Hackathons y premios", en: "Hackathons and awards" },
  prototypes: { es: "Prototipos", en: "Prototypes" },
  earlier: { es: "Trabajo anterior y experimentos", en: "Earlier work and experiments" },
  credentials: { es: "Credenciales", en: "Credentials" },
  axes: { es: "Tres ejes", en: "Three axes" },
  about: { es: "Quién", en: "About" },
  contact: { es: "Contacto", en: "Contact" },
  contactLine: {
    es: "Contame qué querés resolver y con quién voy a trabajar.",
    en: "Tell me what you want to solve and who I’d work with.",
  },
  write: { es: "Escribime", en: "Write to me" },
  event: { es: "Evento", en: "Event" },
  year: { es: "Año", en: "Year" },
  project: { es: "Proyecto", en: "Project" },
  result: { es: "Resultado", en: "Result" },
  status: { es: "Estado", en: "Status" },
  menu: { es: "Menú", en: "Menu" },
  close: { es: "Cerrar", en: "Close" },
  allVariants: { es: "Variantes", en: "Variants" },
  conversation: { es: "Hablemos", en: "Get in touch" },
  code: { es: "Ver código", en: "View code" },
  readCase: { es: "Leer el caso", en: "Read the case" },
  engineering: { es: "Ingeniería", en: "Engineering" },
  business: { es: "Negocio", en: "Business" },
  themeLight: { es: "Cambiar a tema claro", en: "Switch to light theme" },
  themeDark: { es: "Cambiar a tema oscuro", en: "Switch to dark theme" },
  langSwitch: { es: "Switch to English", en: "Cambiar a español" },
  skip: { es: "Saltar al contenido", en: "Skip to content" },
  chapter: { es: "Capítulo", en: "Chapter" },
  index: { es: "Índice", en: "Index" },
  note: { es: "Nota", en: "Note" },
  based: { es: "Rosario, Argentina", en: "Rosario, Argentina" },
} satisfies Record<string, L>

export const variantsMeta = [
  {
    id: "v7",
    training: true,
    name: { es: "El taller", en: "The workshop" },
    audience: "business",
    idea: {
      es: "Elegí un área y probá con qué tarea trabajaría tu equipo en la capacitación.",
      en: "Pick a team to preview a practical training exercise.",
    },
    defaultTheme: "light",
  },
  {
    id: "v8",
    training: true,
    name: { es: "La hoja de ruta", en: "The roadmap" },
    audience: "business",
    idea: {
      es: "Una propuesta que gerencia puede evaluar sin comprometerse a desarrollar software.",
      en: "A proposal management can assess without committing to a software build.",
    },
    defaultTheme: "dark",
  },
  {
    id: "v9",
    training: true,
    name: { es: "Después del taller", en: "After the workshop" },
    audience: "business",
    idea: {
      es: "Una autoevaluación para decidir qué necesita el equipo y cómo medir la adopción.",
      en: "Assess what your team needs and how to measure adoption.",
    },
    defaultTheme: "light",
  },
  {
    id: "v1",
    name: { es: "La fábrica", en: "The factory" },
    audience: "business",
    idea: {
      es: "Cómo pasé de planillas sueltas a un sistema de cotización para Agromaq.",
      en: "How I turned scattered spreadsheets into a quoting system for Agromaq.",
    },
    defaultTheme: "light",
  },
  {
    id: "v2",
    name: { es: "Bajo el capó", en: "Under the hood" },
    audience: "engineering",
    idea: {
      es: "Una decisión de arquitectura, los componentes y el código que la implementa.",
      en: "An architecture decision, the components and the code behind it.",
    },
    defaultTheme: "dark",
  },
  {
    id: "v3",
    name: { es: "Fundador y docente", en: "Founder and educator" },
    audience: "both",
    idea: {
      es: "La iniciativa de fundar NEXA y la experiencia de formar equipos en IA.",
      en: "The initiative to start NEXA and the experience of training teams in AI.",
    },
    defaultTheme: "light",
  },
  {
    id: "v4",
    name: { es: "Contra reloj", en: "Against the clock" },
    audience: "engineering",
    idea: {
      es: "Qué construí en una hackathon, cuánto tardé y cómo lo evaluaron.",
      en: "What I built at a hackathon, how long it took and what the judges thought.",
    },
    defaultTheme: "system",
  },
  {
    id: "v5",
    name: { es: "Índice de pruebas", en: "Index of proof" },
    audience: "both",
    idea: {
      es: "Los mismos seis proyectos, leídos por resultado de negocio o por stack técnico.",
      en: "The same six projects, viewed by business outcome or technical stack.",
    },
    defaultTheme: "dark",
  },
  {
    id: "v6",
    name: { es: "Dónde poner el límite", en: "Where to draw the line" },
    audience: "business",
    idea: {
      es: "Qué puede decidir un agente que mueve dinero y cuándo tiene que intervenir una persona.",
      en: "What an agent handling money can decide and when a human needs to step in.",
    },
    defaultTheme: "light",
  },
] as const

export type VariantId = (typeof variantsMeta)[number]["id"]
