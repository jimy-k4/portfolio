import Image from "next/image"
import { ArrowUpRight, Lock } from "lucide-react"

import type { Dictionary } from "@/content/dictionary"
import type { Project } from "@/content/projects"
import { ExternalLink } from "@/components/external-link"
import { button, buttonOutline, chip } from "@/components/styles"

type Props = {
  project: Project
  labels: Dictionary["work"]
  /** Puts the drawing on the right on large screens. */
  flipped?: boolean
}

const plates = { lilac: "bg-lilac text-ink", steel: "bg-steel text-ink" }

/** A vehicle across the whole width: its drawing on a torn sheet, and its figures beside it. */
export function AnatomyPanel({ project, labels, flipped = false }: Props) {
  const { drawing } = project
  if (!drawing) return null

  return (
    <article id={project.slug} className="reveal">
      <div className={`grid items-center gap-8 lg:gap-12 ${flipped ? "lg:grid-cols-[5fr_7fr]" : "lg:grid-cols-[7fr_5fr]"}`}>
        <div className={`torn relative px-4 pt-14 pb-8 sm:px-8 sm:pt-16 ${plates[drawing.plate]} ${flipped ? "lg:order-last" : ""}`}>
          <p className="absolute top-5 left-5 pr-5 font-mono text-xs font-semibold uppercase sm:left-8">{drawing.caption}</p>
          <Image
            src={drawing.light}
            alt={project.imageAlt}
            sizes="(min-width: 1440px) 780px, (min-width: 1024px) 56vw, 100vw"
            className="h-auto max-h-[46rem] w-full object-contain"
          />
        </div>

        <div>
          <p className="font-mono text-xs font-semibold text-subtle uppercase">
            {project.year}
            {project.status && ` / ${project.status}`}
          </p>
          <h3 className="mt-3 font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-none uppercase">{project.title}</h3>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">{project.description}</p>

          <dl className="mt-7 border-b-2 border-line-strong">
            {drawing.facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[6.5rem_1fr] items-center gap-4 border-t-2 border-line-strong py-2.5">
                <dt className="order-last leading-snug">{fact.label}</dt>
                <dd className="font-display text-4xl leading-tight text-accent-text">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap gap-3">
            <ExternalLink href={drawing.url} newTabLabel={labels.newTab} className={button}>
              {drawing.action}
              <ArrowUpRight aria-hidden="true" className="size-5" />
            </ExternalLink>
            {project.link && (
              <ExternalLink href={project.link} newTabLabel={labels.newTab} className={buttonOutline}>
                {labels.visit}
              </ExternalLink>
            )}
          </div>
        </div>
      </div>

      {project.highlights && (
        <ul aria-label={labels.highlights} className="mt-10 gap-10 md:columns-2">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="mb-4 flex break-inside-avoid gap-3 leading-relaxed text-pretty">
              <span aria-hidden="true" className="mt-[0.5em] size-2 shrink-0 bg-accent-text" />
              {highlight}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-4">
        <ul aria-label={labels.tech} className="flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li key={tech} className={chip}>
              {tech}
            </li>
          ))}
        </ul>
        <p className="inline-flex items-center gap-2 text-sm text-subtle">
          <Lock aria-hidden="true" className="size-4" />
          {labels.privateCode}
        </p>
      </div>
    </article>
  )
}
