# Portfolio — Front-End Developer

Modern, dark-themed personal portfolio built with the latest stack: **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion**. Bilingual **EN/VI** with a persistent language toggle.

## ✨ Features

- **Target Cursor** — custom reticle cursor that trails the pointer and locks onto interactive elements (`data-cursor-target`). Auto-disabled on touch devices and for `prefers-reduced-motion`.
- **Hero** — staggered entrance animation, gradient glow headline, grid backdrop.
- **About + Logo Loop** — infinite seamless tech-stack marquee, pauses on hover.
- **Projects Bento Grid** — responsive bento layout with **Laser Flow** animated conic-gradient borders per card (unique color pair each).
- **Contact** — glowing CTA + social links with hover glow.
- **i18n EN/VI** — dictionary-based, stored in `localStorage`, no hydration mismatch (`useSyncExternalStore`).

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # eslint
```

## 🔧 Make it yours

| What | Where |
|---|---|
| Name, email, GitHub/LinkedIn, site URL | [`config/site.ts`](config/site.ts) |
| All EN/VI copy (hero, about, contact…) | [`lib/i18n/dictionaries.ts`](lib/i18n/dictionaries.ts) |
| Projects (title, description EN/VI, tags, links, bento size, laser colors) | [`data/projects.ts`](data/projects.ts) |
| Tech stack icons in the logo loop | [`data/tech-stack.ts`](data/tech-stack.ts) |
| Theme colors (background, accents) | [`app/globals.css`](app/globals.css) `:root` block |

## 📁 Structure

```
app/
  layout.tsx            # Root layout: fonts, metadata, LanguageProvider, TargetCursor
  page.tsx              # Single page: Hero → About → Projects → Contact
  globals.css           # Theme tokens, laser border, logo loop, grid texture
components/
  effects/
    target-cursor.tsx   # Custom reticle cursor (ReactBits "Target Cursor" style)
    laser-flow-card.tsx # Animated laser border wrapper (ReactBits "Laser Flow" style)
  layout/               # Navbar (with EN/VI toggle), Footer
  providers/            # LanguageProvider (i18n context)
  sections/             # Hero, About, Projects, Contact
  ui/                   # BentoGrid, LogoLoop, GlowButton, SectionHeading
config/site.ts          # ← personal info lives here
data/                   # projects.ts, tech-stack.ts
lib/
  i18n/                 # dictionaries (EN/VI) + locale store
  utils.ts              # cn() helper
```

## 🎨 Notes

- Laser border colors are set per-card via `--laser-color-1/2` CSS variables.
- Anything marked `data-cursor-target` gets the cursor lock-on effect — add it to new interactive elements.
- Fonts: Inter + JetBrains Mono (both include the Vietnamese subset).
