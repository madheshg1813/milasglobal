// @ts-check
import cloudflare from "@astrojs/cloudflare";
import node from "@astrojs/node";
import vercel from "@astrojs/vercel";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";

const env = loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), "");

// Vercel sets VERCEL=1 during its builds: there the site uses Vercel's adapter (pages served as static files,
// /api/enquiry as a function). Cloudflare sets WORKERS_CI=1 in its own builds; set DEPLOY_TARGET=cloudflare to build
// for it anywhere else. Everywhere else it stays a Node server (`npm start`, server.mjs).
const onVercel = Boolean(process.env.VERCEL);
const onCloudflare = Boolean(process.env.WORKERS_CI) || process.env.DEPLOY_TARGET === "cloudflare";

// Until PUBLIC_SITE_URL is set, a Vercel build uses the project's production address and a Cloudflare build the
// site's own domain, never localhost.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "";
const cloudflareUrl = onCloudflare ? "https://www.milasglobal.com" : "";

// Photos are resized during the build, and pages are prerendered in Node (the share image reads font files).
const adapter = () => {
  if (onCloudflare) return cloudflare({ imageService: "compile", prerenderEnvironment: "node" });
  return onVercel ? vercel() : node({ mode: "standalone", bodySizeLimit: 64 * 1024 });
};

export default defineConfig({
  // Canonical address of the live site: canonicals, sitemap, robots, schema and the share card all use it.
  site: (env.PUBLIC_SITE_URL || vercelUrl || cloudflareUrl || "http://localhost:4321").replace(/\/+$/, ""),
  // Pages are prerendered to static HTML; only /api/enquiry runs on the server.
  output: "static",
  adapter: adapter(),
  // The site keeps no visitor sessions, so Cloudflare needs no storage for them.
  session: false,
  integrations: [react()],
  // One address style: /privacy, never /privacy/ (rulebook 80, URL-05).
  trailingSlash: "never",
  // Files keep the shape of src/pages: about.html, and categories/index.html next to its child pages. (With "file",
  // a page that also has child pages is written as categories.html beside a categories/ folder, and the Node server
  // then answers /categories with a 404.) So a page with children must be <name>/index.astro.
  build: { format: "preserve" },
  // More encoding effort than the default (4): slower builds, smaller photos at the same quality.
  // Cloudflare stops a build after 20 minutes, and its first one makes every photo, so it keeps the default.
  image: {
    service: { entrypoint: "astro/assets/services/sharp", config: { avif: { effort: onCloudflare ? 4 : 6 } } },
  },
  devToolbar: { enabled: false },
});
