# Skárinou Veterinary — Premium Clinic Website

An Awwwards-calibre, editorial veterinary clinic website. Built to feel like Apple, Linear and Stripe redesigned a vet clinic — massive typography, floating cards, soft shadows, a lime accent used sparingly, and smooth Framer Motion throughout.

Fully responsive, accessible, SEO-ready and localized in **English, Greek and Russian**.

---

## ✨ Highlights

- **Next.js 15** (App Router, React 19, TypeScript strict)
- **Tailwind CSS** design system with the exact brand palette
- **Framer Motion** — fade/blur reveals, staggers, image parallax, floating cards, magnetic buttons, animated counters, marquee, slider, accordion, lightbox
- **next-intl** localization (`en` / `el` / `ru`) with a persistent, cookie-backed language switcher
- **Manrope** via `next/font` (self-hosted, zero layout shift)
- **Lucide** icons, **React Hook Form** booking form, **shadcn-style** UI primitives
- SEO: metadata, OpenGraph, Twitter cards, `sitemap.xml`, `robots.txt`, JSON-LD (`VeterinaryCare`)
- Accessibility: semantic HTML, ARIA, keyboard-navigable menu / lightbox / accordion, skip link, `prefers-reduced-motion`

## 🎨 Brand palette

| Token | Hex |
| --- | --- |
| Primary Blue | `#0B63F6` |
| Secondary Blue | `#1A73FF` |
| Accent Lime | `#C7F34A` |
| Background | `#F5F5F3` |
| White | `#FFFFFF` |
| Black | `#0A0A0A` |
| Gray | `#6B7280` |

## 🗂 Structure

```
messages/                 # en.json · el.json · ru.json (all copy lives here)
public/                   # studio pet photography + favicon
src/
  app/
    [locale]/             # locale layout, home page, 404
    sitemap.ts robots.ts  # SEO routes
  components/
    layout/               # Navbar · Footer · Logo · LanguageSwitcher
    motion/               # Reveal · Stagger · Counter · Magnetic · Parallax · Blob
    sections/             # Hero · TrustedBy · About · Services · WhyChooseUs
                          # Team · Gallery · Testimonials · FAQ · Booking
    ui/                   # Button · SectionHeading
  i18n/                   # routing · navigation · request config
  lib/                    # data (services/team/…), site config, utils
  middleware.ts           # next-intl locale routing
```

## 🚀 Getting started

Requires **Node.js 18.18+**.

```bash
npm install
npm run dev          # http://localhost:3000
```

Other scripts:

```bash
npm run build        # production build
npm run start        # serve the production build
npm run lint         # eslint (next/core-web-vitals)
```

## 🌍 Localization

- Copy is keyed in `messages/{en,el,ru}.json` — no hard-coded UI strings.
- The switcher (top-right) changes locale via `next-intl` and persists the choice in a one-year `NEXT_LOCALE` cookie.
- Routes are prefixed as needed: `/` (English), `/el`, `/ru`.
- Add a language by dropping a new file in `messages/` and adding the code to `src/i18n/routing.ts`.

## 🖼 Replacing content

- **Text** → edit the JSON files in `messages/`.
- **Images** → drop files in `public/` and update the paths in `src/lib/data.ts`.
- **Clinic details** (phone, address, hours, socials) → `src/lib/site.ts`.
- **Colors / radii / shadows** → `tailwind.config.ts`.

> The booking and newsletter forms are front-end demos (they simulate a submit). Wire them to your CRM, an email service, or a Next.js route handler / server action to go live.

## ▲ Deploy to Vercel

1. Push this repo to GitHub / GitLab / Bitbucket.
2. In [Vercel](https://vercel.com/new), **Import** the repository.
3. Framework preset auto-detects **Next.js** — no configuration needed.
   - Build command: `next build`
   - Output: handled automatically
4. Click **Deploy**.

Or from the CLI:

```bash
npm i -g vercel
vercel            # preview
vercel --prod     # production
```

Set your live domain in `src/lib/site.ts` (`site.url`) so canonical URLs, OpenGraph images and the sitemap resolve correctly.

## ⚡ Performance & Lighthouse

- `next/image` with AVIF/WebP, correct `sizes`, and `priority` only on the hero.
- Self-hosted font with `display: swap` → no layout shift.
- `optimizePackageImports` for `lucide-react` and `framer-motion`.
- Motion respects `prefers-reduced-motion`.

Targets 95+ across the board. Run it yourself:

```bash
npm run build && npm run start
# then Lighthouse in Chrome DevTools against http://localhost:3000
```

## 📄 License

Provided for the Skárinou Veterinary project. Replace placeholder photography and copy before production use.
