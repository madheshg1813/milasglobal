import * as Lucide from "lucide-react";
import type { ComponentType } from "react";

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
