# CGTTA · Cinematic Build

Premium, animation-rich Next.js rebuild of [cgtta.in](https://www.cgtta.in/). High-impact motion, dark cinematic aesthetic, Three.js floating ball, GSAP/Framer Motion scroll choreography.

> **Trade-offs vs the Federation build (read this before choosing):**
> Heavier JS payload (~200KB+ with R3F + Lenis + Framer Motion). Slower LCP on slow Indian mobile networks. Cursor effect hidden on touch devices. Visual weight may feel disconnected from federation work — best for a flagship launch / pitch artifact, less ideal for a daily-driver content site that parents and officials use.

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 14 (App Router) | Modern, scalable, RSC-ready |
| Styling | Tailwind CSS + CSS variables | Rapid, consistent design tokens |
| Animations | Framer Motion (primary) | Component-level reveals, gestures |
| Scroll | Lenis | Buttery smooth-scroll |
| 3D | React Three Fiber + Drei | One floating ball — kept low-poly |
| Type | Bebas Neue (display), Inter Tight (body), JetBrains Mono (utility) | Distinctive without going generic |

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Requires Node 18.18+ and npm 9+.

## Folder structure

```
cgtta-cinematic/
├─ app/
│  ├─ layout.tsx              # root layout, fonts, smooth scroll, cursor
│  ├─ page.tsx                # home (composition only)
│  ├─ globals.css             # design tokens, grain, glass, marquee
│  ├─ about/page.tsx
│  ├─ office-bearers/page.tsx
│  ├─ events/page.tsx
│  ├─ results/page.tsx
│  ├─ rankings/page.tsx
│  ├─ gallery/page.tsx
│  └─ contact/page.tsx
├─ components/
│  ├─ Navigation.tsx          # sticky shrink nav, mobile drawer
│  ├─ Footer.tsx              # CTA + sitemap
│  ├─ SmoothScroll.tsx        # Lenis wrapper
│  ├─ MagneticCursor.tsx      # custom cursor (desktop only)
│  ├─ Hero.tsx                # parallax hero with kinetic type
│  ├─ FloatingBall3D.tsx      # R3F sphere, low-poly
│  ├─ Marquee.tsx             # infinite ticker
│  ├─ AnimatedCounter.tsx     # in-view spring number
│  ├─ AboutSection.tsx        # two-column reveal + recognition grid
│  ├─ EventsSection.tsx       # status-coded cards with hover glow
│  ├─ LeadershipSection.tsx   # 3D tilt cards
│  ├─ GallerySection.tsx      # masonry preview
│  └─ PageHeader.tsx          # reusable inner-page hero
├─ lib/
│  └─ data.ts                 # real CGTTA data (single source of truth)
└─ public/                    # static assets (drop logo + photos here)
```

## Animation reference

| Effect | Where | How |
|---|---|---|
| Hero word-stagger | `Hero.tsx` | Per-word `motion.span` with staggered `delay` |
| Parallax scroll | `Hero.tsx` | `useScroll` + `useTransform` on background y/scale |
| 3D card tilt | `LeadershipSection.tsx` | `transform: perspective() rotateX/Y` from mouse position |
| Section reveals | All sections | `whileInView` with `viewport={{ once: true, margin: '-50px' }}` |
| Counters | `AnimatedCounter.tsx` | `animate(motionValue)` triggered by `useInView` |
| Smooth scroll | `SmoothScroll.tsx` | Lenis RAF loop |
| Custom cursor | `MagneticCursor.tsx` | Spring-driven `motion.div`, mix-blend-difference, hidden on touch |
| Ticker | `Marquee.tsx` | CSS `@keyframes` translateX 0 → -50% over duplicated content |
| Floating ball | `FloatingBall3D.tsx` | R3F `Float` + frame-loop rotation |
| Page transitions | `app/layout.tsx` (root) | Next App Router default; extend with `motion.main` keyed on pathname |

## What this build deliberately leaves to follow-up work

This is a frontend scaffold, not a shipped product. To go live, wire in:

- **CMS for content.** Recommended: Sanity or Payload. Pull `EVENTS`, `OFFICE_BEARERS`, `NOTICES` from there. Right now they live in `lib/data.ts`.
- **Real photos.** Replace gradient placeholders in `LeadershipSection`, `GallerySection` with actual cgtta.in image set or new shoot.
- **Hero video.** Drop a 6–10s loop at `/public/hero.mp4` and replace the gradient mesh in `Hero.tsx` with `<video autoPlay muted loop playsInline />`.
- **Form backend.** `/contact` form is presentational. Connect Resend / Formspree / your own API.
- **Tournament data backend.** Results & Rankings currently link to legacy cgtta.in PHP pages — redirect to a proper data store.
- **Accessibility audit.** Magnetic cursor + smooth scroll need `prefers-reduced-motion` honoring, more comprehensive than current opt-out.
- **SEO/structured data.** Add `Organization` and `SportsEvent` JSON-LD.
- **Analytics + error monitoring.** Plausible/PostHog + Sentry.

## Performance notes

- 3D ball is `dynamic` import with `ssr: false` to keep first paint clean.
- Three.js DPR capped at 1.5 to control fillrate.
- Fonts use `display: swap`; consider self-hosting for further control.
- Lenis can hurt LCP on weak devices — gate behind `prefers-reduced-motion: no-preference` if needed.

## Design tokens

Colors live in `tailwind.config.ts`:
- `ink-950` / `ink-900` — backgrounds
- `bone` (#F5F1E8) — primary text
- `flame-500` (#FF4D14) — primary accent
- `amber` (#FFB800) — secondary accent
