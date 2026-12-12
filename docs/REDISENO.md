# Rediseño: nueve variantes

En `/variants` se puede filtrar por audiencia, ancho de captura y tema. El filtro Capacitaciones aísla las tres propuestas comerciales. Las nueve rutas mantienen los mismos casos, en el mismo orden y con los mismos hechos, en español e inglés.

| Ruta  | Nombre              | Tema por defecto | Tipografías                         |
| ----- | ------------------- | ---------------- | ----------------------------------- |
| `/v1` | La fábrica          | Claro            | Newsreader + JetBrains Mono         |
| `/v2` | Bajo el capó        | Oscuro           | Inter + JetBrains Mono              |
| `/v3` | Fundador y docente  | Claro            | Plus Jakarta Sans                   |
| `/v4` | Contra reloj        | Sistema          | Archivo + JetBrains Mono            |
| `/v5` | Índice de pruebas   | Oscuro           | Space Grotesk + JetBrains Mono      |
| `/v6` | Dónde poner el límite | Claro          | Instrument Serif + Inter            |
| `/v7` | El taller           | Claro            | Instrument Serif + Inter            |
| `/v8` | La hoja de ruta     | Oscuro           | Inter + JetBrains Mono              |
| `/v9` | Después del taller  | Claro            | Inter                               |

## Recomendación

**Para vender capacitación: v7 + v8.** Abriría con una tarea reconocible y dejaría probar el ejercicio antes de pedir una reunión. En Ventas, por ejemplo, la IA promete entregar el viernes cuando el comprador solo pidió esa fecha. La corrección muestra qué enseña Alejandro. Después mostraría la decisión que compra gerencia: mantener la herramienta, cambiarla o probar un desarrollo. El servicio tiene valor aunque nunca se escriba código. Reservaría v9 para empresas que ya invirtieron en formación y no saben qué cambió.

**Para vender ingeniería: v1 + v5.** Abriría con la fábrica y una captura del cotizador. Ahí se entiende qué problema encontró Alejandro, qué construyó y qué usa hoy el cliente. Debajo pondría el índice de v5 con el selector Negocio / Ingeniería. Así, quien busca contratarlo puede contrastar ese primer caso con otros cinco sin leer seis historias completas.

No abriría con el índice solo: obliga a elegir un proyecto antes de saber por qué importa. Tampoco con un premio: ganar una hackathon no demuestra por sí solo que puedas resolver una operación diaria. Para una postulación específica de IA, en cambio, mandaría **v2** directamente. Permite discutir la diferencia entre encontrar una coincidencia e identificar a una persona, con el código a mano.

## Qué compra la empresa

Lectura de ofertas públicas, no un ranking ni una comparación de resultados. Las referencias comerciales no aparecen en el sitio como clientes ni se usan como evidencia de Alejandro.

| Referencia | Lo que ofrece o recomienda | Decisión para el portfolio |
| --- | --- | --- |
| [CRIA](https://somoscria.ar/) | Formación aplicada, referentes internos y trabajo con directivos | Explicar quién puede repetir el método cuando termina el taller |
| [Mate & Build](https://mateandbuild.com.ar/arranque) y su [buildathon](https://mateandbuild.com.ar/buildathon) | Ejercicios con tareas propias o jornada de construcción con demo | Separar lo que sabe hacer el equipo de lo que habría que desarrollar |
| [Coderhouse](https://www.coderhouse.com/es/empresas/cursos-abiertos) | Cupos de cursos en vivo y gestión por empresa | Mostrar una muestra de trabajo, además de preguntar por uso |
| [Digital House](https://www.digitalhouse.com/landing/ai-digital-innovation-globant-b2bform) | Programa de innovación para líderes | Darle a gerencia una decisión concreta que pueda compartir |
| [Aithor](https://aithor.co/capacitacion-ia-empresas) | Programa con plataforma y casos del equipo | Mostrar el ejercicio antes de contratar, sin exigir registro |
| [Bravence](https://bravence.com.ar/plan-de-ia-para-empresas) | Hoja de ruta con indicador inicial y prioridades | Distinguir uso declarado de calidad observada, sin proyectar ahorros |

El comprador puede pedir una capacitación, un roadmap o una revisión de adopción por separado. La ficha imprimible muestra un ejemplo combinado, no una oferta cerrada. Antes de publicarla en la home hay que confirmar alcance, condiciones de grabación, quién participa y cuándo se vuelve a medir. Las encuestas comparan el mismo período de referencia al inicio y al cierre. Los ejercicios son ficticios, no resultados de clientes. La autoevaluación orienta, no mide adopción por sí sola. Las respuestas quedan en memoria y no se incluyen en el correo.

## Arquitectura

- `content/curated.ts`: única fuente de hechos, en español e inglés. Sale de `projects.json` y `awards.ts` de `portfolio-sprint-premium` y de la rama `cursor/update-repetto-profile-copy-40e9` (Prognosia). No se mergeó ninguna de esas ramas.
- `components/variants/shared.tsx`: shell con idioma, tema por variante, skip link, header, imágenes con `next/image` y links externos.
- `components/variants/base.css`: reset, foco visible, objetivos táctiles de 44 px y `prefers-reduced-motion`.
- `components/variants/vN.tsx` y `vN.css`: una presentación por variante de v1 a v6.
- `content/training.ts` separa la oferta y los ejemplos de las credenciales. `app/(training)` comparte la presentación comercial de `components/variants/training.tsx` y el archivo de proyectos de `work-archive.tsx` sin cambiar las primeras seis variantes.
- `lib/variant-meta.ts`: metadata y Open Graph por variante, con `noindex`. El canonical sigue apuntando a la home.
- `/sprint` y `/conectar` no existen en `main` y no se tocaron.

Decisiones de contenido:

- NEXA usa "más de 50 comunidades" y "más de 300.000 builders". No se usa la captura `nexa-1.png` porque muestra una cifra no confirmada.
- Prognosia Health aparece solo como prototipo, con esa etiqueta visible.
- Los casos de estudio viven dentro de cada variante, no en rutas aparte, para poder comparar en una sola página.

## Referencias de Refero y decisiones por variante

### v1 La fábrica

Gerencia. Agromaq necesitaba cotizar sin juntar datos a mano. La captura muestra el resultado y el enlace invita a hablar de un proceso similar. El papel claro le da continuidad al formulario de cotización.

- Referencias: Steep (display serif grande sobre fondo cálido), Anthropic (papel marfil, tinta casi negra, un acento arcilla), Notion (columnas de lectura angostas).
- Paleta: papel `#f6f1e7`, tinta `#1b1a17`, regla `#d9cfbd`, acento `#8c3a1c`. El oscuro invierte a tinta cálida, no a negro puro.
- Tipografía: Newsreader para todo el texto, itálica para notas. Mono solo en metadatos.
- Layout: columna de lectura angosta, notas al margen con los datos de cada proyecto, índice editorial numerado.
- Skills: taste (minimalist), interface-design, web-design-guidelines.

### v2 Bajo el capó

Selección técnica. El recorrido interactivo de Somos Huella separa registro, búsqueda y verificación. El fondo oscuro hace legible el trazo fino del diagrama, una ilustración conceptual, no una medición en vivo.

- Referencias: UI Blueprint de shadcn (grilla y hairlines), OpenAI (sans neutra, jerarquía por tamaño), Cursor (un acento naranja usado con cuentagotas).
- Paleta: fondo `#0b0b0c`, texto casi blanco, líneas grises y naranja para el paso activo y el acceso al código.
- Tipografía: Inter con numerales tabulares.
- Layout: 12 columnas en desktop, 4 en mobile. Todo se alinea a la misma grilla, sin cards.
- Skills: taste (minimalist), interface-design.

### v3 Fundador y docente

Ambas audiencias. NEXA muestra iniciativa propia. BOTR, UCEL y CRIA muestran dónde Alejandro comunica y enseña. El fondo claro acompaña al retrato y a la foto del equipo sin simular testimonios.

- Referencias: Notion (aire y calidez), Steep (superficies crema), Figma (estructura de bloques grandes, sin su color).
- Paleta: papel suave, superficies un tono más oscuras, acento verde.
- Tipografía: Plus Jakarta Sans.
- Layout: radios de 28 px, fotos reales de Alejandro y de eventos como protagonistas, casos de estudio en `<details>` nativos.
- Movimiento: aparición suave con IntersectionObserver, desactivada con `prefers-reduced-motion`.
- Skills: taste (soft), emil-design-eng.

### v4 Contra reloj

Selección técnica. El tiempo disponible, el aporte concreto en ConSentinel y el fallo del jurado están juntos. El diseño funciona como un afiche en positivo o negativo, por eso respeta el tema del sistema.

- Referencias: OpenAI (blanco y negro sin decoración), UI Blueprint (bordes de 1 px), Raycast (densidad de datos).
- Paleta: `#ffffff` y `#000000`, nada más. Las fotos van en escala de grises y pasan a color al hover.
- Tipografía: Archivo en mayúsculas para títulos, mono para etiquetas.
- Layout: tipografía enorme, celdas con borde de 1 px, sin sombras ni radios.
- Skills: nothing-design, taste (brutalist).

### v5 Índice de pruebas

Ambas audiencias. Negocio muestra qué se resolvió y lleva al producto. Ingeniería muestra el stack y enlaza al código si está disponible. El fondo oscuro separa el índice de las capturas claras. En móvil, los detalles se abren sin depender del hover.

- Referencias: Raycast (oscuro tipo instrumento), Cursor (metadatos mono), Ramp (tablas densas y legibles).
- Paleta: fondo `#0c0d0c`, acento ámbar `#ffb224` en numeración y estados.
- Tipografía: Space Grotesk para nombres, JetBrains Mono para metadatos.
- Layout: índice numerado con casos desplegables. En escritorio, el panel lateral responde al mouse y al foco del teclado.
- Skills: nothing-design, interface-design.

### v6 Dónde poner el límite

Gerencia. La pregunta sobre delegar pagos a un agente abre una discusión sobre permisos y validación humana. El primer capítulo parte del marfil de la portada y los cambios de fondo marcan el avance del relato.

- Referencias: Anthropic (serif display sobre marfil), Auros (estructura narrativa por secciones), Cursor (tonos cálidos).
- Paleta: marfil, tinta y un acento terracota. Cada capítulo cambia el tono de fondo: claro, oscuro, arena.
- Tipografía: Instrument Serif para títulos, Inter para texto.
- Layout: tres capítulos (Tecnología, Deporte y rigor, País y comunidad). Proyectos en el primero, hackathons en el segundo, comunidad y credenciales en el tercero.
- Movimiento: GSAP con ScrollTrigger. Barra de progreso, numeral romano con parallax y aparición escalonada. Todo dentro de `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`.
- Skills: gsap-core, gsap-react, gsap-scrolltrigger, gsap-performance, emil-design-eng.

### v7 El taller

Steep (titular serif y subrayado durazno) e Intercom (papel cálido, líneas finas y botones de alto contraste). El fondo claro `#faf6ea` y la ficha con solapas evocan el material del taller. En oscuro la ficha conserva una superficie más clara. La tarea, el ejercicio de revisión, la propuesta para imprimir y el correo comparten la selección de área.

### v8 La hoja de ruta

Ramp (un único resaltador y tipografía ajustada) y Raycast (instrumento oscuro). La línea lima `#d0f864` marca la etapa activa sobre `#0c1311`. En claro pasa a verde oscuro para mantener contraste. Tres controles cambian un ejemplo de I+D. El relieve es una ilustración, no una curva de rendimiento.

### v9 Después del taller

Figma (galería blanca para la foto) y UI Blueprint (divisiones finas y acento rojo). Inter de alto peso y un corte horizontal separan la presentación de la autoevaluación. La foto corresponde a ConSentinel, no se presenta como una capacitación. El modo oscuro usa tinta cálida y coral para las acciones.

Las tres usan separación fluida de 48 a 108 px entre secciones, controles de al menos 44 px, dos columnas que se apilan en tablet y una hoja de impresión sin navegación. Skills: nextjs y react-best-practices.

Las skills taste, gsap, nothing-design, interface-design y emil-design-eng no estaban en el repo. Se leyeron desde sus repos públicos y no se agregaron al proyecto.

## Verificación

Scripts en `scripts/`, todos contra `pnpm build && pnpm start`:

| Script                   | Qué verifica                                                                  |
| ------------------------ | ----------------------------------------------------------------------------- |
| `variant-shots.mjs`      | 54 capturas (390/768/1440, claro y oscuro). Comprueba ancho y h1 también a 1024 px |
| `variant-axe.mjs`        | axe WCAG 2.1 A/AA en las 10 rutas, claro y oscuro, 390 y 1440                  |
| `variant-facts.mjs`      | 120 textos comunes en español en el DOM de cada variante, más seis resúmenes en v5 y v7 a v9 |
| `variant-training.mjs` | ES/EN, áreas, correo sin enviar, etapas, autoevaluación, impresión A4, filtro y controles táctiles |
| `variant-lighthouse.sh`  | Lighthouse mobile y desktop por variante                                      |

Resultados locales:

| Variante | Perf mobile | Perf desktop | Accesibilidad | Best practices | axe |
| -------- | ----------- | ------------ | ------------- | -------------- | --- |
| v1       | 95          | 100          | 100           | 96             | 0   |
| v2       | 97          | 100          | 100           | 96             | 0   |
| v3       | 97          | 100          | 100           | 96             | 0   |
| v4       | 95          | 100          | 100           | 96             | 0   |
| v5       | 96          | 100          | 100           | 96             | 0   |
| v6       | 96          | 100          | 100           | 96             | 0   |
| v7       | 95          | 100          | 100           | 96             | 0   |
| v8       | 95          | 100          | 100           | 96             | 0   |
| v9       | 96          | 100          | 100           | 96             | 0   |

Notas de la medición:

- Lighthouse 12.6.1 sobre el build de producción local. No son datos de usuarios reales. Se redujeron los pesos de tipografías en v1 y v4. En v6 se reutiliza Inter y se difiere GSAP hasta el primer desplazamiento. El layout raíz no cambió.
- La tabla refleja el servidor con imágenes ya optimizadas por Next. Con la caché del servidor vacía, v6 dio 93 en móvil. La foto del escenario fue el elemento de mayor tamaño visible (LCP). El objetivo de 95 no queda garantizado en frío.
- Best practices da 96 solo en local: los scripts de Vercel Analytics devuelven 404 fuera de Vercel.
- SEO da 69 por el `noindex` pedido para estas rutas. Es el único audit de SEO que falla.
