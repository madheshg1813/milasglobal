/**
 * Production server: the Astro Node adapter's handler (static pages + /api/enquiry)
 * with the security headers every response should carry (technical SEO SEC-01, SEC-04).
 * Run after `npm run build` with `npm start`. PORT and HOST are read from the environment.
 */
import http from "node:http";

// The standalone adapter starts its own server when imported; this file runs the one server instead.
process.env.ASTRO_NODE_AUTOSTART = "disabled";
const { handler } = await import("./dist/server/entry.mjs");

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

const port = Number(process.env.PORT ?? 4321);
const host = process.env.HOST ?? "0.0.0.0";

http
  .createServer((req, res) => {
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) res.setHeader(name, value);
    handler(req, res);
  })
  .listen(port, host, () => console.log(`Milas Global running at http://localhost:${port}`));
