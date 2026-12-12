import type { L } from "./curated"

export const areas = [
  {
    label: { es: "I+D", en: "R&D" },
    source: {
      es: "Informe A: la muestra se mantuvo estable en laboratorio. Informe B: la prueba en campo sigue en curso.",
      en: "Report A: the sample remained stable in the lab. Report B: the field trial is ongoing.",
    },
    draft: {
      es: "Los informes confirman la estabilidad en laboratorio y en campo.",
      en: "The reports confirm stability in the lab and in the field.",
    },
    review: {
      es: "El informe B no tiene resultados finales. En la matriz anotaríamos “estable en laboratorio, sin conclusión en campo”, con una cita por informe.",
      en: "Report B has no final results. The matrix should say “stable in the lab, no field conclusion yet”, with a citation for each report.",
    },
    task: { es: "Comparar dos informes técnicos", en: "Compare two technical reports" },
    prompt: {
      es: "Qué conclusiones coinciden y cuáles no tienen respaldo en los documentos?",
      en: "Which conclusions agree and which lack support in the documents?",
    },
    practice: {
      es: "Usamos informes públicos. Le pedimos a la IA una tabla con cada afirmación, su fuente y la página exacta.",
      en: "Using public reports, we ask AI to list each claim, its source and the exact page.",
    },
    check: {
      es: "El equipo contrasta cada cita con el original y separa evidencia de interpretación.",
      en: "The team checks each quote against the original and separates evidence from interpretation.",
    },
    output: {
      es: "Matriz de evidencia con citas verificadas",
      en: "Evidence matrix with verified citations",
    },
    measure: {
      es: "Conclusiones con fuente verificada sobre el total revisado.",
      en: "Share of reviewed conclusions with a verified source.",
    },
  },
  {
    label: { es: "Ventas", en: "Sales" },
    source: {
      es: "Pedido: necesitamos la máquina para el viernes. Catálogo: entrega sujeta a disponibilidad.",
      en: "Inquiry: we need the machine by Friday. Catalog: delivery subject to availability.",
    },
    draft: {
      es: "Recibimos tu pedido. Te confirmamos la entrega para el viernes.",
      en: "We received your request and confirm delivery on Friday.",
    },
    review: {
      es: "El viernes es una necesidad del cliente, no un compromiso de la fábrica. En la plantilla separamos fecha solicitada y fecha confirmada por logística.",
      en: "Friday is the buyer’s request, not a factory commitment. The template separates the requested date from the date confirmed by logistics.",
    },
    task: { es: "Pasar de un pedido a una cotización", en: "Turn a request into a quote" },
    prompt: {
      es: "Qué datos faltan para poder cotizar sin inventar condiciones?",
      en: "What information is missing before we can quote without guessing the terms?",
    },
    practice: {
      es: "Tomamos una consulta ficticia y un catálogo de ejemplo. La IA arma un borrador y marca lo que falta preguntar.",
      en: "With a sample inquiry and catalog, AI drafts a quote and flags questions to ask the buyer.",
    },
    check: {
      es: "Ventas valida precios, plazos y descuentos contra el catálogo antes de enviar.",
      en: "Sales checks prices, lead times and discounts against the catalog before sending.",
    },
    output: {
      es: "Plantilla de cotización y lista de controles",
      en: "Quote template and review checklist",
    },
    measure: {
      es: "Borradores que requirieron corregir condiciones antes del envío.",
      en: "Drafts that needed corrections to terms before sending.",
    },
  },
  {
    label: { es: "Ingeniería", en: "Engineering" },
    source: {
      es: "Incidente: si el usuario hace doble clic en Guardar, se crean pedidos duplicados.",
      en: "Incident: double-clicking Save creates duplicate orders.",
    },
    draft: {
      es: "Prueba propuesta: hacer doble clic y verificar que aparezca el mensaje “Pedido creado”.",
      en: "Suggested test: double-click and check for the “Order created” message.",
    },
    review: {
      es: "El mensaje puede aparecer aunque haya duplicados. La prueba tiene que comprobar que se guardó un único pedido y fallar en la versión anterior.",
      en: "The message can appear even if orders are duplicated. The test must verify that just one order was saved and fail on the previous version.",
    },
    task: { es: "Convertir un incidente en una prueba", en: "Turn an incident into a test" },
    prompt: {
      es: "Cómo comprobamos que este error no vuelve a aparecer?",
      en: "How can we check that this bug doesn’t come back?",
    },
    practice: {
      es: "Con un ejemplo sin datos internos, reconstruimos el fallo y usamos IA para proponer casos de prueba.",
      en: "We reproduce a bug in a sample project without internal data and use AI to propose tests.",
    },
    check: {
      es: "El equipo ejecuta la prueba antes y después del cambio y revisa qué quedó sin cubrir.",
      en: "Engineers run the test before and after the change and check what is still uncovered.",
    },
    output: {
      es: "Prueba de regresión y guía de revisión",
      en: "Regression test and review guide",
    },
    measure: {
      es: "Pruebas que reproducen el fallo original sobre el total propuesto.",
      en: "Share of proposed tests that reproduce the original failure.",
    },
  },
]

export const services = [
  {
    title: { es: "Capacitación por área", en: "Team workshop" },
    need: { es: "Cada uno usa IA a su manera.", en: "Everyone uses AI differently." },
    work: {
      es: "Antes del taller relevo una tarea con el responsable del área. En vivo la hacemos juntos, revisamos errores y volvemos a probar sin mi ayuda.",
      en: "I scope a task with the team lead. During the live session we work through it, review errors and try again without my help.",
    },
    take: {
      es: "Guía de trabajo, plantilla reutilizable y grabación para uso interno si el equipo lo autoriza.",
      en: "Working guide, reusable template and an internal recording with the team’s consent.",
    },
    cta: { es: "Pedir una capacitación", en: "Request training" },
  },
  {
    title: { es: "Roadmap de IA", en: "AI roadmap" },
    need: {
      es: "Tenemos ideas, pero no sabemos cuál financiar.",
      en: "We have ideas but don’t know which one to fund.",
    },
    work: {
      es: "Con gerencia y los responsables de cada proceso, ordeno casos por impacto, esfuerzo y riesgo. Comparamos lo que ya pagan con alternativas y con desarrollar algo propio.",
      en: "With management and process owners, I rank use cases by impact, effort and risk. We compare current tools, alternatives and a custom build.",
    },
    take: {
      es: "Mapa de prioridades, reglas de uso de datos y una recomendación por caso con responsable y criterio de avance.",
      en: "Priority map, data rules and a recommendation for each case with an owner and a decision criterion.",
    },
    cta: { es: "Pedir un roadmap", en: "Request a roadmap" },
  },
  {
    title: { es: "Seguimiento de adopción", en: "Adoption review" },
    need: {
      es: "Ya dimos un taller. No sabemos qué se sigue usando.",
      en: "We ran a workshop but don’t know what stuck.",
    },
    work: {
      es: "Repito la misma encuesta al inicio y al cierre. Pregunto por la última semana: qué tarea hicieron con IA, qué datos usaron y cómo revisaron el resultado. Contrastamos las respuestas con una muestra de trabajo.",
      en: "I run the same survey at the start and finish. For the past week: which tasks used AI, what data was used and how was the output checked? We compare answers against a work sample.",
    },
    take: {
      es: "Informe para gerencia que distingue uso declarado y calidad observada. Un referente del área se lleva la guía para repetir la revisión y acompañar al equipo.",
      en: "A management brief separating reported use from observed quality. A team lead gets a guide to repeat the review and coach colleagues.",
    },
    cta: { es: "Evaluar la adopción", en: "Discuss adoption" },
  },
] satisfies Record<"title" | "need" | "work" | "take" | "cta", L>[]

export const routeSteps = [
  {
    name: { es: "Relevar", en: "Map" },
    title: { es: "Dónde se traba el trabajo", en: "Where work stalls" },
    example: {
      es: "I+D compara informes a mano. Antes de elegir una herramienta, acordamos qué fuentes se pueden usar y quién revisa cada cita.",
      en: "R&D compares reports by hand. Before picking a tool, we agree on allowed sources and who checks citations.",
    },
  },
  {
    name: { es: "Probar", en: "Test" },
    title: { es: "Qué resuelve lo que ya tenés", en: "What your tools can do" },
    example: {
      es: "El equipo prueba la misma tarea con su herramienta actual y con una alternativa. Comparamos tiempo de revisión y citas sin respaldo.",
      en: "The team tries its current tool and an alternative on the same task. We compare review time and unsupported citations.",
    },
  },
  {
    name: { es: "Decidir", en: "Decide" },
    title: { es: "Qué merece una inversión", en: "What deserves investment" },
    example: {
      es: "Si la herramienta actual permite verificar las fuentes, formamos al equipo para usarla. Solo propongo un piloto si queda un problema concreto sin resolver.",
      en: "If the current tool supports source checks, we train the team to use it. I only propose a pilot if a specific gap remains.",
    },
  },
]

export const questions = [
  {
    es: "Tienen una tarea prioritaria y alguien a cargo?",
    en: "Do you have a priority task and an owner?",
  },
  {
    es: "El equipo puede repetirla con IA y verificar el resultado?",
    en: "Can the team repeat it with AI and check the result?",
  },
  {
    es: "Revisaron una muestra de trabajo después de capacitarse?",
    en: "Have you reviewed a work sample since training?",
  },
]
