import type { ImageMetadata } from "astro";
import heroImage from "@/assets/hero-milas-2560.webp";

/**
 * Photography used across the site.
 *
 * All images are from Unsplash (free for commercial use under the Unsplash
 * License). Astro's <Image> downloads them at build time and serves them from
 * this site as WebP at the right size for each device. Replace any of these
 * with Milas Global's own photography when it is available: put the file in
 * src/assets/, import it here, and only this file needs to change.
 */

/** Unsplash photos are cropped to 3:2 at 2400px; Astro resizes from there. */
const u = (id: string): SiteImage["src"] => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&h=1600&q=90`;

export type SiteImage = { src: string | ImageMetadata; alt: string };

export const images = {
  // Milas Global's hero background: ship at port at sunset, trade routes converging on India.
  hero: {
    src: heroImage,
    alt: "Container ship at a port at sunset, with trade routes on a world map converging on India",
  },
  about: { src: u("1586528116311-ad8dd3c8310d"), alt: "Warehouse with goods packed and staged for export" },
  markets: { src: u("1635756227689-01eda5140530"), alt: "Lush green tea gardens on rolling hills in India" },
  partnership: { src: u("1521791136064-7986c2920216"), alt: "Business partners shaking hands after agreeing terms" },
  enquiry: { src: u("1578575437130-527eed3abbec"), alt: "Cargo ship being loaded at a port at dusk" },

  // Markets section: from Indian farms and workshops to ships bound for the world.
  harvest: { src: u("1758390285674-f1d55b9d1312"), alt: "Women harvesting tea leaves in a green tea garden in India" },
  shipping: { src: u("1649872136245-6070c1a71349"), alt: "Aerial view of a loaded container ship at sea" },
  supply: { src: u("1764070254247-351def349875"), alt: "Sacks of grains and spices in a storehouse" },
  weaver: { src: u("1640292343595-889db1c8262e"), alt: "Weaver working at a handloom in India" },

  agri: { src: u("1586771107445-d3ca888129ff"), alt: "Rows of young crops growing in an agricultural field" },
  spices: { src: u("1532336414038-cf19250c5757"), alt: "Bowls of whole and ground Indian spices" },
  textiles: { src: u("1558769132-cb1aea458c5e"), alt: "Garments in natural fabrics hanging on a rail" },
  crafts: { src: u("1610701596007-11502861dcfa"), alt: "Handmade ceramic cups and home decor pieces" },
  industrial: { src: u("1581091226825-a6a2a5aee158"), alt: "Engineer working with industrial equipment in a factory" },
  tea: { src: u("1564890369478-c89ca6d9cde9"), alt: "Teapot and cup of freshly brewed tea" },
  food: { src: u("1542838132-92c53300491e"), alt: "Fresh fruit and vegetables arranged in crates" },
  wellness: { src: u("1612817288484-6f916006741a"), alt: "Natural personal care and wellness products" },

  // Imports into India: industrial raw materials.
  chemicals: { src: u("1593095948071-474c5cc2989d"), alt: "A scoop of fine white industrial powder on a pile of powder" },
  minerals: { src: u("1764119084021-f57e4d2d9ecb"), alt: "A hand holding a rough reddish-brown mineral ore sample" },
  metals: { src: u("1697698532634-ea59b636ccea"), alt: "Rolls of steel coil lined up in a warehouse" },

  // Dried fruits and nuts: their own line of trade.
  driedFruits: { src: u("1710857397974-f0617001c39e"), alt: "Dried apricots, figs, nuts and other dried fruits on display" },
} satisfies Record<string, SiteImage>;
