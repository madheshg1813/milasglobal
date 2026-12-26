import { categories } from "@/lib/categories";
import { services } from "@/lib/services";

/**
 * Central site configuration.
 *
 * Contact details are the owner's, as published on milasglobal.com/contact.
 * An environment variable of the same name replaces any of them.
 */

function clean(value: string | undefined): string | undefined {
  const v = value?.trim();
  return v ? v : undefined;
}

// `site` in astro.config.mjs, which reads PUBLIC_SITE_URL.
const rawUrl = import.meta.env.SITE ?? "http://localhost:4321";

export const site = {
  name: "Milas Global",
  legalName: "Milas Global Import & Export LLP",
  tagline: "Your Trusted Global Sourcing Partner from India.",
  description:
    "Milas Global Import & Export LLP is an international trade company headquartered in India that sources products worldwide: from India first, from other countries when India does not have them, and into India for Indian buyers.",
  url: rawUrl.replace(/\/+$/, ""),
  contact: {
    email: clean(import.meta.env.PUBLIC_CONTACT_EMAIL) ?? "info@milasglobal.com",
    /** One extra number from the environment, shown after the named phone lines. */
    phone: clean(import.meta.env.PUBLIC_CONTACT_PHONE),
    whatsapp: clean(import.meta.env.PUBLIC_CONTACT_WHATSAPP),
    address:
      clean(import.meta.env.PUBLIC_CONTACT_ADDRESS) ??
      "6-3-193/3, Pillar No. 308, Airport Road, Shivrampally, Rajendranagar, RR District 500052, India",
  },
} as const;

/** The people buyers can call, by first name, as on the owner's contact page. */
export const phones: { name: string; number: string }[] = [
  { name: "Faisal", number: "+91 90420 40601" },
  { name: "Sameer", number: "+91 96770 61046" },
  ...(site.contact.phone ? [{ name: "Office", number: site.contact.phone }] : []),
];

export type NavItem = {
  href: string;
  label: string;
  /** The homepage section this item highlights while in view. */
  id: string;
  /** A dropdown under the item. */
  children?: { href: string; label: string; text: string }[];
};

/** Main menu. Real pages only, never a # section: a page joins the menu once it is built. */
export const nav: NavItem[] = [
  { href: "/about", label: "About Us", id: "about" },
  {
    href: "/services",
    label: "Services",
    id: "services",
    children: services.map((s) => ({ href: s.page, label: s.label, text: s.short })),
  },
  {
    href: "/categories",
    label: "Products We Source",
    id: "capabilities",
    children: categories.flatMap((c) => (c.page ? [{ href: c.page, label: c.title, text: c.short }] : [])),
  },
  { href: "/contact", label: "Contact", id: "enquiry" },
];

/** Where "Start an Enquiry" goes: the form on the page itself where there is one, otherwise the homepage's. */
export function enquiryHref(pathname: string): string {
  return /^\/(contact|categories|services|en-us)(\/|$)/.test(pathname.replace(/\.html$/, "")) ? "#enquiry" : "/#enquiry";
}

/** Digits only, for tel: and wa.me links. */
export function digits(value: string): string {
  return value.replace(/[^\d+]/g, "");
}
