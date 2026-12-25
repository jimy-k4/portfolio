import type { AccentTitle } from "@/content/dictionary"

type Props = {
  id: string
  title: AccentTitle
  subtitle?: string
}

export function SectionHeading({ id, title, subtitle }: Props) {
  return (
    <div className="reveal grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-12">
      <h2 id={id} className="font-display text-[clamp(3rem,min(15.5vw,11vw+1.5rem),9.5rem)] leading-[1.06] tracking-[-0.01em] text-balance uppercase">
        <Title title={title} />
      </h2>
      {subtitle && <p className="max-w-md text-lg leading-relaxed text-pretty text-muted lg:justify-self-end lg:pb-4">{subtitle}</p>}
    </div>
  )
}

/** A heading in toner, with one word on a strip of the accent colour. */
export function Title({ title }: { title: AccentTitle }) {
  return (
    <span className="toner block">
      {title.before}
      <em className="inline-block -rotate-1 bg-accent px-[0.12em] text-accent-ink not-italic">{title.em}</em>
      {title.after}
    </span>
  )
}
