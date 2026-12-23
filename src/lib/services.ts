import { images, type SiteImage } from "@/lib/images";

/**
 * The services, shared by the header's Services menu, the footer, the /services page and each service's own page
 * (src/pages/services/<slug>.astro).
 *
 * Every fact is the owner's (docs/BRAND.md): the contact page lists "imports, exports, agency services, warehousing
 * or logistics support", and the business objectives describe each one.
 */
export type Service = {
  /** The last part of the page's address, and its anchor on /services. */
  slug: string;
  /** The service's own page. A service is listed here only once that page exists. */
  page: string;
  /** Short name for the menu. */
  label: string;
  title: string;
  /** One line for the menu and the overview cards. */
  short: string;
  text: string;
  points: string[];
  image: SiteImage;
  icon: "Truck" | "Ship" | "Globe" | "Handshake" | "Boxes";
};

export const services: Service[] = [
  {
    slug: "import",
    page: "/services/import",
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
  },
  {
    slug: "export",
    page: "/services/export",
    label: "Export Services",
    title: "Exports from India and beyond",
    short: "Sourced in India first, or in another country, and shipped to you.",
    text: "We supply goods, products and commodities to international buyers, clients and markets across the world. We look in India first, and in other countries when India does not have the product.",
    points: [
      "Sourced to your specification and quantity",
      "Samples and quality checks against agreed specifications",
      "Commercial and shipping paperwork",
      "Dispatch to your port or destination",
    ],
    image: images.harvest,
    icon: "Ship",
  },
  {
    slug: "global-sourcing",
    page: "/services/global-sourcing",
    label: "Global Sourcing",
    title: "Global sourcing, country to country",
    short: "From one country to another, when India does not have the product.",
    text: "When a buyer in one country needs a product India does not have, we source it from a country that does and supply it to the buyer's country.",
    points: [
      "Suppliers found in other countries",
      "One point of contact for buyer and supplier",
      "Specifications agreed in writing",
      "Shipping paperwork coordinated",
    ],
    image: images.shipping,
    icon: "Globe",
  },
  {
    slug: "trade-agency",
    page: "/services/trade-agency",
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
    page: "/services/warehousing-logistics",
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
