import Image from "next/image"
import { ArrowUpRight, Lock, Trophy } from "lucide-react"

import type { Dictionary } from "@/content/dictionary"
import type { Project } from "@/content/projects"
import { ExternalLink } from "@/components/external-link"
import { GitHubIcon, ProductHuntIcon, XIcon } from "@/components/icons"
import { chip } from "@/components/styles"

type Props = {
  project: Project
  labels: Dictionary["work"]
  featured?: boolean
  /** Takes the whole row, with the image beside the text on large screens. */
  wide?: boolean
  /** Sticks the photo slightly crooked, as if by hand. */
  tilt?: string
}

const footLink = "inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline"

/** A project as a photo taped to the sheet. */
export function ProjectCard({ project, labels, featured = false, wide = false, tilt = "" }: Props) {
  return (
    <article
      id={project.slug}
      className={`reveal group relative flex flex-col border-[3px] border-line-strong bg-surface p-3 sm:p-4 ${wide ? "lg:col-span-2 lg:grid lg:grid-cols-[2fr_3fr] lg:gap-6" : ""}`}
    >
      <div className={`relative ${wide ? "lg:self-start" : ""} ${tilt}`}>
        <span aria-hidden="true" className="tape -top-7 left-[calc(50%-3.75rem)] z-10 rotate-2" />
        <div className="aspect-[16/10] overflow-hidden border-[3px] border-line-strong bg-bg">
          <Image
            src={project.image}
            alt={project.imageAlt}
            placeholder="blur"
            sizes={wide ? "(min-width: 1024px) 40vw, 100vw" : "(min-width: 1440px) 660px, (min-width: 1024px) 50vw, 100vw"}
            className="size-full object-cover"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-2 pt-5 sm:p-3 sm:pt-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs font-semibold text-subtle uppercase">
          <span>
            {project.year}
            {project.status && ` / ${project.status}`}
          </span>
          {project.award && project.awardUrl && (
            // Above the card's link overlay, so it opens the proof instead of the project.
            <ExternalLink
              href={project.awardUrl}
              newTabLabel={labels.newTab}
              className="relative z-10 inline-flex items-center gap-1.5 bg-violet px-2 py-1 text-white before:absolute before:inset-x-0 before:-inset-y-2.5"
            >
              <Trophy aria-hidden="true" className="size-3.5" />
              {project.award}
            </ExternalLink>
          )}
        </div>

        <h3 className={`mt-3 font-display leading-[1.05] uppercase ${featured ? "text-6xl sm:text-7xl" : "text-5xl"}`}>
          {project.link ? (
            // The ::after overlay makes the whole card a link to the live project.
            <ExternalLink
              href={project.link}
              newTabLabel={labels.newTab}
              className="inline-flex items-center gap-2 after:absolute after:inset-0 after:content-['']"
            >
              <span className="group-hover:bg-accent group-hover:text-accent-ink">{project.title}</span>
              <ArrowUpRight aria-hidden="true" className="size-9 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none" />
            </ExternalLink>
          ) : (
            project.title
          )}
        </h3>

        <p className={`mt-3 leading-relaxed text-pretty text-muted ${featured ? "sm:text-lg" : ""}`}>{project.description}</p>

        {featured && project.highlights && (
          <ul aria-label={labels.highlights} className="mt-5 space-y-2.5">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-[15px] leading-relaxed text-pretty">
                <span aria-hidden="true" className="mt-[0.5em] size-2 shrink-0 bg-accent-text" />
                {highlight}
              </li>
            ))}
          </ul>
        )}

        <ul aria-label={labels.tech} className="mt-6 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li key={tech} className={chip}>
              {tech}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-5 pt-5 text-sm">
          {project.repo ? (
            <ExternalLink href={project.repo} newTabLabel={labels.newTab} className={footLink}>
              <GitHubIcon className="size-4" />
              {labels.code}
            </ExternalLink>
          ) : (
            <span className="inline-flex min-h-11 items-center gap-2 text-subtle">
              <Lock aria-hidden="true" className="size-4" />
              {labels.privateCode}
            </span>
          )}
          {project.social && (
            <ExternalLink href={project.social.url} newTabLabel={labels.newTab} className={footLink}>
              <XIcon className="size-3.5" />
              {project.social.label}
            </ExternalLink>
          )}
          {project.productHunt && (
            <ExternalLink href={project.productHunt} newTabLabel={labels.newTab} className={footLink}>
              <ProductHuntIcon className="size-4" />
              Product Hunt
            </ExternalLink>
          )}
          {project.credit && (
            <span className="inline-flex items-center gap-1 text-subtle">
              {labels.with}
              <ExternalLink
                href={project.credit.url}
                newTabLabel={labels.newTab}
                className="inline-flex min-h-11 items-center font-semibold text-fg underline underline-offset-4"
              >
                {project.credit.name}
              </ExternalLink>
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
