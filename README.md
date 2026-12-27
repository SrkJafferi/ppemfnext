# PPEMF — Next.js frontend

A fast, static clone of [ppemf.org](https://ppemf.org) (Pakistan Print and Electronics Media Foundation) rebuilt as a **Next.js 16 App Router** frontend. Every page keeps the original WordPress theme markup, styles, fonts, colours, images and interactions — the only difference is that everything is pre-rendered and served from static assets instead of a slow WordPress backend.

## Pages

| Route | Description |
| --- | --- |
| `/` | Home |
| `/about/` | About PPEMF |
| `/officebearer/` | Office Bearers |
| `/members/` | Executive Committee |
| `/pastevents/` | Previous Events (gallery with lightbox) |
| `/upcomingevents/` | Upcoming Events |
| `/gallery/` | Events Gallery (gallery with lightbox) |
| `/contact/` | Contact page |
| `/service/annual-gala-dinner/` | Service page (linked from home) |
| `/service/press-briefings/` | Service page (linked from home) |

Search works like WordPress: the header search box submits to `/?s=query`, and results are rendered client-side from a static index (`/search-index.json`).

## What was optimised

- **Static rendering** — all pages are pre-rendered at build time (`generateStaticParams`), no PHP/DB on request.
- **Self-hosted assets** — CSS, JS, fonts and images are served locally (no requests to the old WordPress host).
- **CSS** — one pruned, single-file stylesheet (`/assets/css/site.<hash>.css`), unused plugin/theme CSS removed (~45% smaller, ~90 KB brotli).
- **JavaScript** — trimmed bundles built only from the scripts the pages need:
  - Elementor pages: jQuery + jQuery UI core + theme libs + Elementor/Pro frontend + Swiper 8 + WhatsApp widget (~200 KB gzip).
  - Service pages: theme-only bundle (~108 KB gzip, no Elementor).
  - The old 11.5 MB WP Event Solution bundle is gone; event schedule tabs are handled by a tiny script.
- **Images** — all uploads converted to WebP (q80, max 1600px): 21.3 MB → 9.9 MB; below-the-fold images lazy-load; the hero background is preloaded.
- **Fonts** — icon fonts converted to WOFF2 (FontAwesome/icomoon), Google fonts self-hosted with `font-display: swap` and preloaded.
- **Caching** — content-hashed CSS/JS and mirrored media are served with `Cache-Control: immutable`.
- **Forms** — Contact Form 7 forms are frontend-only; submitting opens a pre-filled email draft to `Info@ppemf.org` (no backend).

## Project structure

```
src/
  app/                  Next.js App Router pages, sitemap, robots, 404
    [slug]/             /about/, /contact/, /gallery/, ... (static pages)
    service/[slug]/     service pages (use the alternate header variant)
  components/
    SiteChrome.tsx      shared header/footer/search popup/scripts shell
  data/
    pages.json          cleaned page markup + metadata (mirrored from live site)
    site.json           shared chrome (header, footer, popups, 404 content)
    configs.json        inline theme/Elementor/WhatsApp config
    assets.json         hashed CSS/JS file names
  lib/
    site.ts             page lookup + metadata helpers
    chrome.ts           active-menu state + page-wrapper assembly
public/
  assets/css|js|fonts   optimised, self-hosted CSS / JS / fonts
  wp-content/           mirrored WordPress images, Elementor chunks, fonts
  search-index.json     static search index
```

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (static pages)
npm run start      # serve production build
npm run lint
```

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import it in Vercel (framework preset: **Next.js**, build command `npm run build`).
3. Optionally set `NEXT_PUBLIC_SITE_URL` (defaults to `https://ppemf.org`) so canonical URLs and `sitemap.xml` match the production domain.

## Notes

- Content, images and trademarks belong to PPEMF.
- The contact form has no backend (frontend-only clone); it opens a mail draft addressed to `Info@ppemf.org`.
- A few image URLs were already broken (404) on the original WordPress site and are kept as-is for parity.
