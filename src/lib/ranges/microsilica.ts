import type { Faq } from "../faqs";
import { images } from "../images";
import type { Item } from "../items";

/** Microsilica: the grades and questions of /categories/industrial-chemicals/microsilica. */
export const microsilicaItems: Item[] = [
  { name: "Densified microsilica", image: images.towerSite, note: "Fine powder gathered into soft grains. Easier to handle, and the usual choice for ready-mix and precast concrete." },
  { name: "Undensified microsilica", image: images.concretePour, note: "The loose, original powder. It spreads quickly, so makers of bagged grouts and repair mortars prefer it." },
  { name: "Microsilica for shotcrete", image: images.tunnelWorks, note: "Helps sprayed concrete stick to walls and roofs, so less of it falls to the floor." },
  { name: "Refractory grade", image: images.steelPour, note: "Higher purity, for castables that line furnaces and ladles. Ask for the carbon and alkali limits." },
];

export const microsilicaFaqs: Faq[] = [
  { q: "Does Milas Global produce microsilica itself?", a: "No. It is collected from the furnaces of silicon and ferrosilicon plants. We source it from a plant or its distributor, and we name the origin in your offer." },
  { q: "Can Milas Global supply microsilica from outside India?", a: "Yes. We compare Indian material with other origins when the grade, the freight or your project approval calls for it, and we handle imports into India too." },
  { q: "Will Milas Global send a test certificate with the lot?", a: "We ask the producer for a certificate that matches your batch number, and we check it against the limits in your order before the goods leave. A general brochure is not enough." },
  { q: "What does Milas Global need for a microsilica quote?", a: "Tell us the use, densified or not, the silica content, the standard your project names, the bag size, the tonnage and the port. A copy of the project specification answers most of it." },
  { q: "How much microsilica goes into a concrete mix?", a: "High-performance concrete typically takes 4 to 15 percent by weight of the cement. Your mix designer sets the exact figure with trial batches, because it depends on the strength and the exposure." },
  { q: "Does microsilica make concrete harder to place?", a: "It makes the mix stickier, so crews often aim for a slump 40 to 50 millimetres higher than usual. A superplasticiser is normally used to get there without adding water." },
  { q: "Why does fresh microsilica concrete need early curing?", a: "Very little water rises to the surface, so the top can dry and crack quickly in sun or wind. Cover or mist it as soon as it is finished, and keep it damp." },
  { q: "Which standards apply to silica fume for concrete?", a: "The common ones are ASTM C1240 in the United States, EN 13263 in Europe and IS 15388 in India. Name the one in your contract, because the limits and tests are not identical." },
  { q: "How fine is microsilica compared with cement?", a: "Its particles are about 0.15 microns wide, roughly a hundred times smaller than a grain of cement. That is how they fill the gaps that cement leaves." },
  { q: "Is microsilica dust dangerous to breathe?", a: "Treat it with care. It is mostly amorphous silica, but any very fine dust can harm the lungs and eyes. Use a suitable mask, goggles and dust control, and follow the producer’s safety data sheet." },
];
