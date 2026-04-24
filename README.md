# Akshay Shiyani — Portfolio

Production-grade portfolio for an AI/ML Engineer. Built with **Next.js 15** (App Router), **React 19**, **TypeScript**, and **Tailwind CSS**. Dark-mode by default, typography-focused, minimal animations.

## Stack

- Next.js 15 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS 3.4
- Inter + JetBrains Mono (next/font)

## Run locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:3000
```

### Production build

```bash
npm run build
npm run start
```

## Project Structure

```
Portfolio/
├── app/
│   ├── layout.tsx         # Root layout, fonts, metadata
│   ├── page.tsx           # Home (stitches every section)
│   └── globals.css        # Tailwind + design tokens
├── components/
│   ├── Navbar.tsx         # Sticky nav + scroll-spy
│   ├── Hero.tsx           # Name, headline, CTAs, avatar
│   ├── About.tsx
│   ├── Projects.tsx       # Section wrapper
│   ├── ProjectCard.tsx    # Expandable card (architecture + code tabs)
│   ├── ArchitectureDiagram.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── Reveal.tsx         # IntersectionObserver fade-in
├── lib/
│   └── data.ts            # All content lives here — edit to update the site
├── public/
│   └── akshay.jpg         # Profile photo
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.mjs
├── tsconfig.json
└── package.json
```

## Content

All copy (profile, projects, skills, experience) lives in [lib/data.ts](lib/data.ts). Update one file — the whole site re-renders.

## Sections

1. **Hero** — positioning, CTAs, profile photo with glow
2. **About** — three engineering pillars (production-first, systems thinking, cost-aware)
3. **Projects** — Curie (Agentic AI), LLM Observability, Pandemic Risk ML. Each card expands to reveal an animated architecture diagram and a code snippet.
4. **Skills** — grouped AI/ML · GenAI · Backend · Frontend · Tools
5. **Experience** — HealthArk AI/ML intern, timeline-style
6. **Contact** — email, LinkedIn, GitHub

## Notes

- Animations are CSS-only (no framer-motion). Sections fade in on scroll via an `IntersectionObserver` in `Reveal.tsx`.
- No images other than the profile photo — everything else is typography and CSS.
- Fully responsive; tested on mobile, tablet, desktop.

## Deploy

Push to GitHub, import on Vercel — no config needed.
