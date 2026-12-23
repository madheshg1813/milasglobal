import * as Lucide from "lucide-react";
import type { ComponentType, SVGProps } from "react";

/**
 * The one icon set: Lucide (https://lucide.dev), drawn with a 1.5px line. Pages import icons from here, never from
 * the package, so the line weight and accessibility attributes stay the same everywhere.
 */
function icon(Glyph: ComponentType<Lucide.LucideProps>) {
  return (props: Lucide.LucideProps) => <Glyph strokeWidth={1.5} aria-hidden="true" focusable="false" {...props} />;
}

export const ArrowRight = /* @__PURE__ */ icon(Lucide.ArrowRight);
export const Send = /* @__PURE__ */ icon(Lucide.Send);
export const Globe = /* @__PURE__ */ icon(Lucide.Globe);
export const Layers = /* @__PURE__ */ icon(Lucide.Layers);
export const Search = /* @__PURE__ */ icon(Lucide.Search);
export const Shield = /* @__PURE__ */ icon(Lucide.ShieldCheck);
export const Document = /* @__PURE__ */ icon(Lucide.FileText);
export const Chat = /* @__PURE__ */ icon(Lucide.MessageCircle);
export const Ship = /* @__PURE__ */ icon(Lucide.Ship);
export const Handshake = /* @__PURE__ */ icon(Lucide.Handshake);
export const Boxes = /* @__PURE__ */ icon(Lucide.Boxes);
export const Users = /* @__PURE__ */ icon(Lucide.Users);
export const Check = /* @__PURE__ */ icon(Lucide.Check);
export const CheckCircle = /* @__PURE__ */ icon(Lucide.CircleCheck);
export const Alert = /* @__PURE__ */ icon(Lucide.CircleAlert);
export const Close = /* @__PURE__ */ icon(Lucide.X);
export const Plus = /* @__PURE__ */ icon(Lucide.Plus);
export const Copy = /* @__PURE__ */ icon(Lucide.Copy);
export const Mail = /* @__PURE__ */ icon(Lucide.Mail);
export const Phone = /* @__PURE__ */ icon(Lucide.Phone);
export const Pin = /* @__PURE__ */ icon(Lucide.MapPin);
export const Quote = /* @__PURE__ */ icon(Lucide.Quote);
export const Factory = /* @__PURE__ */ icon(Lucide.Factory);
export const Truck = /* @__PURE__ */ icon(Lucide.Truck);
export const Swap = /* @__PURE__ */ icon(Lucide.ArrowLeftRight);
export const ChevronDown = /* @__PURE__ */ icon(Lucide.ChevronDown);
export const ClipboardList = /* @__PURE__ */ icon(Lucide.ClipboardList);
export const PackageCheck = /* @__PURE__ */ icon(Lucide.PackageCheck);
export const FileCheck = /* @__PURE__ */ icon(Lucide.FileCheck);
export const PackageSearch = /* @__PURE__ */ icon(Lucide.PackageSearch);

/** WhatsApp (a brand mark, not in Lucide): a speech bubble with a handset, filled so it reads at a glance. */
export const WhatsApp = (p: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...p}
  >
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
    <path
      fill="currentColor"
      stroke="none"
      d="M9.1 7.6c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.4 2.5 1 3 .8 3.5.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3l-2-1c-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2Z"
    />
  </svg>
);
