import { images, type SiteImage } from "@/lib/images";

/**
 * The four services, shared by the header's Services menu and the /services page.
 *
 * Every fact is the owner's (docs/BRAND.md): the contact page lists "imports, exports, agency services, warehousing
 * or logistics support", and the business objectives describe each one.
 */
export type Service = {
  /** Anchor on the /services page. */
  slug: string;
  /** Short name for the menu. */
  label: string;
  title: string;
  /** One line for the menu and the overview cards. */
  short: string;
  text: string;
  points: string[];
  image: SiteImage;
  icon: "Truck" | "Ship" | "Handshake" | "Boxes";
  /** Optional link to related content. */
  more?: { href: string; label: string };
};

export const services: Service[] = [
  {
    slug: "import",
    label: "Import Services",
    title: "Import & domestic distribution",
    short: "Goods from international markets, distributed across India.",
    text: "We import goods, products and commodities from international markets into India, and sell and distribute them within the domestic market, placed with distributors and buyers across the country.",
    points: [
      "Industrial chemicals & materials",
      "Minerals & ores",
      "Metals & steel",
      "Placed with distributors and buyers across India",
    ],
    image: images.metals,
    icon: "Truck",
    more: { href: "/categories#imports", label: "See what we import" },
  },
  {
    slug: "export",
    label: "Export Services",
    title: "Exports from India",
    short: "Indian goods, sourced to your specification and shipped worldwide.",
    text: "We export goods, products and commodities sourced or procured from India to international buyers, clients and markets across the world, starting from your product, specification and quantity.",
    points: [
      "Sourced to your specification and quantity",
      "Samples and quality checks against agreed specifications",
      "Commercial and shipping paperwork",
      "Dispatch to your port or destination",
    ],
    image: images.harvest,
    icon: "Ship",
    more: { href: "/categories", label: "Browse product categories" },
  },
  {
    slug: "trade-agency",
    label: "Trade Agency Services",
    title: "Trade agency & intermediary services",
    short: "Your agent between Indian and overseas buyers and sellers.",
    text: "We act as an import-export agent, commission agent and trade intermediary between Indian and overseas buyers and sellers, managing each transaction from first enquiry to final delivery.",
    points: [
      "Import-export agent",
      "Commission agent",
      "Trading in all commodities, as principal or agent",
      "One point of contact from enquiry to delivery",
    ],
    image: images.partnership,
    icon: "Handshake",
  },
  {
    slug: "warehousing-logistics",
    label: "Warehousing & Logistics",
    title: "Warehousing & logistics support",
    short: "Storage, distribution, customs coordination and paperwork.",
    text: "We provide warehousing, storage and distribution for handling, packing and moving imported and export-bound goods, with logistics management, customs clearance coordination, documentation and quality inspection.",
    points: [
      "Warehousing, storage and packing",
      "Distribution of imported and export-bound goods",
      "Customs clearance coordination",
      "Documentation and quality inspection",
    ],
    image: images.about,
    icon: "Boxes",
  },
];
