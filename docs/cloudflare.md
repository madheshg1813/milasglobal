# Hosting on Cloudflare

Decided by the agency on 24 December 2026: the site moves from Vercel to Cloudflare Workers, in the client's own
Cloudflare account. `vercel.json` turns off new Vercel builds; the last Vercel release stays online until the move is
finished.

| Setting (Workers & Pages, Settings, Build) | Value |
| --- | --- |
| Repository, production branch | `madheshg1813/milasglobal`, `main` |
| Worker name | `milasglobal` (must match `cloudflare.config.ts`) |
| Build command | `npm run build:cloudflare` |
| Deploy command | `npx cf deploy --prebuilt` |
| Build cache | On: it keeps the resized photos, so later builds take a minute or two instead of the long first one |

- **Enquiry form:** set the keys from `.env.example` in Settings, Variables and Secrets, as type *Secret*. Until at least
  one delivery channel is set, the form tells visitors that it could not send. Deploys keep these secrets.
- **Leads sheet:** `scripts/leads-sheet.gs` lives in the Google Sheet "Milas Global - Website Leads". It adds each enquiry
  as a row and emails it to info@milasglobal.com. Its web address goes in `ENQUIRY_WEBHOOK_URL`, its secret in
  `ENQUIRY_WEBHOOK_SECRET`. No Resend key is needed.
- **Address:** a Cloudflare build uses `https://www.milasglobal.com` for canonicals, the sitemap and the share image. A build
  variable `PUBLIC_SITE_URL` overrides it.
- **Headers:** `public/_headers` (Cloudflare), `vercel.json` (Vercel) and `server.mjs` (Node) hold the same security
  headers. Change all three together.
- **Test locally:** `npm run build:cloudflare`, then `DEPLOY_TARGET=cloudflare npx astro preview`, runs the site on
  Cloudflare's own runtime.
