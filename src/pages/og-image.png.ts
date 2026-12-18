/**
 * The 1200x630 social share card (technical SEO SOC-01, SOC-02), drawn at build time
 * with satori + resvg. No image file to keep in step with the brand: edit this file.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import type { APIRoute } from "astro";
import satori from "satori";
import { shareImage } from "@/lib/seo";

type Node = { type: string; props: Record<string, unknown> & { style?: Record<string, unknown> } };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
  type,
  props: { style: { display: "flex", ...style }, children },
});

const root = process.cwd();
const font = (pkg: string, file: string) => readFile(join(root, "node_modules", "@fontsource", pkg, "files", file));

export const GET: APIRoute = async () => {
  const [manrope700, manrope500, serif700, logo] = await Promise.all([
    font("manrope", "manrope-latin-700-normal.woff"),
    font("manrope", "manrope-latin-500-normal.woff"),
    font("source-serif-4", "source-serif-4-latin-700-normal.woff"),
    readFile(join(root, "public", "logo-mie.png")),
  ]);

  const card = h(
    "div",
    {
      width: "100%",
      height: "100%",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "68px 80px",
      background: "linear-gradient(135deg, #f4fbf6 0%, #e3f2e8 55%, #cbe7d5 100%)",
      color: "#103d2d",
      fontFamily: "Manrope",
    },
    h(
      "div",
      { alignItems: "center", gap: 22 },
      { type: "img", props: { src: `data:image/png;base64,${logo.toString("base64")}`, width: 73, height: 100 } },
      h(
        "div",
        { flexDirection: "column" },
        h("div", { fontSize: 30, fontWeight: 700, letterSpacing: 6 }, "MILAS GLOBAL"),
        h("div", { fontSize: 15, fontWeight: 500, letterSpacing: 5, color: "#176b48", marginTop: 6 }, "IMPORT & EXPORT LLP"),
      ),
    ),
    h(
      "div",
      { flexDirection: "column" },
      h("div", { fontFamily: "Source Serif", fontSize: 78, fontWeight: 700, lineHeight: 1.05 }, "From India to the World."),
      h(
        "div",
        { fontFamily: "Source Serif", fontSize: 78, fontWeight: 700, lineHeight: 1.05, color: "#176b48" },
        "Beyond Boundaries.",
      ),
      h(
        "div",
        { alignItems: "center", gap: 18, marginTop: 30 },
        h("div", { width: 56, height: 6, borderRadius: 3, background: "#176b48" }),
        h("div", { fontSize: 28, fontWeight: 500, color: "#2f5544" }, "Your trusted global sourcing partner from India."),
      ),
    ),
  );

  const svg = await satori(card as unknown as Parameters<typeof satori>[0], {
    width: shareImage.width,
    height: shareImage.height,
    fonts: [
      { name: "Manrope", data: manrope700, weight: 700, style: "normal" },
      { name: "Manrope", data: manrope500, weight: 500, style: "normal" },
      { name: "Source Serif", data: serif700, weight: 700, style: "normal" },
    ],
  });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: shareImage.width } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
