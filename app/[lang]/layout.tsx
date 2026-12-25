import type { Metadata, Viewport } from "next"
import { Anton, Archivo, IBM_Plex_Mono, Reenie_Beanie } from "next/font/google"
import { notFound } from "next/navigation"
import Script from "next/script"

import { getDictionary } from "@/content/dictionary"
import { site } from "@/content/site"
import { isLocale, locales } from "@/lib/i18n"
import "../globals.css"

const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" })
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] })
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "600"] })
const reenie = Reenie_Beanie({ variable: "--font-reenie", subsets: ["latin"], weight: "400", preload: false })

// Only /en and /es exist; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const { meta } = getDictionary(lang)

  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    authors: [{ name: site.name, url: site.url }],
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", es: "/es", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      url: `/${lang}`,
      siteName: site.name,
      title: meta.title,
      description: meta.description,
      locale: lang === "es" ? "es_ES" : "en_US",
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  }
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#d6d4ca" },
    { media: "(prefers-color-scheme: dark)", color: "#121210" },
  ],
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  return (
    // data-scroll-behavior: Next 16 only turns off the CSS smooth scroll during navigations when asked to.
    <html lang={lang} data-scroll-behavior="smooth" className={`${anton.variable} ${archivo.variable} ${plexMono.variable} ${reenie.variable}`}>
      <body>
        {/* Ragged edges for the big type: the `toner` utility points here. */}
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter id="rough" x="-2%" y="-2%" width="104%" height="104%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="6" />
          </filter>
          <filter id="rough-small" x="-2%" y="-2%" width="104%" height="104%">
            <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="2" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="2.5" />
          </filter>
        </svg>
        {children}
        {/* Anonymous page views, no cookies: https://jimy-superveil.vercel.app */}
        <Script src="https://jimy-superveil.vercel.app/p.js" data-site="portfolio" strategy="afterInteractive" />
      </body>
    </html>
  )
}
