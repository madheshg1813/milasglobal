---
name: growth-ops
description: Page rules for the Milas Global website (design, copy, SEO, structured data, speed), adapted from the Growth Ops Kit page rulebook. Use before creating, changing or reviewing any page, section, component, metadata, sitemap or stylesheet in this repo, and for any "SEO", "design", "audit", "new page" or "landing page" request.
---

# Growth Ops rules for Milas Global

Adapted from the [Growth Ops Kit](https://github.com/spcaeo/growth-ops-kit) page rulebook v3.2.0 and its technical SEO
playbook (CC BY 4.0, "Growth Ops Kit"). The kit's own `growth` CLI runs only on macOS/Linux, so on this Windows checkout
the checks below are done by hand, in a browser and with `npm run build`. Rule numbers match the kit's rulebook.

## Read first

1. `docs/BRAND.md`: the only facts a page may state about the company, the one CTA, and what is never claimed.
2. The site is Astro 7 (static pages, one server route, React islands only for the enquiry forms). Check
   `node_modules/astro` docs or https://docs.astro.build before using an API you have not used here.

If a page and `docs/BRAND.md` disagree on a fact, BRAND wins. A new claim goes to the owner first (rules 1 to 3).

## Where things live

| Concern | File |
| --- | --- |
| Titles, descriptions, `updated` dates, breadcrumb labels | `src/lib/seo.ts` (`pages` registry) |
| Per-page metadata (canonical, Open Graph, X card) | `<BaseLayout page={pages.x}>` in each `src/pages/*.astro` |
| JSON-LD | `<JsonLd graph={...} />` (`JsonLd.astro`) only, never a bare `<script>`; Organization + WebSite once in `BaseLayout.astro` |
| Sitemap, robots, share image | `src/pages/sitemap.xml.ts`, `robots.txt.ts`, `og-image.png.ts` (built from the registry) |
| Visible "Page updated" line | Not shown, at the owner's request (22 December 2026). Only the privacy notice shows its date; `updated` still feeds the sitemap and JSON-LD |
| Design tokens, base, buttons | `src/styles/globals.css`; other styles in `src/styles/*.css` (import order in `BaseLayout.astro`) |
| Photography | `src/lib/images.ts`, rendered through `Photo.astro` |

## Checklist for every page you add or change

**Claims**
- [ ] No invented number, customer, price, award, certification, timeline or guarantee (1, 2, 31). Only `docs/BRAND.md`.
- [ ] No placeholder text, TODO, lorem or team-facing wording on the page (11).
- [ ] Copy is not changed during a design-only change unless the owner approved it (121).

**Answer first**
- [ ] The first screen answers the reader's question; the first paragraph after the H1 is a self-contained 40 to 60
      word passage naming Milas Global, what it does and for whom (18, 36b). No "This"/"It" openers.

**SEO** (rules 80 to 92, technical SEO playbook)
- [ ] Add the page to `pages` in `src/lib/seo.ts`: title 30 to 60 characters including " | Milas Global"; description
      120 to 155 characters, one sentence, unique; true `updated` date. Move `updated` whenever the page's facts change.
- [ ] `<BaseLayout page={pages.x}>` so canonical, og:url and social text are the page's own.
- [ ] Exactly one H1; headings never skip a level; keep existing heading `id`s (84, 85).
- [ ] Every page but home shows `<Breadcrumbs trail={...} />` and passes the same trail to `breadcrumbNode()` (50).
- [ ] JSON-LD says only what the page shows: a `webPageNode(page)`, plus the page's main type; no offers, ratings or
      reviews unless shown (95, SCH-04c). Never put JSON-LD as a page's first node (98).
- [ ] Link text names its target; no "click here"/"read more"; no `utm_` on internal links; no `href="#"` (33, 34, 90, 92).
- [ ] External links with `target="_blank"` carry `rel="noopener noreferrer"` (91).
- [ ] New indexable pages are linked from at least two other pages' content (88).
- [ ] Menus, cards and the footer link to real pages, never to a `#` section standing in for one. A page that is not
      built is not linked (owner, 23 December 2026). No link on the site has a `#` or a `?` in it (owner, 28 December 2026):
      enquiry buttons are `<a href="/contact" data-ask>`, which `site.ts` opens as a popup; buttons that move down the
      page are `<button type="button" data-to="section-id">`.
- [ ] Section layouts differ from page to page: see `docs/section-variants.md`, and add new pages to it.
- [ ] URLs are frozen: renaming a route needs a 301 in `redirects` in `astro.config.mjs` (73, 75).

**Design**
- [ ] Tokens only (`--forest`, `--mint`, `--emerald`, `--charcoal`, `--yes` ...); no new raw colour where a token exists
      (41). Logo untouched (42). Dark bands (`.on-dark`, header, hero, footer) are `--forest` / `--forest-ink` with
      `--pearl` text and `--mint` accents; light sections are `--pearl` / `--ivory` with `--charcoal` text and
      `--emerald` accents. The key words of a heading (`<em>` in `.h2`) are `--charcoal` (the logo's E) on light
      sections and `--mint` on dark green.
- [ ] One primary button style: the `.btn` in the logo's gold (the I), coloured only by the `--cta*` tokens in
      `globals.css`; every enquiry button and form submit uses it. Secondary actions use `.btn-outline` (32, 32b).
      Every CTA is `<a href="/contact" data-ask>`, which `site.ts` opens as a popup on the same page, on phones and computers
      (owner, 26 December 2026); no enquiry section above the footer (32).
- [ ] **No gold anywhere except the primary button**: no gold text, labels, icons, lines, borders, focus rings,
      backgrounds, share image or email colours. The `--cta*` tokens are used by `.btn` only; accents are `--mint`
      (on dark) or `--emerald` (on light). The logo image itself is the one exception.
- [ ] Only the primary button glows (`--cta-glow`, stronger on hover and focus). It pulses twice only at a moment of
      intent via `data-pulse` (`"load"` on the hero, on first show in the sticky bar); never an endless pulse (32c).
- [ ] No two neighbouring sections look alike or share a background (30, 36f).
- [ ] Lists use the `CheckCircle` icon, never a bare tick (36e). One icon family (Lucide, through `Icons.tsx`), no emoji (57).
- [ ] Emails and phone numbers get `<CopyButton>` (131), never on form fields.
- [ ] Motion is CSS + `data-reveal`, honours `prefers-reduced-motion`, causes no layout shift; no animation library (58, 141).
- [ ] Every image shows what the text beside it is about (owner, 23 December 2026): no scenery used as decoration. If no
      photo fits, get one that does instead of using a near match.
- [ ] Images through `Photo.astro` (Astro `<Image>`), real `alt` (or `alt=""` when decorative), first-screen image with `priority`, files
      under 200 KiB served (62, 63, 66).
- [ ] Contrast AA in rest, hover and focus states (36j, 59). Links inside running text are underlined (60).
- [ ] Files stay under 1,000 lines (124).

**Verify before calling it done**
- [ ] `npm run typecheck` and `npm run build` pass (100).
- [ ] Production build (`npm run build && npm start`, http://localhost:4321) viewed at 360, 390, 820, 1280 and 1920 px: no sideways scroll,
      nothing hidden under the sticky header or the sticky enquiry bar (68, 106).
- [ ] View source of the built page: title, description, canonical, og tags and JSON-LD are in `<head>`/HTML (JSR-01).
- [ ] Click every button, link and form control you touched (160).
- [ ] Nothing is pushed or deployed without the owner's explicit yes (114).

## Rules not applied here, and why (rule 161)

| Rule | Reason |
| --- | --- |
| 0a, 36h, 36i, 109 (preflight, fold plans, page archive, model review) | Tied to the kit's `growth` CLI, which does not run on Windows. |
| 35b exit offer, 132 booking dialog, 36a interaction hints | Waits for the owner: the site's one conversion is the enquiry form (in its own popup), not a booked call. |
| 36c "+" link previews | The site is one long page with one legal page; there is nothing to preview yet. Revisit when product pages exist. |
| 36l named author, 149 author page | Waits for the owner (see `docs/BRAND.md` open questions). |
| 53, 54, 137 to 145 (posts, hubs) | The site has no blog or hub pages yet. |
| 96, 139, 151 FAQ | Service pages have ten questions each (`src/lib/faqs.ts`), answered only from BRAND facts and the sources in `docs/service-research.md`. MOQ, payment terms and certifications still wait for the owner; never answer them from guesses. |
| 133 CTA analytics events, 103 tags | No analytics is installed; adding tags needs the owner's yes. |
| 148 `llms.txt` and Markdown copies | Waits for the owner. |
| 162 international | One language (English) only. |
