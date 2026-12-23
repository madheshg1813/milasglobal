import { images, type SiteImage } from "@/lib/images";

/**
 * The services, shared by the header's Services menu, the footer, the /services page and each service's own page
 * (src/pages/services/<slug>.astro).
 *
 * They are the three ways the owner says the company trades (docs/BRAND.md, 2026-12-23): export, import, and country
 * to country.
 */
export type Service = {
  /** The last part of the page's address, and its anchor on /services. */
  slug: string;
  /** The service's own page. A service is listed here only once that page exists. */
  page: string;
  /** Short name for the menu. */
  label: string;
  title: string;
  /** Where the goods come from and go to, as shown on the services page. */
  route: [from: string, to: string];
  /** One line for the menu and the overview cards. */
  short: string;
  text: string;
  points: string[];
  image: SiteImage;
  icon: "Truck" | "Ship" | "Globe";
};

export const services: Service[] = [
  {
    slug: "export",
    page: "/services/export",
    label: "Export Services",
    title: "Exports from India for buyers abroad",
    route: ["India", "Your country"],
    short: "For buyers abroad: one team finds, checks and ships the goods.",
    text: "We supply goods, products and commodities to international buyers, clients and markets across the world. We look in India first, and in other countries when India does not have the product.",
    points: [
      "Sourced to your specification and quantity",
      "Samples and quality checks against agreed specifications",
      "Commercial and shipping paperwork",
      "Dispatch to your port or destination",
    ],
    image: images.enquiry,
    icon: "Ship",
  },
  {
    slug: "import",
    page: "/services/import",
    label: "Import Services",
    title: "Imports into India",
    route: ["Other countries", "India"],
    short: "For buyers in India: materials from abroad, supplied across the country.",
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
    slug: "global-sourcing",
    page: "/services/global-sourcing",
    label: "Global Sourcing",
    title: "Global sourcing, country to country",
    route: ["Another country", "Your country"],
    short: "For products India does not have: sourced in one country, supplied to another.",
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
];
