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
  build: { format: "file" },
  image: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  devToolbar: { enabled: false },
});
