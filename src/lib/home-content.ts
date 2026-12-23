import { Chat, ClipboardList, Document, FileCheck, Handshake, Layers, PackageCheck, PackageSearch, Search, Shield, Ship } from "@/components/Icons";

/** Why buyers choose Milas Global, and the six steps of an order (docs/BRAND.md). Shared by every home page design. */
export const reasons = [
  {
    icon: Layers,
    title: "Flexible, multi-category sourcing",
    text: "We are not tied to a fixed catalogue. Tell us the product, specification and quantity, and we work to source it.",
  },
  {
    icon: Handshake,
    title: "One accountable partner",
    text: "A single point of contact manages suppliers, communication and follow-up, so you never juggle multiple vendors.",
  },
  {
    icon: Search,
    title: "Requirement-first approach",
    text: "We begin with your specifications, grade, packaging and target price, not with stock we need to move.",
  },
  {
    icon: Shield,
    title: "Quality-focused coordination",
    text: "Specifications, samples and pre-shipment checks are agreed with you before goods are shipped.",
  },
  {
    icon: Document,
    title: "Export documentation support",
    text: "We coordinate the commercial and shipping paperwork your order needs, keeping each export orderly.",
  },
  {
    icon: Chat,
    title: "Clear, honest communication",
    text: "Straight answers, realistic timelines and updates at each stage, from first enquiry to delivery.",
  },
];

export const steps = [
  { icon: ClipboardList, title: "Share your requirement", text: "Tell us the product, specifications, quantity and destination." },
  { icon: Search, title: "Sourcing & quotation", text: "We identify suitable suppliers in India and worldwide and send a clear quotation." },
  { icon: PackageSearch, title: "Samples & approval", text: "Where needed, samples are arranged for you to review and approve." },
  { icon: FileCheck, title: "Order confirmation", text: "Specifications, packaging, terms and timelines are confirmed in writing." },
  { icon: PackageCheck, title: "Quality & documents", text: "Goods are checked against the agreed specs and export papers prepared." },
  { icon: Ship, title: "Shipment & delivery", text: "Cargo is dispatched to your port or destination, with updates on the way." },
];
