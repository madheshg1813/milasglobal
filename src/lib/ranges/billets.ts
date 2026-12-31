import type { Faq } from "../faqs";
import { images } from "../images";
import type { Item } from "../items";

/** Steel billets: what each kind is rolled into, and the questions of /categories/metals-steel/steel-billets. */
export const billetItems: Item[] = [
  { name: "Mild steel (MS) billets", image: images.rustyBars, note: "The everyday grade, rolled into plain rods, squares and light sections." },
  { name: "Rebar billets", image: images.rebar, note: "More carbon and manganese, for the strength that TMT bar has to reach." },
  { name: "Wire rod billets", image: images.steelWire, note: "Low carbon with tight limits, so the rod can be drawn thin without breaking." },
  { name: "Billets for angles and channels", image: images.steelBeam, note: "Structural grades such as S275 or A36, in the section your stands accept." },
  { name: "Forging billets", image: images.handForging, note: "Sound centre and clean surface, for parts that are heated and pressed." },
  { name: "Alloy and stainless billets", image: images.roundBars, note: "Made to an exact chemistry. Send the grade number and the end use." },
];

export const billetFaqs: Faq[] = [
  { q: "Is Milas Global a steel billet manufacturer?", a: "No. Billets are cast by steel plants, and we find the plant whose grade, section and length fit your mill. The maker is named in the papers you receive." },
  { q: "Can Milas Global import steel billets into India?", a: "Yes, and we can buy in India for mills abroad as well. Tell us which way the steel has to travel, because the duty, the standard and the papers are different." },
  { q: "What should I send Milas Global for a billet price?", a: "The grade or the chemistry, the section, the length, the tonnes and the port. Add what you roll from it. If you have a certificate from your last lot, send that too." },
  { q: "How does Milas Global check billets before loading?", a: "The cast numbers on the steel are compared with the certificate, and section, diagonals and straightness are measured on pieces from the lot. You can name an outside inspector in the order." },
  { q: "What is the difference between a billet and a bloom?", a: "Size. A billet is commonly under 230 square centimetres in section, which is about 150 by 150 millimetres. Anything larger is usually called a bloom, though many mills still say billet at 160 or 180." },
  { q: "What do 3SP and 5SP mean for billets?", a: "They are carbon steel grades from the standard GOST 380. In trade use, 3SP has roughly 0.14 to 0.22 percent carbon and 5SP about 0.28 to 0.37 percent. 5SP is harder and stronger." },
  { q: "Do steel billets need BIS certification in India?", a: "Billets for re-rolling to IS 2830 and IS 2831 are on the Bureau of Indian Standards list for steel quality control orders. The orders are amended often, so we check the rule in force before you commit." },
  { q: "Are billets shipped in containers or bulk vessels?", a: "Large lots normally travel in the hold of a bulk or general cargo ship. Small lots can go in containers if the length allows: under 6 metres for a 20 foot box and under 12 for a 40 foot one." },
  { q: "Does rust on a billet matter?", a: "Light surface rust is normal for steel stored outside, and most of it leaves with the scale in the reheating furnace. Deep pits, cracks and bent ends are different, so agree in writing what is refused." },
  { q: "Why does my rolling mill need one billet length?", a: "The furnace width and the cooling bed set it. A piece that is too long will not go in, and a short one wastes the end of the bar. Give the shortest and longest length you accept." },
];
