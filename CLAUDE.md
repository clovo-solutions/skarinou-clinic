# Skarinou Clinic — project guide

A premium, editorial veterinary-clinic website (Awwwards-style, not a generic
medical template). Single long landing page, fully localized in **English,
Greek, Russian**. The clinic is Russian-run in Skárinou, Larnaca, Cyprus.

## Stack
- **Next.js 15** (App Router, React 19, TypeScript strict) — pinned to a patched
  `next@^15.5` (an earlier 15.1 had a CVE).
- **Tailwind CSS v3.4** (config in `tailwind.config.ts`, not v4 CSS-config).
- **Framer Motion v11**, **next-intl v3** (`en`/`el`/`ru`), **Manrope** via
  `next/font/google` (subsets: latin, latin-ext, greek, cyrillic), **lucide-react**,
  **react-hook-form**, class-variance-authority + tailwind-merge (`cn`).

## Commands
- `npm run dev` · `npm run build` · `npm run start` · `npm run lint`
- Always run **`npm run build` + `npm run lint`** after changes; both must pass.

## Structure
```
messages/{en,el,ru}.json     # ALL user-facing copy — no hard-coded UI strings
public/                      # images (see Assets)
src/
  app/[locale]/              # layout (html, Manrope var, JSON-LD), page.tsx, 404
  app/{sitemap,robots}.ts
  components/
    layout/    navbar, footer, logo, language-switcher
    motion/    reveal (Reveal/Stagger/StaggerItem), counter, magnetic, decor (Blob/Parallax)
    sections/  top-cover, hero, trusted-by, about, services, heartbeat,
               why-choose-us, team, gallery, testimonials, faq, booking
    ui/        button, section-heading, circular-badge
  i18n/        routing, navigation, request   (middleware.ts at src root)
  lib/         data.ts (SERVICES/FEATURES/TEAM/STATS/…), site.ts, utils.ts (cn)
```
Page order (`app/[locale]/page.tsx`): TopCover → Hero → TrustedBy → About →
Services → Heartbeat → WhyChooseUs → Team → Gallery → Testimonials → FAQ → Booking.

## Brand — use EXACTLY these
Primary blue `#0B63F6` · secondary `#1A73FF` · accent lime `#C7F34A` ·
background `#F5F5F3` · ink `#0A0A0A` · gray `#6B7280`. Mapped in Tailwind as
`brand.blue/blueSoft/lime`, `background`, `ink`, `muted`. Big rounded panels
(`rounded-5xl` = 40px), soft shadows, lots of whitespace, lime used sparingly.
Brand wordmark is **"Skarinou"** (no accent — deliberate). The place name in
prose bios keeps the accent ("Skárinou").

## Hero / opening (heavily iterated — read before touching)
- **TopCover** (`top-cover.tsx`): grayish `sticky top-0 z-0` band, `min-h-[30svh]`,
  holding the giant wordmark **"Skarinou Clinic"**. In "Clinic" the two i-tittles
  are lime: rendered as dotless "ı" + an absolutely-positioned lime dot at
  `top-[0.16em]` (calibrated against real Manrope). No floating decorative dots.
- **Hero** (`hero.tsx`) = the blue **pitch** panel ("The future of veterinary
  care is here.") that scrolls UP over the sticky band. It's **full-width blue**
  with a `rounded-t` so the band's gray shows in its top corners; page.tsx wraps
  it: `<TopCover/>` then `<div class="relative z-10"><Hero/>` inside a
  `bg-[#DCDEE1]` strip (fills the rounded-corner gap with gray) then the rest in
  `bg-background`.
- The **cat+dog photo** (`/cat-dog-hero.png`, already on a gray→blue gradient) is
  oversized on the right, `absolute inset ... -top-[5rem] bottom-0 w-[75%]
  xl:w-[67%]`, `object-cover object-bottom`, with a top-fade mask. Its `y` is
  **scroll-parallax** (`useTransform ... [60,-120]`) so the dog's head drifts;
  the section is NOT `overflow-hidden` (blobs live in a separate clipped layer) so
  the head can rise past the top. Text constrained to `lg:max-w-[40%]`; the
  **12,500+ stat** sits inline under the CTAs.

## Sections (current state)
- **About**: white card, "About us", two-tone headline via `t.rich` (`<hl>`=blue),
  three blue stat counters (24/7 · 15+ · 12,5K+), lime-sweater dog
  (`/dog-with-green-pullover.png`) flush to the card bottom with scroll parallax.
- **Services** ("What we do"): editorial 3-col block (NOT a card grid) — big
  centered headline, left = intro + **service chips** (all 9 services) + avatar
  stack + lime stars, middle = photo + "Read more", right = photo + floating
  "Join our community" pill. The 9 SERVICES still power the booking form dropdown.
- **Heartbeat** (`heartbeat.tsx`): SIGNATURE element — an ECG line that draws in
  and a lime pulse sweeps it (`ecg-sweep` keyframe), captioned "Watching over
  every heartbeat — 24/7". Grounded-in-subject, deliberately understated.
- **WhyChooseUs**: bento grid. **Team**: see below. **Gallery**: masonry +
  lightbox. **Testimonials**: slider. **FAQ**: accordion.
- **Booking** (`#contact`): full-width blue CTA + react-hook-form (front-end only,
  simulated submit). Top-left corner holds the **CircularBadge** (see below).

## Team (real people — `team.tsx`, `lib/data.ts` TEAM)
4 members, all women, role-appropriate icon + single focus tag (no years field),
`lg:grid-cols-4`, bio on hover. Keys/images/icons:
- `nikulina` /team-1.svg Stethoscope — **Dr Anna Nikulina**, Veterinary Doctor,
  ~20 yrs, Moscow Academy, runs her own Skárinou clinic since 2019.
- `daria` /team-2.svg HandHeart — **Daria**, Veterinary Assistant.
- `natalia` /team-3.svg Scissors — **Natalia**, Professional Groomer (best coffee
  in Cyprus).
- `anna` /team-4.svg Coffee — **Anna**, Care & Hospitality (home-made food).
Avatars are **illustrated SVG placeholders** (women; team-3 has scissors, team-4
an apron — no stethoscopes on the non-medical roles). Swap for real photos later.

## CircularBadge (`ui/circular-badge.tsx`) on Booking corner
Portrait at the BACK (`/clyde-cutout.png`, full colour), a **lime ring** over it
(`radial-gradient closest-side, transparent 60%, lime`) so the centre behind the
dog is transparent (not green), and uppercase text on an SVG `textPath`
(`textLength` for seamless even spacing) that rotates via `animate-spin-slow`
(20s linear infinite, `motion-reduce:animate-none`). Only the text spins; the
portrait is fixed. Positioned floating on the top-left corner of the booking panel.

## Assets in /public
- `cat-dog-hero.png` — cat+dog on gray→blue gradient (blends on blue; used in Hero).
- `dog-with-green-pullover.png` — lime-sweater dog (About).
- `golden-lambrador.png`, `vet-examines-cat.png` — used across sections/avatars-src.
- `clyde.png` (dog portrait) + `clyde-cutout.png` (bg cut out, colour) — badge.
- `team-1..4.svg` — illustrated team avatars. `favicon.svg`.
- Cutouts were made with a **jimp** flood-fill script (border-seeded; white-bg by
  min-channel, gray-bg by saturation) + defringe. Run node with
  `NODE_PATH="$(pwd)/node_modules"`. `next.config.ts` sets `dangerouslyAllowSVG`
  (locked-down CSP) so SVG avatars serve via next/image.

## Gotchas / conventions
- **Framer-motion**: never animate the same channel in both `style={{y:MV}}` and
  `initial/animate` — it froze the whole frameloop once. Split: parallax on an
  outer wrapper (`style.y`), entrance on an inner (`initial/animate` opacity/scale).
- All motion respects `prefers-reduced-motion` (Reveal renders static; global CSS
  kills animations).
- Copy lives only in `messages/*.json`; brand wordmark + badge text are the
  intentional exceptions (constant Latin, not localized).
- **Verifying visuals**: the Claude-in-Chrome extension has been **disconnected**
  for most of this project. Static composition is verified by writing a small
  HTML mock and rendering it with macOS **`qlmanage -t -s <px> -o /tmp file.html`**
  then Reading the PNG (Quick Look renders real Manrope if you @font-face the
  woff2 from `.next/static/media`). Scroll/animation behavior can only be judged
  live at http://localhost:3000.
- The automation browser tab throttles rAF, so entrance animations play in
  slow-motion in screenshots — not a bug.
- Kill stray servers before rebuilding (`pkill -f "next start"`) — a concurrent
  rebuild once corrupted the build dir. Host disk has been near-full at times
  (`npm cache clean --force` freed ~2GB).
- **iCloud gotcha (important):** the project is in `~/Desktop`, which is synced by
  iCloud Drive. iCloud raced with Next's build writes and evicted files mid-build,
  causing intermittent `ENOENT ... pages-manifest.json / page.js MODULE_NOT_FOUND`
  in both `build` and `dev`. Fixed by setting **`distDir: ".next.nosync"`** in
  `next.config.ts` (iCloud ignores `*.nosync`). So the build dir is
  **`.next.nosync/`**, not `.next/` — update font paths for qlmanage
  (`.next.nosync/static/media/*.woff2`) and any `.next` references accordingly.

## Still front-end only / TODO for production
Booking + newsletter forms simulate submit (wire to a backend). Clinic contact
details in `lib/site.ts` are placeholders (`+357…`, address, socials). Team
avatars are illustrations. Set `site.url` to the real domain before deploy.
Meta/SEO title still says "Skárinou Veterinary" (with accent) — not yet unified
with the "Skarinou" wordmark.
