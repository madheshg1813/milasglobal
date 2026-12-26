# Milas Global Import & Export LLP: website

Marketing and lead-generation site for Milas Global, an Indian export and global sourcing company.
Built with [Astro](https://astro.build) and TypeScript, styled with plain CSS. Pages are static HTML;
the only JavaScript islands are the two enquiry forms (React). There is no UI or animation library.

## Run locally

```bash
npm install
cp .env.example .env         # then fill in the values (see below)
npm run dev                  # http://localhost:4321
```

Other scripts: `npm run typecheck` (`astro check`), `npm run build` (type-check + build into `dist/`),
`npm start` (serves the build with security headers, `PORT` default 4321). Node 22.12 or newer.

## Configuration (environment variables)

All settings live in `.env` locally, or in your host's environment settings in production.
See `.env.example` for the full list.

| Variable | Purpose |
| --- | --- |
| `PUBLIC_SITE_URL` | Live URL, e.g. `https://www.yourdomain.com`. Used for canonical URLs, sitemap, robots and schema. **Required at build time in production.** |
| `PUBLIC_CONTACT_EMAIL` / `_PHONE` / `_WHATSAPP` / `_ADDRESS` | Contact details shown in the enquiry section, footer and schema. Leave empty to hide. Read at build time: rebuild after changing them. |
| `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` | Email delivery of enquiries via [Resend](https://resend.com). Read at run time. |
| `ENQUIRY_WEBHOOK_URL`, `ENQUIRY_WEBHOOK_SECRET` | Optional JSON webhook (CRM, Google Apps Script, Zapier, Make, n8n…). Read at run time. |

### Enquiry delivery

The enquiry form (a popup on every page, `EnquiryDialog.astro`, and on the Contact page) posts to `POST /api/enquiry`. The route:

- validates every field with the same rules the browser uses (`src/lib/enquiry.ts`);
- drops bot submissions caught by a hidden honeypot field;
- rejects cross-site posts and rate-limits each IP to 5 delivered enquiries per 10 minutes;
- delivers through **every configured channel** (email and/or webhook);
- returns success **only if at least one channel accepted the enquiry**. If nothing is
  configured it returns 503, and the visitor sees an error, never a fake "thank you".

Each enquiry gets a reference like `MG-261207-HD4DM6`, shown to the buyer and included in the
email subject and webhook payload. The email's Reply-To is the buyer's address.

## Project structure

```
server.mjs              production server: security headers, then Astro's Node handler
src/
  layouts/BaseLayout.astro  fonts, CSS, <head> metadata, Organization/WebSite JSON-LD, header/footer
  pages/
    index.astro         homepage + WebPage/Service JSON-LD
    privacy.astro       privacy notice
    404.astro
    api/enquiry.ts      enquiry backend (the only server-rendered route)
    sitemap.xml.ts, robots.txt.ts, og-image.png.ts (share image, drawn at build time)
  components/
    sections/           homepage sections, in page order: Hero, WhyChoose, Process, Capabilities,
                        About, Markets, Partnership (.astro)
    SectionCta, CategoryCard, RequestBand (.astro): shared blocks, styled in styles/blocks.css
    EnquiryForm.tsx     shared form, a React island (quick + full variants)
    Header, Footer, Logo, Photo, JsonLd, Breadcrumbs, CopyButton, StickyEnquiryBar (.astro)
    Icons.tsx           the one icon set (Lucide)
  scripts/site.ts       scroll reveal, "Enquire" links that prefill the form, copy buttons
  styles/               globals.css (tokens, base, buttons) + the rest, imported in order by BaseLayout (each < 1,000 lines)
  lib/
    seo.ts              page registry: titles, descriptions, updated dates, schema helpers
    site.ts             company name, tagline, nav, contact (from env)
    images.ts           all photography in one place
    enquiry.ts          shared validation
    countries.ts        country list
```

## Page rules (SEO, design, copy)

Every page change follows `.claude/skills/growth-ops/SKILL.md`, adapted from the
[Growth Ops Kit](https://github.com/spcaeo/growth-ops-kit) page rulebook (CC BY 4.0). The facts a page may state
about the company are in `docs/BRAND.md`. To add a page: add it to `pages` in `src/lib/seo.ts`, export
`<BaseLayout page={pages.x}>`, show `<Breadcrumbs>` and emit its `<JsonLd>`.

## Photography

`src/lib/images.ts` lists every image. Most are Unsplash photos (free for commercial use under the Unsplash License)
kept in `src/assets/photos/`; `Photo.astro` resizes them and converts them to AVIF at build time (`npm run dev` uses
WebP, which is much quicker to make). To use Milas Global's own photo, replace the file in `src/assets/photos/` and
update its alt text in `src/lib/images.ts`.

## Deploying

The live site is moving to Cloudflare: see `docs/cloudflare.md`.

Any Node.js host (22.12+) works: set the environment variables above, run `npm ci && npm run build`,
then `npm start`. The pages are prerendered HTML; only `/api/enquiry` runs on the server. `astro.config.mjs`
picks the adapter for the host: Cloudflare, Vercel or Node.
