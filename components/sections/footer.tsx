import type { Dictionary } from "@/content/dictionary"
import { site } from "@/content/site"
import { ExternalLink } from "@/components/external-link"

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t-[3px] border-line-strong">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-9">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>
          {dict.footer.builtWith}{" "}
          <ExternalLink
            href={site.repo}
            newTabLabel={dict.work.newTab}
            className="inline-flex min-h-11 items-center font-semibold text-fg underline underline-offset-4"
          >
            {dict.footer.source}
          </ExternalLink>
        </p>
      </div>
    </footer>
  )
}
