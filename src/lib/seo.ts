import { site } from "@/lib/site";

/**
 * One record per indexable page. Titles, descriptions, sitemap dates and the
 * WebPage structured data all come from here, so they can never disagree.
 *
 * Rules (Growth Ops Kit page rulebook 81, 82, 12):
 * - title 30 to 60 characters, including the " | Milas Global" suffix;
 * - description 120 to 155 characters, one full sentence, unique per page;
 * - `updated` is the real date the page's content last changed (YYYY-MM-DD).
 */
export type PageRecord = {
  path: string;
  /** Full <title>. Child pages include the brand suffix here. */
  title: string;
  description: string;
  /** Label used in breadcrumbs. */
  crumb: string;
  updated: string;
  /** Sitemap priority (Google ignores it, other crawlers may not). */
  priority: number;
};

export const pages = {
  home: {
    path: "/",
    title: "Global Sourcing Company: Import & Export | Milas Global",
    description:
      "Milas Global is a global sourcing company in India: it sources products from India and worldwide, exports for buyers abroad and imports into India.",
    crumb: "Home",
    updated: "2026-12-25",
    priority: 1,
  },
  about: {
    path: "/about",
    title: "About Us: Global Sourcing & Trade Company | Milas Global",
    description:
      "Milas Global Import & Export LLP sources products from India and other countries for buyers worldwide, imports goods into India and acts as a trade agent.",
    crumb: "About Us",
    updated: "2026-12-23",
    priority: 0.8,
  },
  services: {
    path: "/services",
    title: "Export, Import & Global Sourcing Services | Milas Global",
    description:
      "Milas Global trades three ways: exports for buyers abroad, imports into India, and sourcing from one country to another when India lacks the product.",
    crumb: "Services",
    updated: "2026-12-23",
    priority: 0.9,
  },
  export: {
    path: "/services/export",
    title: "Export Services from India for Buyers | Milas Global",
    description:
      "Buying from India? Milas Global finds the supplier, arranges samples, checks the goods against your written specification and prepares the export papers.",
    crumb: "Export Services",
    updated: "2026-12-26",
    priority: 0.8,
  },
  import: {
    path: "/services/import",
    title: "Import Services into India: Raw Materials | Milas Global",
    description:
      "Milas Global imports industrial chemicals, minerals, ores, metals and steel into India and supplies them to manufacturers, distributors and other buyers.",
    crumb: "Import Services",
    updated: "2026-12-23",
    priority: 0.8,
  },
  globalSourcing: {
    path: "/services/global-sourcing",
    title: "Country-to-Country Global Sourcing | Milas Global",
    description:
      "Need a product India does not have? Milas Global sources it from another country and supplies it to yours, with one contact, agreed terms and paperwork.",
    crumb: "Global Sourcing",
    updated: "2026-12-23",
    priority: 0.8,
  },
  categories: {
    path: "/categories",
    title: "Indian Products Supplier & Global Sourcing | Milas Global",
    description:
      "Milas Global supplies Indian products and sources worldwide. We import and export food, spices, textiles, home goods, minerals, metals and more.",
    crumb: "Product Categories",
    updated: "2026-12-25",
    priority: 0.9,
  },
  agriculturalFood: {
    path: "/categories/agricultural-food",
    title: "Agricultural & Food Product Sourcing | Milas Global",
    description:
      "Milas Global sources rice, grains, pulses and processed foods from India and worldwide for importers and distributors, to your grade and packing needs.",
    crumb: "Agricultural & Food Products",
    updated: "2026-12-28",
    priority: 0.8,
  },
  engineering: {
    path: "/categories/industrial-engineering",
    title: "Engineering Goods Supplier & Exporter | Milas Global",
    description:
      "Buy fasteners, bearings, valves, tools and parts made to your drawing: Milas Global finds the workshop, agrees the inspection and ships the order.",
    crumb: "Industrial & Engineering Goods",
    updated: "2026-12-28",
    priority: 0.8,
  },
  freshProduce: {
    path: "/categories/fresh-produce",
    title: "Fresh Produce Exporter & Importer | Milas Global",
    description:
      "Order fresh fruits and vegetables by variety, size and season: Milas Global finds the grower, plans the cold chain and lists the papers you need.",
    crumb: "Fresh Produce",
    updated: "2026-12-31",
    priority: 0.8,
  },
  spicesHerbs: {
    path: "/categories/spices-herbs",
    title: "Indian Spices Exporter: Wholesale Spices | Milas Global",
    description:
      "Wholesale turmeric, red chilli, cumin and other spices from India and other origins. Milas Global sources whole, ground and blended spices to your spec.",
    crumb: "Spices & Herbs",
    updated: "2027-01-02",
    priority: 0.8,
  },
  cashewNuts: {
    path: "/categories/dried-fruits-nuts/cashew-nuts",
    title: "Bulk Cashews: Cashew Nuts Wholesale | Milas Global",
    description:
      "Buy bulk cashews by grade, from white wholes to splits and pieces: Milas Global agrees size, moisture and packing, then ships to your port.",
    crumb: "Cashew Nuts",
    updated: "2026-12-28",
    priority: 0.8,
  },
  raisins: {
    path: "/categories/dried-fruits-nuts/raisins",
    title: "Raisins Wholesale: Bulk Raisins Supplier | Milas Global",
    description:
      "Raisins wholesale and in bulk: golden, brown, black and seeded. Milas Global agrees colour, size and sulphur with a sample, then checks the lot.",
    crumb: "Raisins",
    updated: "2026-12-31",
    priority: 0.8,
  },
  almonds: {
    path: "/categories/dried-fruits-nuts/almonds",
    title: "Almonds Wholesale: Bulk Almond Supplier | Milas Global",
    description:
      "Almonds wholesale and in bulk: in shell, whole, blanched, sliced, diced and ground. Milas Global agrees the size and grade, then checks the lot.",
    crumb: "Almonds",
    updated: "2027-01-02",
    priority: 0.8,
  },
  turmericPowder: {
    path: "/categories/spices-herbs/turmeric-powder",
    title: "Turmeric Powder Bulk Supplier, Exporter | Milas Global",
    description:
      "Turmeric powder in bulk, with fingers and bulbs. Milas Global agrees curcumin, mesh size and lead tests with you, then checks the lot before it ships.",
    crumb: "Turmeric Powder",
    updated: "2027-01-02",
    priority: 0.8,
  },
  teaCoffee: {
    path: "/categories/tea-coffee",
    title: "Tea & Coffee Wholesale Supplier, India | Milas Global",
    description:
      "Tea and coffee wholesale from India and other origins. Milas Global sources coffee beans, black, green and herbal teas and cocoa, with samples first.",
    crumb: "Tea, Coffee & Beverages",
    updated: "2026-12-28",
    priority: 0.8,
  },
  coffeeBeans: {
    path: "/categories/tea-coffee/coffee-beans",
    title: "Coffee Beans Wholesale, Green & Roasted | Milas Global",
    description:
      "Buy coffee beans wholesale, green or roasted: Milas Global finds Arabica and Robusta lots, sends a sample to taste and checks the beans first.",
    crumb: "Coffee Beans",
    updated: "2026-12-28",
    priority: 0.8,
  },
  metalsSteel: {
    path: "/categories/metals-steel",
    title: "Metals & Steel Supplier, Import & Export | Milas Global",
    description:
      "Metals and steel supplier for import and export: billets, coils, stainless, bars, beams and pipes, with the grade and mill certificate agreed first.",
    crumb: "Metals & Steel",
    updated: "2026-12-31",
    priority: 0.8,
  },
  steelBillets: {
    path: "/categories/metals-steel/steel-billets",
    title: "Steel Billets Supplier, Import & Export | Milas Global",
    description:
      "Steel billets for rolling mills and forges: Milas Global compares plants, fixes grade, section and length, and checks each cast number before loading.",
    crumb: "Steel Billets",
    updated: "2026-12-31",
    priority: 0.8,
  },
  industrialChemicals: {
    path: "/categories/industrial-chemicals",
    title: "Industrial Chemicals Supplier & Exporter | Milas Global",
    description:
      "Industrial chemicals supplier for microsilica, soda ash, pigments and specialty chemicals, with purity, packing and safety papers agreed before you order.",
    crumb: "Industrial Chemicals & Materials",
    updated: "2026-12-28",
    priority: 0.8,
  },
  microsilica: {
    path: "/categories/industrial-chemicals/microsilica",
    title: "Microsilica & Silica Fume Supplier | Milas Global",
    description:
      "Microsilica (silica fume) for concrete, shotcrete, mortars and refractories: Milas Global compares producers and checks each batch certificate.",
    crumb: "Microsilica",
    updated: "2026-12-28",
    priority: 0.8,
  },
  mineralsOres: {
    path: "/categories/minerals-ores",
    title: "Minerals & Ores Supplier, Import & Export | Milas Global",
    description:
      "Minerals and ores supplier for iron ore, bauxite, quartz, silica sand, feldspar and stone, with the assay, size and moisture limit agreed before loading.",
    crumb: "Minerals & Ores",
    updated: "2026-12-31",
    priority: 0.8,
  },
  personalCare: {
    path: "/categories/personal-care-wellness",
    title: "Personal Care Products Supplier | Milas Global",
    description:
      "Source natural oils, herbal powders, soap and skincare in bulk or under your own label: Milas Global finds the maker and collects the papers.",
    crumb: "Personal Care & Wellness",
    updated: "2026-12-28",
    priority: 0.8,
  },
  homeDecor: {
    path: "/categories/home-decor-handicrafts",
    title: "Handicrafts & Home Decor Exporter, India | Milas Global",
    description:
      "Handicrafts and home decor wholesale from India and other origins: ceramics, brassware, woodwork, baskets and rugs, made to a sample you approve first.",
    crumb: "Home Décor & Handicrafts",
    updated: "2027-01-01",
    priority: 0.8,
  },
  brassDecor: {
    path: "/categories/home-decor-handicrafts/brass-decor",
    title: "Brass Decor Wholesale & Bulk Supplier | Milas Global",
    description:
      "Brass decor wholesale for shops and hotels: vases, candle holders, lamps and statues. Milas Global fixes weight, finish and sample before the bulk order.",
    crumb: "Brass Decor",
    updated: "2027-01-01",
    priority: 0.8,
  },
  driedFruitsNuts: {
    path: "/categories/dried-fruits-nuts",
    title: "Dried Fruits & Nuts Wholesale Supplier | Milas Global",
    description:
      "Dried fruits and nuts wholesale: cashews, almonds, makhana, dates, raisins and more. Milas Global agrees the size and tests, then checks the lot.",
    crumb: "Dried Fruits & Nuts",
    updated: "2027-01-02",
    priority: 0.8,
  },
  textilesApparel: {
    path: "/categories/textiles-apparel",
    title: "Textiles Wholesale: Fabric & Home Linen | Milas Global",
    description:
      "Textiles wholesale from India and beyond: fabric, home textiles and made-ups. Milas Global finds the mill, arranges samples and checks goods to your spec.",
    crumb: "Textiles & Apparel",
    updated: "2027-01-01",
    priority: 0.8,
  },
  cottonFabric: {
    path: "/categories/textiles-apparel/cotton-fabric",
    title: "Cotton Fabric Wholesale by the Roll | Milas Global",
    description:
      "Cotton fabric wholesale by the roll: poplin, sheeting, twill, denim and canvas. Milas Global agrees shade, GSM and width, then inspects before loading.",
    crumb: "Cotton Fabric",
    updated: "2027-01-01",
    priority: 0.8,
  },
  contact: {
    path: "/contact",
    title: "Contact Milas Global: Import & Export Enquiries",
    description:
      "Contact Milas Global Import & Export LLP by email, phone or enquiry form about exports, imports into India, or sourcing from one country to another.",
    crumb: "Contact Us",
    updated: "2026-12-23",
    priority: 0.8,
  },
  privacy: {
    path: "/privacy",
    title: "Privacy Notice for Website Enquiries | Milas Global",
    description:
      "How Milas Global Import & Export LLP collects, uses, shares and keeps the details you send through the enquiry forms on this website, and your rights.",
    crumb: "Privacy Notice",
    updated: "2026-12-07",
    priority: 0.2,
  },
} satisfies Record<string, PageRecord>;

export const allPages: PageRecord[] = Object.values(pages);

/** Absolute address in the same style Next.js writes canonicals in (the home page has no trailing slash). */
export function absoluteUrl(path: string): string {
  return path === "/" ? site.url : `${site.url}${path}`;
}

/** The share card, generated at build time by src/pages/og-image.png.ts. */
export const shareImage = {
  path: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Milas Global Import & Export LLP: From India to the World. Beyond Boundaries.",
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "2026-12-08" -> "8 December 2026". Pure string work, so server and client always agree. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export const ids = {
  organization: `${site.url}/#organization`,
  website: `${site.url}/#website`,
  webpage: (page: PageRecord) => `${absoluteUrl(page.path)}#webpage`,
};

/** WebPage node for a page, pointing at the one Organization and WebSite (rulebook 95, 150). */
export function webPageNode(page: PageRecord, extra: Record<string, unknown> = {}) {
  return {
    "@type": "WebPage",
    "@id": ids.webpage(page),
    url: absoluteUrl(page.path),
    name: page.title,
    description: page.description,
    inLanguage: "en",
    isPartOf: { "@id": ids.website },
    publisher: { "@id": ids.organization },
    dateModified: page.updated,
    ...extra,
  };
}

/** BreadcrumbList from the same trail the visible breadcrumb shows (rulebook 50). */
export function breadcrumbNode(trail: PageRecord[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.crumb,
      item: absoluteUrl(p.path),
    })),
  };
}
