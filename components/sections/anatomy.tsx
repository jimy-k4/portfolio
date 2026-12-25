import type { Dictionary } from "@/content/dictionary"
import type { Project } from "@/content/projects"
import { AnatomyPanel } from "@/components/anatomy-panel"
import { SectionHeading } from "@/components/section-heading"
import { container } from "@/components/styles"

type Props = {
  dict: Dictionary
  projects: Project[]
}

/** The interactive viewers of my own vehicles, apart from the other projects: one kit, one way of drawing. */
export function Anatomy({ dict, projects }: Props) {
  const anatomies = projects.filter((project) => project.group === "anatomy")
  if (anatomies.length === 0) return null

  return (
    <section id="anatomy" aria-labelledby="anatomy-title" className="negative border-y-[3px] border-line-strong">
      <div className={`${container} py-20 sm:py-28`}>
        <SectionHeading id="anatomy-title" title={dict.anatomy.title} subtitle={dict.anatomy.subtitle} />
        <div className="mt-14 space-y-24 sm:space-y-32">
          {anatomies.map((project, index) => (
            <AnatomyPanel key={project.slug} project={project} labels={dict.work} flipped={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
