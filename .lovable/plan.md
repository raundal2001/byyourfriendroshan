
# A Farewell Gift for Ovee — Build Plan

A single-route, cinematic, scroll-driven storytelling site that feels like unwrapping a luxury digital keepsake. Dark, elegant, calm, slow motion. Built on the existing TanStack Start stack. All copy and letters live in JSON so you can edit them anytime without touching code.

Personalization: passenger is **Ovee Dolkar (Ovee)**, India → Melbourne, Monash University.

---

## Experience flow

```text
Departure board (3s)  →  stars + plane transition  →  Hero (night sky)
  → Our Memories (timeline)
  → Photo Gallery (polaroids + lightbox)
  → Things I'll Miss (3D flip cards)
  → Your New Chapter (night → sunrise, Melbourne)
  → Monash Journey (animated progress timeline)
  → Open When… (envelope letters)
  → Reasons You'll Do Amazing (animated cards)
  → Carry These With You (interactive suitcase)
  → World Map (India ↔ Melbourne flight path)
  → Message From Your Future Self (letter)
  → Final scene (typewriter + confetti + "Safe Travels ❤️")

Persistent: floating music player (bottom-right), floating stars/particles layer.
```

Loading gate plays every visit (per your choice).

---

## Sections (what each one delivers)

1. **Loader — Departure Board.** Airport split-flap aesthetic. Passenger: Ovee Dolkar. Route: India → Melbourne. Destination: Monash University. Status: Boarding. Gate: Dreams. Departure: Now. Holds 3s, then flap-cycles into a starfield with a small plane easing across before revealing the hero.
2. **Hero.** Deep night sky, drifting clouds (slow parallax), twinkling stars, a soft moon glow, plane arcing India→Melbourne. Playfair heading "Some journeys begin with a goodbye." + subheading + "Begin Journey" button (smooth-scrolls to Memories).
3. **Our Memories.** Vertical timeline, alternating left/right cards with image placeholder, date, title, description. Scroll-triggered fade + slide + slight blur-in.
4. **Photo Gallery.** Polaroid grid, subtle rotations, hover lift/scale/shadow. Click opens a fullscreen lightbox (keyboard arrows + Esc, focus trap).
5. **Things I'll Miss.** Grid of 6 3D flip cards (rotateY, perspective). Front: title + tiny icon. Back: short line of prose.
6. **Your New Chapter.** Background gradient transitions from night → sunrise as the section enters view. Illustrated placeholder tiles for Melbourne skyline, tram, coffee, parks, student life. Elegant pull-quote.
7. **Monash Journey.** Vertical progress timeline (Today → Flight → First Day → First Friend → First Assignment → First Exam → Internship → Graduation → Dream Career) with an animated glowing line that fills as you scroll.
8. **Open When… Letters.** 7 wax-sealed envelopes in a soft grid. Click opens a modal letter that animates open (seal breaks, flap lifts, paper unfolds). Full drafted letters in JSON.
9. **Reasons You'll Do Amazing.** Staggered card reveals with soft glow accents.
10. **Carry These With You.** Interactive suitcase illustration. Click to open lid; six clickable items inside (Memories, Letters, Favorite Songs, Quotes, Inside Jokes, Bucket List) each opening a small elegant panel.
11. **World Map.** Dark stylized SVG world map. Glowing arc from Delhi/Mumbai region to Melbourne, plane travels the arc on scroll. Pull-quote below.
12. **Message From Your Future Self.** Long-form letter styled as premium stationery, imagined from Ovee-at-graduation to Ovee-today. Drafted in JSON.
13. **Final Scene.** Starfield, typewriter reveal of the closing passage, soft confetti burst, fade to "Safe Travels ❤️".

Floating music button (bottom-right, glass pill) loads `/public/music/theme.mp3`. Autoplay off, respects mute, remembers state in `sessionStorage`.

---

## Content model (JSON in `src/data/`)

- `site.ts` — friend name, route, tagline strings.
- `memories.json` — timeline entries.
- `gallery.json` — photo entries (src, caption, rotation).
- `missList.json` — flip card items.
- `newChapter.json` — Melbourne tiles + copy.
- `monashJourney.json` — milestone steps.
- `openWhen.json` — 7 letters (title, prompt, body — fully drafted).
- `reasons.json` — reason cards.
- `suitcase.json` — 6 categories, each with items.
- `futureLetter.json` — long letter body.
- `finalScene.json` — typewriter passage.

Media placeholders reference `/public/images/…`, `/public/videos/…`, `/public/music/theme.mp3` (files added by you later; components render tasteful placeholder tiles until then).

---

## Design system

- Tokens added to `src/styles.css` under `@theme`: `--color-bg #07111F`, `--color-surface` (glass), `--color-accent #7CB9FF`, `--color-highlight #FFD166`, `--color-fg #FFFFFF`, `--color-muted #B7C0D1`. Custom shadows/gradients for glow, moonlight, sunrise, glass.
- Fonts loaded via `<link>` in `__root.tsx` head (Playfair Display for headings, Poppins for body). Registered as `--font-display` / `--font-sans`.
- Global head metadata updated (title "A Farewell Gift for Ovee", description, OG/Twitter tags — no og:image yet).
- Reusable primitives: `GlassCard`, `SectionHeading`, `Reveal` (wraps Framer Motion `whileInView`), `Starfield`, `Clouds`, `Plane`, `Divider`.

---

## Motion & accessibility

- Framer Motion `whileInView` with `viewport={{ once: true, margin: "-10%" }}`; long ease curves, 700–1400ms durations, staggered children.
- Parallax via `useScroll` + `useTransform` for clouds, moon, hero plane, world-map arc, section 5 gradient, section 7 progress line.
- **`prefers-reduced-motion`**: a top-level hook disables parallax, particle drift, typewriter delay, confetti, and flap animation — content still fades in gently.
- Keyboard: all interactives are real `<button>`s, lightbox and letter modals trap focus and close on Esc, envelopes/suitcase items have visible focus rings in accent color.
- Alt text on every image/placeholder, semantic landmarks (`<header>`, `<main>`, `<section aria-labelledby>`), high-contrast text on dark surfaces.

---

## Technical details

- Route: `src/routes/index.tsx` renders the full experience. `__root.tsx` gets font `<link>` tags and updated head meta.
- Packages to add: `framer-motion`, `canvas-confetti` (tiny), `clsx` (if not present). shadcn/ui primitives (`Dialog`, `Button`) via existing components folder; add if missing.
- Structure:
  ```text
  src/
    components/
      ui/            (shadcn primitives as needed)
      atmosphere/    Starfield, Clouds, Plane, Moon, ParticleField
      shared/        GlassCard, SectionHeading, Reveal, Divider, MusicPlayer, Loader
      sections/      01_Hero.tsx … 12_FinalScene.tsx
    hooks/           useReducedMotion, useHydrated, useLockScroll, useAudio, useInViewOnce
    data/            *.json / site.ts
    routes/          __root.tsx, index.tsx
  public/
    images/  videos/  music/   (placeholders + README noting expected filenames)
  ```
- Music player is a floating client-only component gated on `useHydrated()` to avoid SSR/localStorage hydration mismatches.
- No backend, no auth, no DB, no server functions. Purely SSR-safe presentation code.
- Lazy-load heavy section components with `React.lazy` + `Suspense` (except hero + loader) so first paint stays fast.

---

## Out of scope (intentionally)

- Real photos/audio/video — placeholders only; you drop files into `/public/*` later.
- CMS, backend, auth, analytics.
- Multi-page routing — single-route cinematic scroll.
- og:image — omitted until a real hero image exists (per project rules).

---

## Deliverable

On approval I'll build all 13 scenes, the design tokens, JSON content (with fully drafted Open When letters and future-self letter tailored to Ovee), the floating music player, reduced-motion + keyboard support, and a README in `/public/` telling you exactly which filenames to drop where.
