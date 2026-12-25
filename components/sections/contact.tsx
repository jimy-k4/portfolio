import { Coffee, Mail } from "lucide-react"

import type { Dictionary } from "@/content/dictionary"
import { contact } from "@/content/site"
import { CopyEmail } from "@/components/copy-email"
import { ExternalLink } from "@/components/external-link"
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons"
import { SectionHeading } from "@/components/section-heading"
import { buttonOutline, container } from "@/components/styles"

export function Contact({ dict }: { dict: Dictionary }) {
  const { contact: text } = dict
  const links = [
    { href: contact.linkedin, label: "LinkedIn", icon: <LinkedInIcon className="size-4" /> },
    { href: contact.github, label: "GitHub", icon: <GitHubIcon className="size-4" /> },
    { href: contact.kofi, label: "Ko-fi", icon: <Coffee aria-hidden="true" className="size-4" /> },
    { href: contact.brutoX, label: text.brutoOnX, icon: <XIcon className="size-3.5" /> },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="flooded border-t-[3px] border-line-strong">
      <div className={`${container} py-20 sm:py-32`}>
        <SectionHeading id="contact-title" title={text.title} />
        <p className="mt-8 max-w-xl text-xl leading-relaxed text-pretty">{text.description}</p>

        <div className="mt-10 flex flex-wrap items-center gap-2 sm:gap-3">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex min-h-14 max-w-full items-center gap-3 bg-accent px-4 text-base font-bold text-accent-ink transition-transform hover:-rotate-1 motion-reduce:transition-none sm:min-h-16 sm:px-7 sm:text-2xl"
          >
            <Mail aria-hidden="true" className="size-6 shrink-0" />
            <span className="truncate">{contact.email}</span>
          </a>
          <CopyEmail email={contact.email} copyLabel={text.copy} copiedLabel={text.copied} failedLabel={text.copyFailed} />
        </div>

        <ul className="mt-8 flex flex-wrap gap-3">
          {links.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href} newTabLabel={dict.work.newTab} className={buttonOutline}>
                {link.icon}
                {link.label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
