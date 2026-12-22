// @ts-check
import node from "@astrojs/node";
import vercel from "@astrojs/vercel";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";

const env = loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), "");

// Vercel sets VERCEL=1 during its builds: there the site uses Vercel's adapter (pages served as static files,
// /api/enquiry as a function). Everywhere else it stays a Node server (`npm start`, server.mjs).
const onVercel = Boolean(process.env.VERCEL);

// Until PUBLIC_SITE_URL is set, a Vercel build uses the project's production address, never localhost.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "";

export default defineConfig({
  // Canonical address of the live site: canonicals, sitemap, robots, schema and the share card all use it.
  site: (env.PUBLIC_SITE_URL || vercelUrl || "http://localhost:4321").replace(/\/+$/, ""),
  // Pages are prerendered to static HTML; only /api/enquiry runs on the server.
  output: "static",
  adapter: onVercel ? vercel() : node({ mode: "standalone", bodySizeLimit: 64 * 1024 }),
  integrations: [react()],
  // One address style: /privacy, never /privacy/ (rulebook 80, URL-05).
  trailingSlash: "never",
  // Files keep the shape of src/pages: about.html, and categories/index.html next to its child pages. (With "file",
  // a page that also has child pages is written as categories.html beside a categories/ folder, and the Node server
  // then answers /categories with a 404.) So a page with children must be <name>/index.astro.
  build: { format: "preserve" },
  // More encoding effort than the default (4): slower builds, smaller photos at the same quality.
  image: {
    service: { entrypoint: "astro/assets/services/sharp", config: { avif: { effort: 6 } } },
  },
  devToolbar: { enabled: false },
});
