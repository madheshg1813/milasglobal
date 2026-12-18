// @ts-check
import node from "@astrojs/node";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";

const env = loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), "");

export default defineConfig({
  // Canonical address of the live site: canonicals, sitemap, robots, schema and the share card all use it.
  site: (env.PUBLIC_SITE_URL || "http://localhost:4321").replace(/\/+$/, ""),
  // Pages are prerendered to static HTML; only /api/enquiry runs on the server.
  output: "static",
  adapter: node({ mode: "standalone", bodySizeLimit: 64 * 1024 }),
  integrations: [react()],
  // One address style: /privacy, never /privacy/ (rulebook 80, URL-05).
  trailingSlash: "never",
  build: { format: "file" },
  image: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  devToolbar: { enabled: false },
});
