# Hick Lane Dental Surgery

Marketing site for Hick Lane Dental Surgery, 17 Hick Lane, Batley WF17 5TD.

Vite · React 18 · TypeScript · Tailwind 3 · framer-motion · Netlify (same stack as our other marketing sites).

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check, build, prerender every page to static HTML
npm run preview  # serve the production build
npm run images   # re-generate responsive photos, icons and the share card
```

## How the SEO works

`npm run build` renders every route with React (`src/entry-server.tsx`) and writes real HTML to `dist/`
(`scripts/prerender.mjs`). The first response for each URL already contains the full page content, title,
description, canonical URL, Open Graph tags and JSON-LD. React then hydrates it. The sitemap and
`robots.txt` are generated at the same time.

| Page | URL |
| --- | --- |
| Home | `/` |
| Treatments (8) | `/treatments/<slug>/` |
| Privacy notice | `/privacy/` |
| 404 | `/404.html` (noindex) |

Schema: `Dentist`/`LocalBusiness` (address, geo, hours, areas, CQC/NHS `sameAs`), `WebSite`, `FAQPage`,
`Service`, `BreadcrumbList`, `ItemList`.

## Where to edit things

| What | File |
| --- | --- |
| Phone, address, hours, domain, links | `src/siteConfig.ts` |
| Treatment pages (copy, FAQs, steps) | `src/data/treatments.ts` |
| Home FAQs | `src/data/faq.ts` |
| Page titles and descriptions | `src/seo/meta.ts` |
| Photos | optimised copies live in `public/img`. To change them, put the originals in `images/` (not committed), update `scripts/optimize-images.mjs`, run `npm run images` |

## Before launch

- [ ] **Domain.** `SITE_ORIGIN` defaults to a placeholder (`https://www.hicklanedental.co.uk`). Set
      `VITE_SITE_ORIGIN` in Netlify, or edit `src/siteConfig.ts`, so canonicals, sitemap and schema are right.
- [ ] **Practice to confirm** the opening hours, the list of treatments offered and the wording about new
      patients/NHS. These came from public listings and are written to be cautious.
- [ ] **Netlify Forms.** After the first deploy, open Site configuration, Forms, and add an email notification
      for the `appointment-request` form.
- [ ] **Privacy notice.** The text in `src/pages/PrivacyPage.tsx` is a sensible draft. Have the practice's
      data-protection lead review it.
- [ ] **Photography.** The three Unsplash images are stand-ins. Swap in real photos of the practice and team
      when available.
- [ ] Submit `/sitemap.xml` in Google Search Console and claim/verify the Google Business Profile.
- [ ] Optional: add a logo file if the practice has one. The current mark is a placeholder tooth icon.
