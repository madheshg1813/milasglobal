import type { Faq } from "../faqs";
import { images } from "../images";
import type { Item } from "../items";

/** Raisins: the kinds and questions of /categories/dried-fruits-nuts/raisins. */
export const raisinItems: Item[] = [
  { name: "Golden raisins", image: images.raisins, note: "Light and plump. Dried in shade and usually treated with sulphur dioxide." },
  { name: "Brown raisins", image: images.redRaisins, note: "Dried without bleaching, so the colour deepens. The usual pick for baking." },
  { name: "Black raisins", image: images.blackRaisins, note: "From dark grapes. Say with or without seeds, and oiled or dry." },
  { name: "Sultanas", image: images.goldenRaisins, note: "Small, seedless and soft, dipped before drying to keep them light." },
  { name: "Munakka (seeded raisins)", image: images.raisinBowl, note: "Large berries with the seeds inside, sold for gifting and home use." },
  { name: "Small raisins for industry", image: images.raisinDish, note: "Little berries that spread evenly through bars, buns and cereal." },
];

export const raisinFaqs: Faq[] = [
  { q: "Does Milas Global own vineyards or a raisin plant?", a: "No. Growers dry the grapes, and packers clean, sort and box them. We choose the packer, agree the grade with you and follow your lot up to the ship." },
  { q: "Which countries can Milas Global buy raisins from?", a: "From India, where Maharashtra and Karnataka grow most of the drying grapes, and from other raisin countries when their crop, colour or price suits you better. The origin is on your offer." },
  { q: "Can Milas Global pack raisins under my brand?", a: "Ask us with the pack size, the material and your artwork. We look for a packer who can print and fill it, and we show you a sample pack before the full run." },
  { q: "How do I ask Milas Global for a raisin quote?", a: "Give the colour, the berry size, seedless or seeded, treated or untreated, the carton weight, the quantity and the port. A clear photo of raisins you already buy helps a great deal." },
  { q: "How many kilograms of grapes make one kilogram of raisins?", a: "About four. India’s National Research Centre for Grapes puts recovery near 25 percent for sweet, ripe fruit. That is one reason why the grape harvest moves the raisin price." },
  { q: "Why do raisins turn white or feel gritty?", a: "That is usually grape sugar that has crystallised on the skin. It is called sugaring. It is not mould, but buyers mark it down, so the share allowed is written into the grade." },
  { q: "How much sulphur dioxide can golden raisins contain?", a: "The European Union’s limit for bleached raisins is 2,000 parts per million. It must be declared on the label there, because sulphites are treated as an allergen. Other countries have their own rules." },
  { q: "What is the ochratoxin limit for raisins in Europe?", a: "8 micrograms per kilogram for dried vine fruit, which covers raisins, sultanas and currants. The older figure of 10 still appears on some specifications, so check which one your supplier tests against." },
  { q: "How long do raisins keep in storage?", a: "About twelve months at 4 to 20 degrees Celsius and 60 to 65 percent humidity, in closed cartons with a liner. Warm, damp rooms make them sticky and invite insects." },
  { q: "Are raisins and sultanas the same thing?", a: "Both are dried grapes. In Europe, sultana normally means a small seedless grape that was dipped to dry faster and stay light. Raisin is the wider word, and in the United States it covers nearly everything." },
];
