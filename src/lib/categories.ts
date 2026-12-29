import { images, type SiteImage } from "@/lib/images";

/**
 * The product categories, shared by the homepage Capabilities grid and the /categories page.
 *
 * Examples only: they illustrate the range buyers ask about, not a limit (the custom request card says so).
 * `imported` marks the categories the import service page lists, with the items the owner named (docs/BRAND.md,
 * 2026-12-11). They are not import-only: every category is both imported and exported (owner, 2026-12-24).
 */
export type Category = {
  /** Anchor on the /categories page. */
  slug: string;
  title: string;
  text: string;
  /** The same in a few words, for the narrow cards on phones. */
  short: string;
  image: SiteImage;
  imported?: boolean;
  /** The category's own page, once it has one: its cards link there instead of to the enquiry form. */
  page?: string;
  /** A fuller name for the home page card, which is the link's text there. */
  homeTitle?: string;
  /** For import categories: the items the owner named. */
  items?: string[];
};

export const categories: Category[] = [
  {
    slug: "agricultural-food",
    title: "Agricultural & Food Products",
    text: "Grains, pulses, rice and processed foods sourced to your grade and packing needs.",
    short: "Rice, grains and pulses",
    image: images.grains,
    page: "/categories/agricultural-food",
  },
  {
    slug: "dried-fruits-nuts",
    title: "Dried Fruits & Nuts",
    text: "Almonds, cashews, raisins, dates and more, graded and packed to your specification.",
    short: "Almonds, cashews, dates",
    image: images.driedFruits,
    page: "/categories/dried-fruits-nuts",
  },
  {
    slug: "spices-herbs",
    title: "Spices & Herbs",
    text: "Whole, ground and blended spices, from India and other origins.",
    short: "Whole, ground, blended",
    image: images.spices,
    page: "/categories/spices-herbs",
  },
  {
    slug: "textiles-apparel",
    title: "Textiles & Apparel",
    homeTitle: "Textiles & Apparel from India",
    text: "Cotton fabric, home textiles, made-ups and garments.",
    short: "Cotton fabric, home textiles",
    image: images.fabricRolls,
    page: "/categories/textiles-apparel",
  },
  {
    slug: "industrial-chemicals",
    title: "Industrial Chemicals & Materials",
    text: "Microsilica, silica fume, specialty chemicals and industrial chemical substances.",
    short: "Silica fume, microsilica",
    image: images.chemicals,
    imported: true,
    page: "/categories/industrial-chemicals",
    items: ["Microsilica", "Silica fume", "Specialty chemicals", "Industrial chemical substances"],
  },
  {
    slug: "minerals-ores",
    title: "Minerals & Ores",
    text: "Iron ore, bauxite, quartz, silica sand and other mineral resources.",
    short: "Iron ore, bauxite, quartz",
    image: images.minerals,
    imported: true,
    page: "/categories/minerals-ores",
    items: ["Iron ore", "Bauxite", "Quartz", "Silica sand", "Other mineral resources"],
  },
  {
    slug: "metals-steel",
    title: "Metals & Steel",
    text: "Iron, steel billets, steel coils, stainless steel and metal products.",
    short: "Billets, coils, stainless",
    image: images.metals,
    imported: true,
    page: "/categories/metals-steel",
    items: ["Iron", "Steel billets", "Steel coils", "Stainless steel", "Metal products"],
  },
  {
    slug: "tea-coffee-beverages",
    title: "Tea, Coffee & Beverages",
    text: "Teas, coffees and beverage ingredients.",
    short: "Teas, coffees and more",
    image: images.tea,
    page: "/categories/tea-coffee",
  },
  {
    slug: "home-decor-handicrafts",
    title: "Home Décor & Handicrafts",
    text: "Ceramics, brassware, woodwork and artisan pieces.",
    short: "Ceramics and brassware",
    image: images.crafts,
    page: "/categories/home-decor-handicrafts",
  },
  {
    slug: "industrial-engineering",
    title: "Industrial & Engineering Goods",
    text: "Components, tools, hardware and fabricated products made to drawing or specification.",
    short: "Components and tools",
    image: images.components,
    page: "/categories/industrial-engineering",
  },
  {
    slug: "fresh-produce",
    title: "Fresh Produce",
    text: "Fruits and vegetables, subject to season and destination rules.",
    short: "Fruits and vegetables",
    image: images.food,
    page: "/categories/fresh-produce",
  },
  {
    slug: "personal-care-wellness",
    title: "Personal Care & Wellness",
    text: "Natural, herbal and personal care products.",
    short: "Natural and herbal care",
    image: images.wellness,
    page: "/categories/personal-care-wellness",
  },
];

export const sourcedCategories = categories.filter((c) => !c.imported);
export const importedCategories = categories.filter((c) => c.imported);
