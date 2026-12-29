import type { StaticImageData } from "next/image"
import type { Locale } from "@/lib/i18n"

import beaconSplit from "@/assets/projects/beacon-split.webp"
import bruto from "@/assets/projects/bruto.webp"
import gymy from "@/assets/projects/gymy.webp"
import kawaLight from "@/assets/projects/kawa-anatomy-light.webp"
import kawaAnatomy from "@/assets/projects/kawa-anatomy.webp"
import lexusLight from "@/assets/projects/lexus-anatomy-light.webp"
import lexusAnatomy from "@/assets/projects/lexus-anatomy.webp"

type ProjectText = {
  description: string
  /** The essential points, shown as a list on the large cards. */
  highlights?: string[]
  /** Short status shown as a badge, e.g. "In production". */
  status?: string
  /** A result worth showing off, e.g. a Product Hunt rank; links to `awardUrl`. */
  award?: string
  imageAlt: string
  /** For the anatomies: the line above the drawing, the button that opens that figure and the key figures. */
  drawing?: { caption: string; action: string; facts: { value: string; label: string }[] }
}

type ProjectData = {
  slug: string
  title: string
  year: string
  /** A large card, and one of the screenshots in the hero. */
  featured: boolean
  /** Still being built: listed under "Now building" in the hero. */
  current?: boolean
  /** Shown in its own section instead of with the other projects: "anatomy" for the viewers of my own vehicles. */
  group?: "anatomy"
  tech: string[]
  image: StaticImageData
  /** The large drawing of an anatomy, with a transparent background, the colour behind it and the figure it comes from. */
  drawing?: { light: StaticImageData; plate: "lilac" | "steel"; url: string }
  /** Live site, or `null` when there is no public page to visit. */
  link: string | null
  /** Public repository, or `null` when the code is private. */
  repo: string | null
  /** Someone who built it with me. */
  credit?: { name: string; url: string }
  /** The project's own account on a social network. */
  social?: { label: string; url: string }
  /** The project's page on Product Hunt. */
  productHunt?: string
  /** Proof of the award, e.g. that day's leaderboard. */
  awardUrl?: string
  text: Record<Locale, ProjectText>
}

export type Project = Omit<ProjectData, "text" | "drawing"> &
  Omit<ProjectText, "drawing"> & {
    drawing?: NonNullable<ProjectData["drawing"]> & NonNullable<ProjectText["drawing"]>
  }

const edu = { name: "Edu Ruiz", url: "https://github.com/hxst1" }

const projects: ProjectData[] = [
  {
    slug: "gymy",
    title: "Gym.y",
    year: "2026",
    featured: true,
    current: true,
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "PWA", "Web Push"],
    image: gymy,
    link: "https://gym-y.vercel.app/",
    repo: null,
    text: {
      en: {
        status: "In production",
        description:
          "A training log made to be used at the gym, with your phone in one hand. It started as my own and now also serves coaches and their athletes.",
        highlights: [
          "Distraction-free mode to log set by set, with RIR and rest timers.",
          "Coach mode: plan mesocycles, assign routines and follow each athlete's progress. The athlete decides what to share.",
          "Friends and share links for plans, routines and exercises, milestones across your whole history, and a character you design piece by piece.",
          "Installable app with push notifications for rests, reminders and news from your coach.",
          "Each user's data is isolated in Postgres with row-level security.",
        ],
        imageAlt:
          "Three phones with Gym.y, each in a different theme color: today's workout from the routine, a set being logged in training mode, and the muscle map in Progress",
      },
      es: {
        status: "En producción",
        description:
          "Un diario de entrenamiento pensado para usarse en el gimnasio, con el móvil en una mano. Nació para mí y hoy también sirve a entrenadores y a sus alumnos.",
        highlights: [
          "Modo sin distracciones para apuntar serie a serie, con RIR y descansos.",
          "Modo entrenador: programa mesociclos, asigna rutinas y sigue el progreso de cada alumno. El alumno decide qué comparte.",
          "Amigos y enlaces para compartir planes, rutinas y ejercicios, hitos de toda tu historia y un personaje que diseñas a piezas.",
          "App instalable con avisos push de descansos, recordatorios y novedades del entrenador.",
          "Los datos de cada usuario, aislados en Postgres con seguridad a nivel de fila.",
        ],
        imageAlt:
          "Tres móviles con Gym.y, cada uno con un color de tema: el entreno que toca hoy en la rutina, una serie en el modo entrenamiento y el visor de músculos de Progreso",
      },
    },
  },
  {
    slug: "bruto",
    title: "Bruto",
    year: "2026",
    featured: true,
    tech: ["React", "TypeScript", "Vite", "File System Access API", "MCP", "Node.js", "PWA", "Playwright"],
    image: bruto,
    link: "https://jimy-k4.github.io/bruto/",
    repo: "https://github.com/jimy-k4/bruto",
    social: { label: "@brutoboard", url: "https://x.com/brutoboard" },
    productHunt: "https://www.producthunt.com/products/bruto",
    awardUrl: "https://www.producthunt.com/leaderboard/daily/2026/9/30",
    text: {
      en: {
        status: "Finished · open source",
        award: "#14 of the day on Product Hunt",
        description:
          "A brutalist, local-first task board for building projects with AI. It started as a tool for my own work at gtt and I use it every day: the notes live in a file inside each project, so you and any assistant work from the same source.",
        highlights: [
          "#14 of the day on Product Hunt (30 September 2026) among 1,134 launches, built by one person, with fixes from the comments shipped that same day.",
          "Your AI assistant reads the notes and answers inside them, over MCP or with the context you copy with one key. You review and ask for changes in the note itself.",
          "Every change an agent makes over MCP is on record: who made it, when and with what, tied to the commit and the exact files. A note can be read-only for agents. The MCP server is on npm as bruto-mcp.",
          "It understands the project: web pages and components, APIs (.NET, Express, Spring…) and databases (Oracle PL/SQL, PostgreSQL, Prisma…). A note can block or relate to one on another project's board.",
          "No account and no server: install it as an app, use it offline, in 9 languages.",
        ],
        imageAlt: "Bruto board with notes connected by arrows, each with its age, and the note editor open",
      },
      es: {
        status: "Terminado · código abierto",
        award: "#14 del día en Product Hunt",
        description:
          "Un tablero de tareas brutalista y local-first para construir proyectos con IA. Nació como herramienta para mi trabajo en gtt y hoy lo uso cada día: las notas viven en un fichero dentro de cada proyecto, así que tú y cualquier asistente trabajáis sobre la misma fuente.",
        highlights: [
          "#14 del día en Product Hunt (30 de septiembre de 2026) entre 1.134 lanzamientos, hecho por una sola persona y con arreglos salidos de los comentarios ese mismo día.",
          "Tu asistente de IA lee las notas y las contesta dentro de ellas, por MCP o con el contexto que copias de una tecla. Tú revisas y pides cambios en la propia nota.",
          "Cada cambio que hace un agente por MCP queda registrado: quién, cuándo y con qué, ligado al commit y a los ficheros exactos. Una nota puede ser de solo lectura para los agentes. El servidor MCP está en npm como bruto-mcp.",
          "Entiende el proyecto: páginas y componentes web, APIs (.NET, Express, Spring…) y bases de datos (Oracle PL/SQL, PostgreSQL, Prisma…). Una nota puede bloquear o relacionarse con otra del tablero de otro proyecto.",
          "Sin cuenta ni servidor: se instala como app, funciona sin conexión y está en 9 idiomas.",
        ],
        imageAlt: "Tablero de Bruto con notas unidas por flechas, cada una con su edad, y el editor de notas abierto",
      },
    },
  },
  {
    slug: "kawa-anatomy",
    title: "kawa-anatomy",
    year: "2026",
    featured: true,
    current: true,
    group: "anatomy",
    tech: ["JavaScript", "SVG", "Node.js", "Anatomy kit", "Neon", "Vercel"],
    image: kawaAnatomy,
    drawing: {
      light: kawaLight,
      plate: "lilac",
      url: "https://kawasaki-zx6r-g2.vercel.app/figures/carroceria/carroceria.html?colorway=7F",
    },
    link: "https://kawasaki-zx6r-g2.vercel.app/",
    repo: null,
    text: {
      en: {
        status: "In development",
        description:
          "My Kawasaki ZX-6R, piece by piece: interactive isometric drawings of every system on the bike, built from the factory service manual and the parts microfiche, plus a workshop logbook of what it needs and what has been done to it.",
        highlights: [
          "Twelve systems, each its own figure in the same world and camera: front brake, fork, cooling, engine, fuel, gearbox, chassis, wheels, exhaust, bodywork and electrics.",
          "Every part carries its part number, how many the bike has, its tightening torque and the manual pages. The figures come apart in three stages and turn in 30° steps, each view with its own exact paint order.",
          "They work live: the engine runs its four strokes, the coolant flows and the thermostat opens with temperature, the rear suspension compresses with the manual's progressive linkage, and the ignition key shows which wires conduct.",
          "The bodywork wears its factory paint: the eight schemes of 1998 and 1999, with their stripes and lettering redrawn as vectors over the curved surface of each panel.",
          "Each page opens offline with no server; the logbook keeps the service history in Postgres on Neon.",
        ],
        imageAlt:
          "The bodywork of the Kawasaki ZX-6R in isometric drawing, in its 1999 factory paint: lime green with purple and white stripes and a dark grey belly, over the see-through frame and wheels",
        drawing: {
          caption: "ZX-6R G · Bodywork · 1999 paint, code 7F",
          action: "Open the bodywork",
          facts: [
            { value: "12", label: "systems, each one its own figure" },
            { value: "8", label: "factory paint schemes, 1998 and 1999" },
            { value: "30°", label: "per step, twelve views of every figure" },
          ],
        },
      },
      es: {
        status: "En desarrollo",
        description:
          "Mi Kawasaki ZX-6R pieza a pieza: dibujos isométricos e interactivos de cada sistema de la moto, hechos con el manual de taller y la microficha de recambios, y un libro de taller con lo que le toca y lo que se le ha hecho.",
        highlights: [
          "Doce sistemas, cada uno con su figura en el mismo mundo y con la misma cámara: freno delantero, horquilla, refrigeración, motor, alimentación, cambio, chasis, ruedas, escape, carrocería y sistema eléctrico.",
          "Cada pieza lleva su número de recambio, cuántas lleva la moto, su par de apriete y las páginas del manual. Las figuras se desmontan en tres tiempos y giran de 30 en 30°, cada vista con su orden de pintado exacto.",
          "Funcionan en vivo: el motor hace sus cuatro tiempos, el agua corre y el termostato abre con la temperatura, la suspensión trasera se hunde con las bieletas progresivas del manual y la llave dice qué hilos conducen.",
          "La carrocería lleva su pintura de fábrica: las ocho decoraciones de 1998 y 1999, con las franjas y los rótulos redibujados en vector sobre la superficie curva de cada panel.",
          "Cada página se abre sin conexión ni servidor; el libro de taller guarda el historial en Postgres, en Neon.",
        ],
        imageAlt:
          "La carrocería de la Kawasaki ZX-6R en dibujo isométrico, con su pintura de fábrica de 1999: verde lima con franjas violetas y blancas y la panza gris oscuro, sobre el chasis y las ruedas transparentes",
        drawing: {
          caption: "ZX-6R G · Carrocería · pintura de 1999, código 7F",
          action: "Abrir la carrocería",
          facts: [
            { value: "12", label: "sistemas, cada uno con su figura" },
            { value: "8", label: "pinturas de fábrica, de 1998 y 1999" },
            { value: "30°", label: "por paso, doce vistas de cada figura" },
          ],
        },
      },
    },
  },
  {
    slug: "lexus-anatomy",
    title: "lexus-anatomy",
    year: "2026",
    featured: true,
    current: true,
    group: "anatomy",
    tech: ["JavaScript", "SVG", "Node.js", "Anatomy kit", "Vercel"],
    image: lexusAnatomy,
    drawing: { light: lexusLight, plate: "steel", url: "https://lexus-is-xe10.vercel.app/vano" },
    link: "https://lexus-is-xe10.vercel.app/",
    repo: null,
    text: {
      en: {
        status: "In development",
        description:
          "My 2000 Lexus IS200, wire by wire: the drawings of kawa-anatomy taken to a whole car, built from Toyota's repair manual and the parts catalogue for its own VIN, with a guided electrical diagnosis and a workshop logbook.",
        highlights: [
          "Six systems in one car: engine and gearbox, transmission and steering, suspension and brakes, interior, electrics, and the body cut into its 45 panels. 1,384 parts, each with its EPC reference and where it comes from.",
          "The engine bay as you see it with the bonnet open, every part measured in photos of standard cars: sheet metal, engine, air box, radiator, brakes, relay boxes and harnesses. Any of them can be hidden or made see-through.",
          "The electrical system is simulated: turn the key to LOCK, ACC, ON or START, work a control, and the 91 harness runs light up with voltage, current or return to ground.",
          "A guided diagnosis for eleven faults, from a starter that will not turn to an SRS light that skips its check. It asks first what can be seen, then what to measure with the multimeter, and the expected readings come from the circuit simulator.",
          "A parts finder by name in Spanish or English, OEM reference or diagram code, and a logbook with the manual's service schedule.",
        ],
        imageAlt:
          "The engine bay of the Lexus IS200 in isometric drawing with the bonnet open: the 1G-FE engine with its air box and intake, the copper heat shields of the exhaust, the radiator, the brake hydraulics and the wiring",
        drawing: {
          caption: "IS200 GXE10 · Engine bay · 1G-FE",
          action: "Open the engine bay",
          facts: [
            { value: "1,384", label: "parts, each with its reference and its source" },
            { value: "91", label: "harness runs that light up with the key" },
            { value: "11", label: "faults with a guided diagnosis" },
          ],
        },
      },
      es: {
        status: "En desarrollo",
        description:
          "Mi Lexus IS200 del 2000, cable a cable: los dibujos de kawa-anatomy llevados a un coche entero, hechos con el manual de reparación de Toyota y el catálogo de recambios de su propio bastidor, con un diagnóstico eléctrico guiado y un libro de taller.",
        highlights: [
          "Seis sistemas en un coche: motor y cambio, transmisión y dirección, suspensión y frenos, interior, sistema eléctrico y la carrocería cortada en sus 45 paneles. 1384 piezas, cada una con su referencia del EPC y su fuente.",
          "El vano motor como se ve con el capó abierto, con cada pieza medida en fotos de coches de serie: chapa, motor, caja del aire, radiador, frenos, cajas de relés y mazos. Cualquiera se puede ocultar o transparentar.",
          "El sistema eléctrico está simulado: pon la llave en LOCK, ACC, ON o arranque, acciona un mando y los 91 tramos de mazo se encienden con tensión, corriente o retorno a masa.",
          "Un diagnóstico guiado para once averías, desde un motor de arranque que no gira hasta un testigo SRS que no hace el chequeo. Pregunta primero lo que se ve y luego lo que se mide con el polímetro, y las lecturas esperadas salen del simulador del circuito.",
          "Un buscador de piezas por nombre en español o inglés, referencia OEM o código del despiece, y un libro de taller con la pauta de mantenimiento del manual.",
        ],
        imageAlt:
          "El vano motor del Lexus IS200 en dibujo isométrico con el capó abierto: el motor 1G-FE con su caja del aire y su admisión, las chapas cobrizas del escape, el radiador, los frenos y el cableado",
        drawing: {
          caption: "IS200 GXE10 · Vano motor · 1G-FE",
          action: "Abrir el vano motor",
          facts: [
            { value: "1384", label: "piezas, cada una con su referencia y su fuente" },
            { value: "91", label: "tramos de mazo que se encienden con la llave" },
            { value: "11", label: "averías con diagnóstico guiado" },
          ],
        },
      },
    },
  },
  {
    slug: "beacon-split",
    title: "Beacon Split",
    year: "2026",
    featured: false,
    tech: ["Tauri", "Rust", "React", "TypeScript", "xterm.js"],
    image: beaconSplit,
    link: "https://beacon-split.vercel.app/",
    repo: "https://github.com/hxst1/Beacon-Split",
    credit: edu,
    text: {
      en: {
        status: "Finished",
        description:
          "Edu Ruiz's workspace for running several Claude Code sessions at once, each with real terminals, files and git, and a tab that says which one is waiting for an answer. I ported it to Windows (a new transport to its background daemon, Windows' pseudo-console and an installer) and kept building it with him until it was done.",
        imageAlt:
          "Beacon Split window with project tabs along the top, a Claude Code session on the left and the project's files and git changes on the right",
      },
      es: {
        status: "Terminado",
        description:
          "El espacio de trabajo de Edu Ruiz para llevar varias sesiones de Claude Code a la vez, cada una con sus terminales, ficheros y git, y una pestaña que te dice cuál está esperando respuesta. Lo porté a Windows (un transporte nuevo hasta su daemon en segundo plano, la consola virtual de Windows y un instalador) y seguí construyéndolo con él hasta terminarlo.",
        imageAlt:
          "Ventana de Beacon Split con las pestañas de proyectos arriba, una sesión de Claude Code a la izquierda y los ficheros y cambios de git del proyecto a la derecha",
      },
    },
  },
]

export function getProjects(locale: Locale): Project[] {
  return projects.map(({ text, drawing, ...project }) => {
    const { drawing: labels, ...rest } = text[locale]
    return { ...project, ...rest, drawing: drawing && labels && { ...drawing, ...labels } }
  })
}
