# Juan Llinares · Portfolio

My personal site: projects, professional trajectory and contact, in English and Spanish.

**Live:** [jimy-portfolio.vercel.app](https://jimy-portfolio.vercel.app/)

## Stack

- [Next.js 16](https://nextjs.org) (App Router, static generation, `proxy.ts` for the language redirect)
- React 19 and TypeScript
- [Tailwind CSS 4](https://tailwindcss.com), with the design tokens in `app/globals.css`
- Anton, Archivo, IBM Plex Mono and Reenie Beanie through `next/font`
- Deployed on Vercel, only from `main`: `vercel.json` turns off preview deployments for other branches

## Features

- **Two languages with their own URLs.** `/en` and `/es` are prerendered pages. `/` redirects to the
  language picked last time (a `lang` cookie) or, the first time, to the browser's language.
- **A photocopied workshop manual** as the look: worn toner, tape and the decal colours of a 1999 bike, with
  the wear in two small tiles (`assets/texture/`) rather than in the text, which stays real text.
- **Light and dark** following the system setting; dark is the same sheet in negative. Every text colour
  keeps at least 4.5:1 contrast.
- **Accessible by default:** skip link, visible focus, 44 px touch targets, `lang` on every page and
  link, screen-reader hints for links that open a new tab, and animations only when the visitor
  has not asked for reduced motion.
- **SEO:** per-language metadata with `hreflang` alternates, an Open Graph image, sitemap,
  robots.txt and schema.org `Person` data.

## Development

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## Editing the content

Everything visible lives in `content/`, separate from the components:

| File                    | What it holds                                                    |
| ----------------------- | ---------------------------------------------------------------- |
| `content/projects.ts`   | Projects: links, tech, year, image and the text in each language |
| `content/experience.ts` | Jobs. `show: false` hides one without deleting it                |
| `content/dictionary.ts` | Interface text (navigation, headings, buttons)                   |
| `content/site.ts`       | Site URL and contact links                                       |

To add a project, drop a 16:10 screenshot in `assets/projects/` (WebP around 1600 px wide) and add
an entry to `content/projects.ts`. Projects with `featured: true` get the large cards and a
place in the project picker of the hero; `current: true` marks them there as _Now building_. A finished project keeps
its card: drop `current` and say so in its `status`. Use `link: null` for a project with no public page to visit (the
card is then not clickable) and `repo: null` when its code is private.

Projects with `group: "anatomy"` (kawa-anatomy and lexus-anatomy, the viewers of my own vehicles) open the
page in their own section, _Anatomies_, each across the full width. Their `drawing` is the figure captured with
a transparent background, the colour of the sheet behind it and the address of that figure, and its `facts` are
the three numbers beside it.

`assets/banner/banner.html` is the source of the covers: the Open Graph image (`app/[lang]/opengraph-image.jpg`)
and the headers of GitHub, LinkedIn and Ko-fi, one per query parameter.

## Project structure

```
app/
  [lang]/            layout, page and Open Graph image for /en and /es
  globals.css        design tokens (colours, fonts) and animations
  icon.svg, robots.ts, sitemap.ts
assets/
  projects/          project screenshots and drawings
  texture/           toner and grain tiles
  banner/            source of the social covers
components/          header, project card, copy button, icons, FC Barcelona crest
  sections/          hero, anatomy, projects, trajectory, contact, footer
  figures/           interactive figures: the radiation bench under the thesis entry
  iso/               the Anatomy kit (MIT) the figures are drawn with
content/             all the text and data
lib/i18n.ts          locales and Accept-Language negotiation
proxy.ts             redirects / to the right language
```
