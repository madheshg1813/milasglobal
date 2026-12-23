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
    title: "Global Sourcing, Import & Export Partner | Milas Global",
    description:
      "Milas Global Import & Export LLP sources products from India and worldwide, imports industrial materials and supplies dried fruits and nuts to buyers.",
    crumb: "Home",
    updated: "2026-12-11",
    priority: 1,
  },
  about: {
    path: "/about",
    title: "About Us: Indian Import & Export Company | Milas Global",
    description:
      "Milas Global Import & Export LLP links Indian enterprise with global markets: exports from India, imports into India, trade agency and end-to-end support.",
    crumb: "About Us",
    updated: "2026-12-09",
    priority: 0.8,
  },
  services: {
    path: "/services",
    title: "Import, Export & Trade Agency Services | Milas Global",
    description:
      "Milas Global imports goods into India, exports from India worldwide, acts as trade agent and supports shipments with warehousing, logistics and paperwork.",
    crumb: "Services",
    updated: "2026-12-23",
    priority: 0.9,
  },
  export: {
    path: "/services/export",
    title: "Export Services from India for Global Buyers | Milas Global",
    description:
      "Milas Global exports products from India to buyers worldwide: supplier sourcing, samples, checks against your specification, paperwork and dispatch.",
    crumb: "Export Services",
    updated: "2026-12-23",
    priority: 0.8,
  },
  import: {
    path: "/services/import",
    title: "Import Services into India & Distribution | Milas Global",
    description:
      "Milas Global imports industrial chemicals, minerals, ores, metals and steel into India and supplies them to distributors and buyers across the country.",
    crumb: "Import Services",
    updated: "2026-12-23",
    priority: 0.8,
  },
  tradeAgency: {
    path: "/services/trade-agency",
    title: "Import-Export Trade Agent in India | Milas Global",
    description:
      "Milas Global acts as import-export agent, commission agent and intermediary between Indian and overseas buyers and sellers, from enquiry to delivery.",
    crumb: "Trade Agency Services",
    updated: "2026-12-23",
    priority: 0.8,
  },
  warehousingLogistics: {
    path: "/services/warehousing-logistics",
    title: "Warehousing & Logistics Support in India | Milas Global",
    description:
      "Milas Global stores, packs and moves imported and export-bound goods in India, with customs clearance coordination, documentation and quality inspection.",
    crumb: "Warehousing & Logistics",
    updated: "2026-12-23",
    priority: 0.8,
  },
  categories: {
    path: "/categories",
    title: "Product Categories: What We Source & Import | Milas Global",
    description:
      "Product categories Milas Global sources from India and worldwide, sells directly, and imports into India, from food and textiles to minerals and steel.",
    crumb: "Product Categories",
    updated: "2026-12-22",
    priority: 0.9,
  },
  agriculturalFood: {
    path: "/categories/agricultural-food",
    title: "Agricultural & Food Product Sourcing | Milas Global",
    description:
      "Milas Global sources rice, grains, pulses and processed foods from India and worldwide for importers and distributors, to your grade and packing needs.",
    crumb: "Agricultural & Food Products",
    updated: "2026-12-22",
    priority: 0.8,
  },
  contact: {
    path: "/contact",
    title: "Contact Milas Global: Import & Export Enquiries",
    description:
      "Contact Milas Global Import & Export LLP by email, phone or the enquiry form about imports, exports, agency services, warehousing or logistics support.",
    crumb: "Contact Us",
    updated: "2026-12-09",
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
