# drfuuka

Personal portfolio of **Michael Al Furqon Akram**, Software Engineer, Fullstack & Mobile.

Live at [drfuuka.vercel.app](https://drfuuka.vercel.app)

The page is a stage. A crew of stickmen lives on it, drawn live on canvas, and
most of the work can be played with instead of read about: watch the films,
build a 3D scene by scrolling, merge monsters, type a transaction.

## Stack

| Layer     | Choice                                   |
| --------- | ---------------------------------------- |
| Framework | Next.js 15 (App Router)                  |
| Language  | TypeScript                               |
| Styling   | Tailwind CSS                             |
| Motion    | Canvas 2D and CSS, no animation library  |
| Type      | Archivo, one variable font               |
| Icons     | lucide-react                             |
| Hosting   | Vercel                                   |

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
    _sections/           One file per section of the home page, in page order
    work/[id]/           Case study pages, generated from src/data/projects.ts
    layout.tsx           Root layout, font, metadata
    opengraph-image.jpg  Share image (a still of the hero)
  components/
    stickman/            The rig (poses, costumes, props), the hero stage, the crew
    layout/              The timeline navigation
    films/ studio/ game/ finnel/ work/ career/ contact/
                         The interactive part of each section
  data/                  All content (see below)
  lib/                   Transaction parser, viewport hook
  styles/                Global CSS and design tokens
public/
  media/                 Film clips, studio renders, monsters
  assets/                Client work screenshots
```

## Editing content

Copy that changes often lives in `src/data/`. Headlines and intros are in the
matching file in `src/app/_sections/`.

- `profile.ts`: name, role, bio, socials, CV path, `siteUrl`
- `films.ts`: films, YouTube ids and view counts (update the date with them)
- `projects.ts`: case studies, client work and the archive
- `lab.ts`: things still in progress
- `monsters.ts`: the forty creatures of the merge game
- `experience.ts`: roles and the career timeline
- `capabilities.ts`: what I can be hired for
- `sections.ts`: order, names and colours of the timeline navigation

### Adding a film

1. Put a short muted clip in `public/media/films/<id>.mp4` (540 by 960, about
   5 seconds) and a still in `public/media/films/<id>.webp`.
2. Add an entry to `src/data/films.ts`. `focus` is the horizontal point of the
   still that stays visible while the strip is closed.

### Adding a stickman pose or costume

Everything is in `src/components/stickman/rig.ts`. A pose is a set of joint
positions; `mix(a, b, t)` blends two of them.

## Accessibility

With reduced motion turned on, the stickmen hold still, clips do not play on
their own and smooth scrolling is off. Everything interactive works from the
keyboard, including the merge board.

## Contact

- Website: [drfuuka.vercel.app](https://drfuuka.vercel.app)
- LinkedIn: [drfuuka](https://www.linkedin.com/in/drfuuka)
- GitHub: [drfuuka](https://github.com/drfuuka)
