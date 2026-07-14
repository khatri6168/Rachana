# Rachana Construction Co. — Corporate Website

A premium multi-page corporate profile website for Rachana Construction Co., a ₹1,000+ Cr government bridge & infrastructure company. Built with **Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + TypeScript + Motion (Framer Motion) + Lenis smooth scroll**.

The home page is a cinematic scroll experience: staggered headline entrance, a self-drawing bridge, a pinned "How We Build" scroll-story (stages reveal one by one), animated counters, and a horizontal scroll-driven project showcase.

Pages: Home `/`, About `/about`, Services `/services`, Projects `/projects`, Capabilities `/capabilities`, Safety `/safety`, Sustainability `/sustainability`, Contact `/contact`.

Design direction inspired by L&T Construction (corporate trust), Webuild (premium visuals & bridge storytelling) and FlatironDragados (bridge-specific capability, safety & sustainability).

## Getting Started

```bash
npm install
npm run dev        # start dev server → http://localhost:3000
npm run build      # production build (fully static)
npm start          # serve the production build
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout — Navbar + Footer wrap every page
│   ├── page.tsx            # Home page
│   ├── about/  services/  projects/  capabilities/
│   ├── safety/  sustainability/  contact/     # one folder per page
│   └── globals.css         # Theme tokens, animations, smooth scroll
├── data/
│   └── site.ts             # ★ ALL site content — edit copy/projects here
└── components/
    ├── layout/
    │   ├── Navbar.tsx      # Top utility bar + sticky nav, active-page highlight, mobile menu
    │   └── Footer.tsx
    ├── sections/           # Hero, About, Services, Projects, Capabilities,
    │   └── …               # Certifications, Clients, Safety, Sustainability, Contact, CTABand
    └── ui/
        ├── Reveal.tsx      # Scroll-reveal animation wrapper
        ├── Counter.tsx     # Animated stat counters
        ├── PageHero.tsx    # Dark banner + breadcrumb for inner pages
        └── SectionHeading.tsx
```

## Editing Content

All text, projects, stats, certifications, clients and contact details live in
[`src/data/site.ts`](src/data/site.ts). Update that one file to change the site —
no component edits needed.

### Replacing the placeholder photos with the company's real photos

All photography lives in `public/images/` (hero, project cards, gallery,
page banners). The site currently uses licensed Unsplash placeholders —
**to use Rachana's real bridge photos, simply replace the files in
`public/images/` keeping the same filenames**, or drop in new files and
update the paths in `src/data/site.ts` (`image:` on each project, the
`gallery` array) and the `image=` prop on each page in `src/app/*/page.tsx`.

### Wiring the enquiry form

The contact form currently shows a success state client-side. To receive real
enquiries, connect `handleSubmit` in `src/components/sections/Contact.tsx` to an
email service (e.g. Resend, Formspree) or a Next.js API route.

## Theme

Brand colors are defined as CSS variables in `src/app/globals.css`:
near-black ink (`--ink`, `--ink-deep`, `--ink-soft`), premium gold
(`--accent`) and light gray (`--paper`). Display font is Space Grotesk
(`font-display`), body is Geist. Home-page animation components live in
`src/components/home/` (Motion-powered); `SmoothScroll.tsx` wraps the app
with Lenis inertial scrolling.

> Dev note: if styles ever look stale after big refactors, clear the
> Turbopack cache with `rm -rf .next` and restart `npm run dev`.
