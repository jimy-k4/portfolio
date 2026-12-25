import type { Locale } from "@/lib/i18n"

/** A heading with one word on a strip of colour: `${before}<em>${em}</em>${after}`. */
export type AccentTitle = { before: string; em: string; after: string }

const en = {
  meta: {
    title: "Juan Llinares · Senior Full Stack Developer",
    description:
      "Senior full stack developer and computer engineer in Alicante, Spain. I build Gym.y, made Bruto and draw my own vehicles part by part in kawa-anatomy and lexus-anatomy. Software that is easy to use and accessible to everyone. Open to freelance work.",
  },
  nav: {
    label: "Sections",
    skip: "Skip to content",
    backToTop: "back to top",
    work: "Work",
    anatomy: "Anatomies",
    experience: "Experience",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLabel: "Ver esta página en español",
  },
  hero: {
    eyebrow: "Computer Engineer · Senior Full Stack Developer",
    description:
      "I build software people actually use. By day, software for tax administrations in Spain and Latin America at gtt; the rest of the time, my own products, like Gym.y and Bruto, and two vehicles drawn part by part, with one rule: easy to use and accessible to everyone.",
    cta: "See my work",
    email: "Email me",
    nowBuilding: "Now building",
    /** Handwritten beside the bike, on large screens. */
    note: "every part with\nits part number",
    select: "Pick a project",
  },
  work: {
    title: { before: "Selected ", em: "work", after: "" } as AccentTitle,
    subtitle: "Products I have designed, built and shipped. The first two are live and in use.",
    code: "Code",
    privateCode: "Private code",
    visit: "All its systems",
    tech: "Technologies",
    with: "With",
    highlights: "Highlights",
    more: {
      title: "More on GitHub",
      description: "Experiments, university assignments and small tools.",
    },
    newTab: "(opens in a new tab)",
  },
  anatomy: {
    title: { before: "Machines, ", em: "part by part", after: "" } as AccentTitle,
    subtitle:
      "Interactive viewers of my own vehicles, drawn from the factory manuals and the parts catalogue: every part with its real number, every system working live.",
  },
  experience: {
    title: { before: "Professional ", em: "trajectory", after: "" } as AccentTitle,
    subtitle: "Passionate about creating and inspired by what I have yet to master. Ignorance is just a state of transition.",
    kinds: { work: "Work", education: "Education", competition: "Competition" },
    skills: "Tech I work with",
    languages: "Languages",
    certifications: "Certifications · OpenWebinars",
  },
  contact: {
    title: { before: "Let's build something ", em: "together", after: "." } as AccentTitle,
    description: "Have a project in mind, or want to talk about one of mine? I take on freelance work and I'm open to new opportunities.",
    copy: "Copy email address",
    copied: "Email address copied",
    copyFailed: "Could not copy it, here it is:",
    brutoOnX: "Bruto on X",
  },
  footer: {
    builtWith: "Built with Next.js and Tailwind CSS.",
    source: "Source code",
  },
}

export type Dictionary = typeof en

const es: Dictionary = {
  meta: {
    title: "Juan Llinares · Desarrollador Senior Full Stack",
    description:
      "Desarrollador senior full stack e ingeniero informático en Alicante. Construyo Gym.y, hice Bruto y dibujo mis propios vehículos pieza a pieza en kawa-anatomy y lexus-anatomy. Software fácil de usar y accesible para todos. Acepto encargos.",
  },
  nav: {
    label: "Secciones",
    skip: "Saltar al contenido",
    backToTop: "volver arriba",
    work: "Proyectos",
    anatomy: "Anatomías",
    experience: "Trayectoria",
    contact: "Contacto",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    switchLabel: "View this page in English",
  },
  hero: {
    eyebrow: "Ingeniero Informático · Desarrollador Senior Full Stack",
    description:
      "Construyo software que la gente usa de verdad. De día, software para haciendas públicas de España y Latinoamérica en gtt; el resto del tiempo, productos propios, como Gym.y y Bruto, y dos vehículos dibujados pieza a pieza, con una regla: que sean fáciles de usar y accesibles para todos.",
    cta: "Ver proyectos",
    email: "Escríbeme",
    nowBuilding: "Ahora mismo",
    note: "cada pieza con\nsu número de recambio",
    select: "Elige un proyecto",
  },
  work: {
    title: { before: "Proyectos ", em: "destacados", after: "" },
    subtitle: "Productos que he diseñado, construido y publicado. Los dos primeros están en marcha y en uso.",
    code: "Código",
    privateCode: "Código privado",
    visit: "Todos sus sistemas",
    tech: "Tecnologías",
    with: "Con",
    highlights: "Lo esencial",
    more: {
      title: "Más en GitHub",
      description: "Experimentos, prácticas de la universidad y herramientas pequeñas.",
    },
    newTab: "(se abre en una pestaña nueva)",
  },
  anatomy: {
    title: { before: "Máquinas, ", em: "pieza a pieza", after: "" },
    subtitle:
      "Visores interactivos de mis propios vehículos, dibujados con los manuales de fábrica y el catálogo de recambios: cada pieza con su número real, cada sistema funcionando en vivo.",
  },
  experience: {
    title: { before: "Trayectoria ", em: "profesional", after: "" },
    subtitle: "Apasionado de crear e inspirado por lo que aún no domino. El desconocimiento es un simple estado de transición.",
    kinds: { work: "Trabajo", education: "Formación", competition: "Competición" },
    skills: "Con qué trabajo",
    languages: "Idiomas",
    certifications: "Certificaciones · OpenWebinars",
  },
  contact: {
    title: { before: "¿Construimos algo ", em: "juntos", after: "?" },
    description: "¿Tienes un proyecto en mente o quieres hablar de alguno de los míos? Acepto encargos y estoy abierto a nuevas oportunidades.",
    copy: "Copiar dirección de email",
    copied: "Dirección de email copiada",
    copyFailed: "No se ha podido copiar, aquí la tienes:",
    brutoOnX: "Bruto en X",
  },
  footer: {
    builtWith: "Hecho con Next.js y Tailwind CSS.",
    source: "Código fuente",
  },
}

const dictionaries: Record<Locale, Dictionary> = { en, es }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}
