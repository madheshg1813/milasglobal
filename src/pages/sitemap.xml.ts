import type { APIRoute } from "astro";
import { absoluteUrl, allPages, alternatesOf } from "@/lib/seo";

/** Only indexable landing pages, each with the real date its content last changed (MAP-05). */
export const GET: APIRoute = () => {
  const urls = allPages
    .map(
      (p) =>
        `<url><loc>${absoluteUrl(p.path)}</loc>${alternatesOf(p)
          .map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
          .join("")}<lastmod>${p.updated}</lastmod><priority>${p.priority}</priority></url>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
