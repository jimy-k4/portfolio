"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import type { Dictionary } from "@/content/dictionary"
import { localeCookie, otherLocale, type Locale } from "@/lib/i18n"

type Props = {
  locale: Locale
  nav: Dictionary["nav"]
}

export function SiteHeader({ locale, nav }: Props) {
  const [active, setActive] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  const links = [
    { id: "anatomy", label: nav.anatomy },
    { id: "projects", label: nav.work },
    { id: "trajectory", label: nav.experience },
    { id: "contact", label: nav.contact },
  ]

  // Highlight the section that crosses the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    for (const id of ["top", "anatomy", "projects", "trajectory", "contact"]) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    const closeOnOutsideTap = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    window.addEventListener("keydown", closeOnEscape)
    window.addEventListener("pointerdown", closeOnOutsideTap)
    return () => {
      window.removeEventListener("keydown", closeOnEscape)
      window.removeEventListener("pointerdown", closeOnOutsideTap)
    }
  }, [menuOpen])

  const other = otherLocale(locale)
  // Switching language keeps the visitor in the section they were reading.
  const otherHref = active && active !== "top" ? `/${other}#${active}` : `/${other}`
  const rememberLocale = () => {
    document.cookie = `${localeCookie}=${other}; path=/; max-age=31536000; samesite=lax`
  }

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 border-b-[3px] border-line-strong bg-bg">
      <div className="relative mx-auto flex max-w-[90rem] items-center justify-between gap-2 px-4 py-1.5 sm:px-9">
        <a href="#top" className="flex min-h-11 items-center gap-3 font-display text-xl uppercase">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center bg-accent text-lg text-accent-ink"
          >
            JL
          </span>
          <span className="sr-only sm:not-sr-only">Juan Llinares</span>
          <span className="sr-only">, {nav.backToTop}</span>
        </a>

        <nav aria-label={nav.label} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className="flex min-h-11 items-center px-3 font-mono text-xs font-semibold uppercase hover:bg-surface aria-[current]:bg-fg aria-[current]:text-bg lg:px-4 lg:text-sm"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href={otherHref}
            hrefLang={other}
            onClick={rememberLocale}
            className="flex min-h-11 min-w-11 items-center justify-center border-2 border-line-strong px-3 font-mono text-sm font-semibold hover:bg-accent hover:text-accent-ink"
          >
            <span lang={other}>{other.toUpperCase()}</span>
            <span className="sr-only" lang={other}>
              , {nav.switchLabel}
            </span>
          </Link>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 place-items-center md:hidden"
          >
            {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            <span className="sr-only">{menuOpen ? nav.closeMenu : nav.openMenu}</span>
          </button>
        </div>

        <nav
          id="mobile-menu"
          hidden={!menuOpen}
          aria-label={nav.label}
          className="absolute inset-x-0 top-full border-y-[3px] border-line-strong bg-bg md:hidden"
        >
          <ul>
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === id ? "location" : undefined}
                  className="flex min-h-14 items-center border-t border-line px-4 font-display text-2xl uppercase aria-[current]:bg-accent aria-[current]:text-accent-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
