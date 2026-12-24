import { defineConfig } from "cf/config";

/**
 * The Cloudflare Worker that serves the site: the built pages and images as static files, and /api/enquiry as code.
 * Build with `npx cf build`, deploy with `npx cf deploy --prebuilt` (docs/cloudflare.md).
 *
 * The enquiry form's keys are secrets: their values are set in the Cloudflare dashboard, never here.
 */
export default defineConfig({
  worker: {
    name: "milasglobal",
    compatibilityDate: "2026-12-01",
    // The site's addresses have no trailing slash: /categories, never /categories/.
    assets: { htmlHandling: "drop-trailing-slash" },
    observability: { enabled: true },
  },
});
