# Gaajendren — Portfolio (Astro + TypeScript)

Astro/TypeScript port of the original static HTML/CSS/JS portfolio.

## Setup

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks (astro check) then builds to dist/
npm run preview  # serve the production build locally
```

## Required assets

Copy these into `public/` (same filenames as the original site) — they
weren't part of the uploaded source so they're referenced but not included:

```
logo.jpg  port.png  speedometer.png  UTHM_Logo.png
gaajen_resume.pdf
1.png 2.png 3.png 4.png 5.png
```

## What changed, and why

**Structure**
- One 365-line `index.html` → `src/pages/index.astro` composed from focused
  components (`Nav`, `Hero`, `AboutPanel`, `SkillsPanel`, `ExperienceSection`,
  `LatestWork`, `ContactSection`, …) under `src/components/`.
- The 6 nearly-identical project cards and 4 skill cards are now generated
  from typed arrays in `src/data/` (`projects.ts`, `skills.ts`,
  `experience.ts`) via `.map()`. Adding a project or skill is now a data
  entry, not a copy-pasted HTML block.

**JS → TS, with actual behavior changes, not just type annotations**
- `src/scripts/scroll-reveal.ts` replaces the `window.scrollY > 1400 / 1600 /
  4500` magic-number checks with `IntersectionObserver`. The browser only
  notifies us when a `[data-reveal]` element's visibility actually changes,
  instead of recalculating on every scroll pixel — and it no longer breaks
  if content height changes.
- `src/scripts/nav-scroll.ts` keeps the one effect that genuinely needs a
  scroll listener (the nav shrink), but batches it through
  `requestAnimationFrame` so class toggling happens once per frame, not
  once per scroll event. Dropped the stray `console.log(window.scrollY)`.
- `src/scripts/skill-drawer.ts` is a typed `SkillDrawer` class. The old code
  kept a `drawerData` object in JS that had to be kept in sync with the HTML
  by hand; now each skill card carries its own `data-label` / `data-color` /
  `data-tech` attributes (rendered server-side from `skills.ts`), and the
  drawer just reads whichever card was clicked. One source of truth.
- `src/scripts/clipboard.ts` replaces the inline `onclick="show_toast()"`
  with a `data-copy="<number>"` attribute and an `async/await` clipboard
  call with proper error handling.
- `flowbite` and the behavior scripts are bundled by Astro/Vite
  (`src/scripts/main.ts`) instead of loaded from a CDN `<script>` tag.

**Styling**
- Tailwind v4 (`@import "tailwindcss"`) stays as-is — Astro's Vite plugin
  picks up classes used anywhere in `.astro` files automatically, no content
  globs to maintain.
- The hand-written CSS from `style.css` (drawer, experience cards, keyframes)
  moved into `src/styles/global.css`, plus a small `[data-reveal]` rule that
  backs the new IntersectionObserver-based reveal.

## Motion system (GSAP + Lenis)

Added on top of the base port, following a "premium agency site" blueprint
adapted to this Astro project (the blueprint assumed Next.js — Lenis/GSAP
don't care which framework loads them, so the stack stayed Astro and only
the motion layer changed).

```
src/scripts/motion/
  gsap-setup.ts      registers ScrollTrigger once, sets power3.out defaults
  lenis.ts           Lenis driven by the GSAP ticker (the "sync" the blueprint calls the secret)
  reduced-motion.ts  prefers-reduced-motion check every module honors
  hero.ts            logo fade, word-by-word headline reveal, subtext fade-up,
                      CTA scale-in, slow scroll-tied background-glow parallax
  about.ts           glow scale+fade, text slide-in (x: -30 → 0)
  skills.ts          skill chips stagger reveal (0.04s each)
  stats.ts           CGPA + project-count count-up, image scale+fade, underline grow
  experience.ts      experience cards fade-up, staggered
  section-title.ts   shared fade-up for "EXPERIENCE" / "LATEST WORK" headings
  projects.ts        staggered slide-up entrance + mouse-tilt (±2°) + image hover scale
  contact.ts         headline reveal, one CTA pulse at +1.2s, slow gradient drift
  index.ts           orchestrates all of the above, called once from main.ts
```

**Rules followed throughout:** one motion style per section (no section
mixes fade + slide + rotate + parallax), movements capped at 20–60px (tilt
capped at 2°), `power3.out`/`power1.out` easing, only the background-glow
layers use continuous `scrub`/`repeat` motion, everything else plays once.
The optional pinned horizontal-scroll showcase from the blueprint was left
out — the existing sticky-stack project section already gives that section
its own identity, and the blueprint says "once only" for a reason.

**Reduced motion:** every module checks `prefers-reduced-motion` and either
skips entirely (entrance timelines) or shows the resolved end-state
immediately (the stats counters render their final numbers without
animating).

If you add a project to `src/data/projects.ts`, the "N shipped projects"
counter in the stats tile updates automatically — it's `projects.length`,
not a hardcoded number.

**Known gap to fix**
- The original email links used Cloudflare's email-obfuscation rewrite
  (`/cdn-cgi/l/email-protection#...`), which only decodes when the page is
  served through Cloudflare's proxy — it's not something a static Astro
  build can reproduce. Both spots (`Nav.astro`, `ContactSection.astro`) now
  point to a placeholder `mailto:gaajendren@example.com` — swap in your real
  address before shipping.
