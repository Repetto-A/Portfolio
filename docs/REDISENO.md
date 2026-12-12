# Rediseño: seis variantes

Seis variantes del portfolio para comparar lado a lado en `/variants`. Las seis consumen la misma capa de contenido (`content/curated.ts`): cambian estética, layout, tipografía y movimiento, no los hechos.

| Ruta  | Nombre              | Tema por defecto | Tipografías                         |
| ----- | ------------------- | ---------------- | ----------------------------------- |
| `/v1` | Cuaderno editorial  | Claro            | Newsreader + JetBrains Mono         |
| `/v2` | Swiss grid          | Oscuro           | Inter + JetBrains Mono              |
| `/v3` | Soft                | Claro            | Plus Jakarta Sans                   |
| `/v4` | Blanco y negro duro | Sistema          | Archivo + JetBrains Mono            |
| `/v5` | Índice de pruebas   | Oscuro           | Space Grotesk + JetBrains Mono      |
| `/v6` | Capítulos           | Claro            | Instrument Serif + Instrument Sans  |

## Arquitectura

- `content/curated.ts`: única fuente de hechos, en español e inglés. Sale de `projects.json` y `awards.ts` de `portfolio-sprint-premium` y de la rama `cursor/update-repetto-profile-copy-40e9` (Prognosia). No se mergeó ninguna de esas ramas.
- `components/variants/shared.tsx`: shell con idioma, tema por variante, skip link, header, imágenes con `next/image` y links externos.
- `components/variants/base.css`: reset, foco visible, objetivos táctiles de 44 px y `prefers-reduced-motion`.
- `components/variants/vN.tsx` y `vN.css`: una presentación por variante.
- `lib/variant-meta.ts`: metadata y Open Graph por variante, con `noindex`. El canonical sigue apuntando a la home.
- `/sprint` y `/conectar` no existen en `main` y no se tocaron.

Decisiones de contenido:

- NEXA usa "más de 50 comunidades" y "más de 300.000 builders". No se usa la captura `nexa-1.png` porque muestra una cifra no confirmada.
- Prognosia Health aparece solo como prototipo, con esa etiqueta visible.
- Los casos de estudio viven dentro de cada variante, no en rutas aparte, para poder comparar en una sola página.

## Referencias de Refero y decisiones por variante

### v1 Cuaderno editorial

- Referencias: Steep (display serif grande sobre fondo cálido), Anthropic (papel marfil, tinta casi negra, un acento arcilla), Notion (columnas de lectura angostas).
- Paleta: papel `#f6f1e7`, tinta `#1b1a17`, regla `#d9cfbd`, acento `#8c3a1c`. El oscuro invierte a tinta cálida, no a negro puro.
- Tipografía: Newsreader para todo el texto, itálica para notas. Mono solo en metadatos.
- Layout: columna de lectura angosta, notas al margen con los datos de cada proyecto, índice editorial numerado.
- Skills: taste (minimalist), interface-design, web-design-guidelines.

### v2 Swiss grid

- Referencias: UI Blueprint de shadcn (grilla y hairlines), OpenAI (sans neutra, jerarquía por tamaño), Cursor (un acento naranja usado con cuentagotas).
- Paleta: fondo `#0b0b0c`, texto casi blanco, hairlines grises, acento `#ff5a2b` solo en numeración.
- Tipografía: Inter con numerales tabulares.
- Layout: 12 columnas en desktop, 4 en mobile. Todo se alinea a la misma grilla, sin cards.
- Skills: taste (minimalist), interface-design.

### v3 Soft

- Referencias: Notion (aire y calidez), Steep (superficies crema), Figma (estructura de bloques grandes, sin su color).
- Paleta: papel suave, superficies un tono más oscuras, acento verde.
- Tipografía: Plus Jakarta Sans.
- Layout: radios de 28 px, fotos reales de Alejandro y de eventos como protagonistas, casos de estudio en `<details>` nativos.
- Movimiento: aparición suave con IntersectionObserver, desactivada con `prefers-reduced-motion`.
- Skills: taste (soft), emil-design-eng.

### v4 Blanco y negro duro

- Referencias: OpenAI (blanco y negro sin decoración), UI Blueprint (bordes de 1 px), Raycast (densidad de datos).
- Paleta: `#ffffff` y `#000000`, nada más. Las fotos van en escala de grises y pasan a color al hover.
- Tipografía: Archivo condensada en mayúsculas para títulos, mono para etiquetas.
- Layout: tipografía enorme, celdas con borde de 1 px, sin sombras ni radios.
- Skills: nothing-design, taste (brutalist).

### v5 Índice de pruebas

- Referencias: Raycast (oscuro tipo instrumento), Cursor (metadatos mono), Ramp (tablas densas y legibles).
- Paleta: fondo `#0c0d0c`, acento ámbar `#ffb224` en numeración y estados.
- Tipografía: Space Grotesk para nombres, JetBrains Mono para metadatos.
- Layout: todo el sitio es un índice numerado de 01 a 25. Cada proyecto se expande en su lugar. En desktop con mouse, un panel fijo muestra la captura y los datos del proyecto en foco.
- Skills: nothing-design, interface-design.

### v6 Capítulos

- Referencias: Anthropic (serif display sobre marfil), Auros (estructura narrativa por secciones), Cursor (tonos cálidos).
- Paleta: marfil, tinta y un acento terracota. Cada capítulo cambia el tono de fondo: claro, oscuro, arena.
- Tipografía: Instrument Serif para títulos, Instrument Sans para texto.
- Layout: tres capítulos (Tecnología, Deporte y rigor, País y comunidad). Proyectos en el primero, hackathons en el segundo, comunidad y credenciales en el tercero.
- Movimiento: GSAP con ScrollTrigger. Barra de progreso, numeral romano con parallax y aparición escalonada. Todo dentro de `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`.
- Skills: gsap-core, gsap-react, gsap-scrolltrigger, gsap-performance, emil-design-eng.

Las skills taste, gsap, nothing-design, interface-design y emil-design-eng no estaban en el repo. Se leyeron desde sus repos públicos y no se agregaron al proyecto.

## Verificación

Scripts en `scripts/`, todos contra `pnpm build && pnpm start`:

| Script                   | Qué verifica                                                                  |
| ------------------------ | ----------------------------------------------------------------------------- |
| `variant-shots.mjs`      | 36 capturas (6 variantes, 390/768/1440, claro y oscuro), sin overflow, un h1  |
| `variant-axe.mjs`        | axe WCAG 2.1 A/AA en las 7 rutas, claro y oscuro, 390 y 1440                  |
| `variant-facts.mjs`      | cada hecho de `content/curated.ts` aparece en las seis variantes              |
| `variant-lighthouse.sh`  | Lighthouse mobile y desktop por variante                                      |

Resultados locales:

| Variante | Perf mobile | Perf desktop | Accesibilidad | Best practices | axe |
| -------- | ----------- | ------------ | ------------- | -------------- | --- |
| v1       | 92          | 100          | 100           | 96             | 0   |
| v2       | 97          | 100          | 100           | 96             | 0   |
| v3       | 95          | 100          | 100           | 96             | 0   |
| v4       | 93          | 100          | 100           | 96             | 0   |
| v5       | 96          | 100          | 100           | 96             | 0   |
| v6       | 93          | 100          | 100           | 96             | 0   |

Notas honestas sobre esos números:

- v1, v4 y v6 quedan en 92 y 93 en performance mobile, debajo del objetivo de 95. El layout raíz precarga Inter y JetBrains Mono (unos 89 KB) para todo el sitio, y cada una de esas variantes suma su propia tipografía display. Llegar a 95 pide sacar las variantes del layout raíz con un route group, que es un cambio sobre el sitio actual y por eso no se hizo acá.
- Best practices da 96 solo en local: los scripts de Vercel Analytics devuelven 404 fuera de Vercel.
- SEO da 69 por el `noindex` pedido para estas rutas. Es el único audit de SEO que falla.

## Recomendación

Seguiría con **v5 Índice de pruebas** como base y le sumaría el retrato y la foto de escenario de v3.

- Es la que mejor sostiene la idea "acá están las pruebas": todo es escaneable y numerado, y la persona que evalúa llega a un caso de estudio en un clic.
- Es la más distinta de una landing genérica sin depender de animación.
- Su punto débil es la calidez: casi no muestra a Alejandro. Las fotos reales de v3 lo resuelven.

Segunda opción: **v1 Cuaderno editorial**, si la prioridad es que se lea como una persona que escribe y enseña. v6 es la más memorable, pero es la más larga y la que más depende del scroll.
