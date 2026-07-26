# Portfolio — Front-End Developer

**Live:** https://khoapham-dev.vercel.app

Modern, dark-themed personal portfolio built with the latest stack: **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion**. Bilingual **EN/VI** with a persistent language toggle.

## ✨ Features

- **Target Cursor** — custom reticle cursor that trails the pointer and locks onto interactive elements (`data-cursor-target`). Auto-disabled on touch devices and for `prefers-reduced-motion`.
- **Hero** — staggered entrance animation, gradient glow headline, grid backdrop.
- **About + Logo Loop** — infinite seamless tech-stack marquee, pauses on hover.
- **Projects Bento Grid** — responsive bento layout with **Laser Flow** animated conic-gradient borders per card (unique color pair each).
- **Contact** — glowing CTA + social links with hover glow.
- **i18n EN/VI** — dictionary-based, stored in `localStorage`, no hydration mismatch (`useSyncExternalStore`).
- **Responsive nav** — hamburger menu below `md`, closes on Escape, link click, or resize to desktop.
- **Accessible** — skip-to-content link, visible focus rings on every interactive element, one `h1` per page, AA contrast.
- **SEO ready** — generated OG/Twitter card, `sitemap.xml`, `robots.txt`, web manifest, Apple touch icon, JSON-LD `Person` schema.
- **Tested** — 85 Vitest specs at ~86% statement coverage, wired into GitHub Actions CI.

## 🚀 Getting started

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # production build
npm run lint           # eslint
npm run typecheck      # tsc --noEmit
npm run test           # vitest run
npm run test:coverage  # vitest + coverage report
```

## 🔧 Make it yours

| What | Where |
|---|---|
| **Your photo** | Drop a square image (400×400+) at `public/avatar.png` — the navbar logo, favicon, Apple touch icon and OG share card all pick it up automatically. Without it, the drawn `public/avatar.svg` is used. |
| Name, email, GitHub/LinkedIn, site URL | [`config/site.ts`](config/site.ts) |
| All EN/VI copy (hero, about, contact…) | [`lib/i18n/dictionaries.ts`](lib/i18n/dictionaries.ts) |
| Work history (role, period, summary, highlights, tech) | [`data/experience.ts`](data/experience.ts) |
| Projects (title, org, contribution, description EN/VI, tags, links, bento size, laser colors) | [`data/projects.ts`](data/projects.ts) |
| Tech stack icons in the logo loop | [`data/tech-stack.ts`](data/tech-stack.ts) |
| Theme colors (background, accents) | [`app/globals.css`](app/globals.css) `:root` block |

## 📁 Structure

```
app/
  layout.tsx             # Root layout: fonts, metadata, providers, JSON-LD, analytics
  page.tsx               # Single page: Hero → About → Projects → Contact
  globals.css            # Theme tokens, laser border, logo loop, focus ring
  icon.tsx               # Favicon, generated from the resolved avatar
  apple-icon.tsx         # iOS home-screen icon (generated PNG)
  opengraph-image.tsx    # Social share card (generated PNG)
  twitter-image.tsx      # Re-exports the OG card
  sitemap.ts robots.ts manifest.ts
components/
  effects/
    target-cursor.tsx    # Custom reticle cursor (ReactBits "Target Cursor" style)
    laser-flow-card.tsx  # Animated laser border wrapper (ReactBits "Laser Flow" style)
    chibi-avatar.tsx     # Hero illustration (inline SVG)
  layout/                # Navbar (+ mobile menu, EN/VI toggle), Footer, SkipLink
  providers/             # LanguageProvider (i18n context)
  sections/              # Hero, About, Experience, Projects, Contact
  seo/                   # PersonSchema (JSON-LD)
  ui/                    # BentoGrid, LogoLoop, GlowButton, SectionHeading
config/site.ts           # ← personal info lives here
data/                    # projects.ts, tech-stack.ts
lib/
  i18n/                  # dictionaries (EN/VI) + locale store
  utils.ts               # cn() helper
public/avatar.svg        # Source of truth for favicon + OG card
vitest.config.mts        # Test runner config
.github/workflows/ci.yml # Lint → typecheck → test → build
```

Tests live next to the code they cover as `*.test.ts(x)`.

## 🚢 Deploying

Pushing to `master` deploys automatically via the Vercel GitHub integration;
GitHub Actions runs lint → typecheck → test → build on the same commit.

To deploy by hand:

```bash
npx vercel deploy --prod --yes
```

Two gotchas worth knowing:

- **Let the CLI finish.** Interrupting `vercel deploy` orphans the deployment at
  status `UNKNOWN` — it never builds, produces no logs, and `vercel promote`
  rejects it with a 422. A full run takes well under two minutes.
- **`vercel build` fails locally on Windows** with `EPERM: operation not
  permitted, symlink` unless Developer Mode is on. That only blocks
  `--prebuilt` deploys; the normal flow builds on Vercel and is unaffected.

## 🎨 Notes

- Laser border colors are set per-card via `--laser-color-1/2` CSS variables.
- Anything marked `data-cursor-target` gets the cursor lock-on effect — add it to new interactive elements.
- Fonts: Inter + JetBrains Mono (both include the Vietnamese subset).
