# drfuuka

Personal portfolio of **Michael Al Furqon Akram** — Software Engineer, Fullstack & Mobile.

Live at [drfuuka.vercel.app](https://drfuuka.vercel.app)

## Stack

| Layer     | Choice                          |
| --------- | ------------------------------- |
| Framework | Next.js 14 (App Router)         |
| Language  | TypeScript                      |
| Styling   | Tailwind CSS                    |
| Motion    | Framer Motion, View Transitions |
| Icons     | lucide-react                    |
| Hosting   | Vercel                          |

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Scripts

| Command             | Does                            |
| ------------------- | ------------------------------- |
| `npm run dev`       | Start dev server                |
| `npm run build`     | Production build                |
| `npm run start`     | Serve the production build      |
| `npm run lint`      | ESLint via `next lint`          |
| `npm run typecheck` | `tsc --noEmit`                  |

## Structure

```
src/
  app/
    _sections/     Page sections (hero, work, experience, practice, contact)
    layout.tsx     Root layout, fonts, metadata
    page.tsx       Home
    icon.tsx       Generated favicon
    opengraph-image.tsx  Generated OG image
    robots.ts      robots.txt
    sitemap.ts     sitemap.xml
    not-found.tsx  404
  components/
    layout/        Header, footer, scroll rail
    motion/        Cursor, intro, reveal, magnetic, smooth scroll
    ui/            Lightbox, section header
  data/            Content source of truth (profile, projects, experience, capabilities)
  lib/             Small helpers (cn, view transitions)
  styles/          Global CSS and design tokens
```

## Editing content

All copy lives in `src/data/` — no component edits needed for content changes.

- `profile.ts` — name, role, bio, socials, CV path, `siteUrl`
- `projects.ts` — case studies and archive entries, plus optional `links`
- `experience.ts` — roles and timeline
- `capabilities.ts` — practice areas

## Contact

- Website — [drfuuka.vercel.app](https://drfuuka.vercel.app)
- LinkedIn — [drfuuka](https://www.linkedin.com/in/drfuuka)
- GitHub — [drfuuka](https://github.com/drfuuka)
