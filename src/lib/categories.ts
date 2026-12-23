import { images, type SiteImage } from "@/lib/images";

/**
 * The product categories, shared by the homepage Capabilities grid and the /categories page.
 *
 * Examples only: they illustrate the range buyers ask about, not a limit (the custom request card says so).
 * `imported` marks the owner's import categories, with the items the owner listed (docs/BRAND.md, 2026-12-11).
 */
export type Category = {
  /** Anchor on the /categories page. */
  slug: string;
  title: string;
  text: string;
  image: SiteImage;
  imported?: boolean;
  /** The category's own page, once it has one: its cards link there instead of to the enquiry form. */
  page?: string;
  /** For import categories: the items the owner named. */
  items?: string[];
};

export const categories: Category[] = [
  {
    slug: "agricultural-food",
    title: "Agricultural & Food Products",
    text: "Grains, pulses, rice and processed foods sourced to your grade and packing needs.",
    image: images.grains,
    page: "/categories/agricultural-food",
  },
  {
    slug: "dried-fruits-nuts",
    title: "Dried Fruits & Nuts",
    text: "Almonds, cashews, raisins, dates and more, graded and packed to your specification.",
    image: images.driedFruits,
  },
  {
    slug: "spices-herbs",
    title: "Spices & Herbs",
    text: "Whole, ground and blended spices, from India and other origins.",
    image: images.spices,
  },
  {
    slug: "textiles-apparel",
    title: "Textiles & Apparel",
    text: "Fabrics, garments, home textiles and made-ups.",
    image: images.textiles,
  },
  {
    slug: "industrial-chemicals",
    title: "Industrial Chemicals & Materials",
    text: "Microsilica, silica fume, specialty chemicals and industrial chemical substances.",
    image: images.chemicals,
    imported: true,
    items: ["Microsilica", "Silica fume", "Specialty chemicals", "Industrial chemical substances"],
  },
  {
    slug: "minerals-ores",
    title: "Minerals & Ores",
    text: "Iron ore, bauxite, quartz, silica sand and other mineral resources.",
    image: images.minerals,
    imported: true,
    items: ["Iron ore", "Bauxite", "Quartz", "Silica sand", "Other mineral resources"],
  },
  {
    slug: "metals-steel",
    title: "Metals & Steel",
    text: "Iron, steel billets, steel coils, stainless steel and metal products.",
    image: images.metals,
    imported: true,
    items: ["Iron", "Steel billets", "Steel coils", "Stainless steel", "Metal products"],
  },
  {
    slug: "tea-coffee-beverages",
    title: "Tea, Coffee & Beverages",
    text: "Teas, coffees and beverage ingredients.",
    image: images.tea,
  },
  {
    slug: "home-decor-handicrafts",
    title: "Home Décor & Handicrafts",
    text: "Ceramics, brassware, woodwork and artisan pieces.",
    image: images.crafts,
  },
  {
    slug: "industrial-engineering",
    title: "Industrial & Engineering Goods",
    text: "Components, tools, hardware and fabricated products made to drawing or specification.",
    image: images.industrial,
  },
  {
    slug: "fresh-produce",
    title: "Fresh Produce",
    text: "Fruits and vegetables, subject to season and destination rules.",
    image: images.food,
  },
  {
    slug: "personal-care-wellness",
    title: "Personal Care & Wellness",
    text: "Natural, herbal and personal care products.",
    image: images.wellness,
  },
];

export const sourcedCategories = categories.filter((c) => !c.imported);
export const importedCategories = categories.filter((c) => c.imported);
