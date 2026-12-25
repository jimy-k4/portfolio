import Image from "next/image"
import { ArrowDown, BriefcaseBusiness, Mail, MapPin } from "lucide-react"

import type { Dictionary } from "@/content/dictionary"
import type { getProfile } from "@/content/profile"
import type { Project } from "@/content/projects"
import { contact } from "@/content/site"
import { ExternalLink } from "@/components/external-link"
import { GitHubIcon, LinkedInIcon } from "@/components/icons"
import { button, buttonOutline, container } from "@/components/styles"

type Props = {
  dict: Dictionary
  projects: Project[]
  profile: ReturnType<typeof getProfile>
}

export function Hero({ dict, projects, profile }: Props) {
  const { hero } = dict
  const cover = projects.find((project) => project.drawing)?.drawing
  const featured = projects.filter((project) => project.featured).sort((a, b) => Number(!a.drawing) - Number(!b.drawing))
  const awarded = projects.find((project) => project.award && project.awardUrl)
  const icon = "grid size-12 place-items-center border-2 border-transparent transition-colors hover:border-line-strong"

  return (
    <section id="top" aria-labelledby="top-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0" />

      <div className={`${container} relative pt-24 pb-10`}>
        <h1
          id="top-title"
          className="toner font-display text-[clamp(5rem,27vw,17rem)] leading-[1.02] tracking-[-0.012em] uppercase md:text-[min(17vw,15.4rem)] md:whitespace-nowrap"
        >
          Juan Llinares
        </h1>

        <div className="relative mt-2 grid gap-8 md:-mt-[6vw] lg:-mt-[5vw] lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:items-end lg:gap-10 xl:-mt-16">
          {cover && (
            <div className="relative lg:order-last">
              <Decals />
              <Image
                src={cover.light}
                alt=""
                preload
                sizes="(min-width: 1440px) 940px, (min-width: 1024px) 65vw, 100vw"
                className="slap relative h-auto w-full"
              />
              <p aria-hidden="true" className="absolute top-[9%] left-0 hidden -rotate-6 font-hand text-4xl leading-[0.8] whitespace-pre-line lg:block">
                {hero.note}
                <svg viewBox="0 0 80 90" className="ml-28 w-14 fill-none stroke-current stroke-[3]">
                  <path d="M8 6C40 14 58 36 64 80M48 66l16 16 12-19" />
                </svg>
              </p>
            </div>
          )}

          <div className="lg:pt-32 lg:pb-4">
            {awarded && (
              <ExternalLink
                href={awarded.awardUrl!}
                newTabLabel={dict.work.newTab}
                className="slap mb-9 inline-block -rotate-3 bg-violet px-4 py-3 text-white [animation-delay:250ms] hover:rotate-0"
              >
                <span className="block font-display text-2xl leading-tight uppercase sm:text-3xl">{awarded.award}</span>
                <span className="font-mono text-xs font-semibold uppercase">{awarded.title}</span>
              </ExternalLink>
            )}

            <div className="slap relative border-[3px] border-line-strong bg-surface p-5 [animation-delay:120ms] lg:-rotate-1">
              <span aria-hidden="true" className="tape -top-4 -left-6 -rotate-[24deg]" />
              <p className="font-mono text-xs font-semibold uppercase">{hero.eyebrow}</p>
              <p className="mt-3 leading-relaxed text-pretty">{hero.description}</p>
              <ul className="mt-4 space-y-1 text-sm text-muted">
                <li className="flex items-center gap-2">
                  <MapPin aria-hidden="true" className="size-4 shrink-0" />
                  {profile.location}
                </li>
                <li className="flex items-center gap-2">
                  <BriefcaseBusiness aria-hidden="true" className="size-4 shrink-0" />
                  {profile.availability}
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <a href="#anatomy" className={button}>
                  {hero.cta}
                  <ArrowDown aria-hidden="true" className="size-5" />
                </a>
                <a href={`mailto:${contact.email}`} className={buttonOutline}>
                  <Mail aria-hidden="true" className="size-5" />
                  {hero.email}
                </a>
                <ExternalLink href={contact.github} newTabLabel={dict.work.newTab} className={icon}>
                  <GitHubIcon className="size-5" />
                  <span className="sr-only">GitHub</span>
                </ExternalLink>
                <ExternalLink href={contact.linkedin} newTabLabel={dict.work.newTab} className={icon}>
                  <LinkedInIcon className="size-5" />
                  <span className="sr-only">LinkedIn</span>
                </ExternalLink>
              </div>
            </div>
          </div>
        </div>

        {/* Like the car select of a racing game from the same years. */}
        <nav aria-label={hero.select} className="mt-10">
          <ul className="grid grid-cols-2 border-[3px] border-line-strong bg-surface lg:grid-cols-4">
            {featured.map((project, index) => (
              <li
                key={project.slug}
                className={`border-line-strong ${index % 2 ? "border-l-[3px]" : ""} ${index > 1 ? "border-t-[3px] lg:border-t-0" : ""} ${index === 2 ? "lg:border-l-[3px]" : ""}`}
              >
                <a
                  href={`#${project.slug}`}
                  className="group flex h-full flex-col gap-2 p-3 transition-colors hover:bg-accent hover:text-accent-ink sm:flex-row sm:items-center sm:gap-4"
                >
                  <Image
                    src={project.drawing?.light ?? project.image}
                    alt=""
                    sizes="112px"
                    className="h-16 w-24 shrink-0 object-contain"
                  />
                  <span>
                    <span className="block font-display text-xl leading-tight uppercase">{project.title}</span>
                    <span className="font-mono text-xs text-muted group-hover:text-accent-ink">{project.current ? hero.nowBuilding : project.year}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}

/** The blocks of colour behind the bike, cut like its own decals. */
function Decals() {
  return (
    <svg aria-hidden="true" viewBox="0 0 970 520" preserveAspectRatio="none" className="toner absolute inset-x-0 bottom-[12%] h-[62%] w-full">
      <path className="fill-lime" d="M120 0H970V300L700 520H0Z" />
      <path className="fill-violet" d="M700 520 970 300V420L850 520Z" />
      <path className="fill-bone" d="M0 520 26 408 560 520Z" />
    </svg>
  )
}
