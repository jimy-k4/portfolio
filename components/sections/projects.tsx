import { ArrowUpRight } from "lucide-react"

import type { Dictionary } from "@/content/dictionary"
import type { Project } from "@/content/projects"
import { contact } from "@/content/site"
import { ExternalLink } from "@/components/external-link"
import { GitHubIcon } from "@/components/icons"
import { ProjectCard } from "@/components/project-card"
import { SectionHeading } from "@/components/section-heading"
import { container } from "@/components/styles"

type Props = {
  dict: Dictionary
  projects: Project[]
}

const tilts = ["-rotate-1", "rotate-1"]

export function Projects({ dict, projects: all }: Props) {
  // The anatomies have their own section.
  const projects = all.filter((project) => !project.group)
  const featured = projects.filter((project) => project.featured)
  const others = projects.filter((project) => !project.featured)

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative">
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0" />
      <div className={`${container} relative py-20 sm:py-28`}>
        <SectionHeading id="projects-title" title={dict.work.title} subtitle={dict.work.subtitle} />

        <div className="mt-16 grid gap-x-8 gap-y-14 lg:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} labels={dict.work} featured tilt={tilts[index % 2]} />
          ))}
          {others.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              labels={dict.work}
              // An odd one out takes the whole last row instead of half of it.
              wide={others.length % 2 === 1 && index === others.length - 1}
              tilt={tilts[index % 2]}
            />
          ))}
        </div>

        <ExternalLink
          href={contact.github}
          newTabLabel={dict.work.newTab}
          className="group mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-[3px] border-dashed border-line-strong p-6 transition-colors hover:bg-accent hover:text-accent-ink"
        >
          <GitHubIcon className="size-9 shrink-0" />
          <span>
            <span className="flex items-center gap-2 font-display text-3xl uppercase">
              {dict.work.more.title}
              <ArrowUpRight aria-hidden="true" className="size-6" />
            </span>
            <span className="block">{dict.work.more.description}</span>
          </span>
        </ExternalLink>
      </div>
    </section>
  )
}
