import type { Faq } from "../faqs";
import { images } from "../images";
import type { Item } from "../items";

/** Turmeric powder: the forms and questions of /categories/spices-herbs/turmeric-powder. */
export const turmericItems: Item[] = [
  { name: "Turmeric powder", image: images.turmericBowl, note: "Ready for the packing line. Curcumin, mesh size and bag weight." },
  { name: "High-curcumin powder", image: images.turmericSpoon, note: "Ground from Alleppey-type roots. Ask for the percentage and the report." },
  { name: "Turmeric fingers", image: images.turmericFingers, note: "Dried and polished side roots, for buyers who grind their own." },
  { name: "Turmeric bulbs", image: images.turmericHarvest, note: "The round mother roots, whole or split. Usually the cheaper choice." },
  { name: "Coarse-ground turmeric", image: images.turmericSticks, note: "For pickles, blends and rubs, where a fine dust is not wanted." },
  { name: "Fresh turmeric root", image: images.turmericFresh, note: "Washed and undried. It needs cooling and a short journey." },
];

export const turmericFaqs: Faq[] = [
  { q: "Does Milas Global have its own turmeric mill?", a: "No. We work with grinders who clean, mill and sieve the spice. You deal with us, and the powder is made from the roots and to the numbers written on your order." },
  { q: "Where does Milas Global buy turmeric?", a: "Mostly in India, where Telangana, Maharashtra and Tamil Nadu have large turmeric markets. If you want another origin, or the Indian crop is short, we ask elsewhere and tell you where the lot was grown." },
  { q: "Can Milas Global send a turmeric sample with a lab report?", a: "Ask for both. We request a sample of the lot with its test results, and you can check it in a laboratory you trust. The sealed sample then stays as the reference for the bulk." },
  { q: "How do I get a turmeric powder price from Milas Global?", a: "Send the curcumin percentage, the mesh size, the tests your country asks for, the bag weight, the quantity and the port. Without a curcumin figure, two offers cannot be compared." },
  { q: "Why is turmeric tested for lead?", a: "Because some traders have coloured poor roots with lead chromate, a bright yellow pigment that is poisonous. The European Union allows no more than 1.5 milligrams of lead in a kilogram of dried turmeric. Ask for a lead result on every lot." },
  { q: "Is a brighter yellow turmeric powder better?", a: "Not always. Strong colour can come from curcumin, or from something added. Trust the curcumin figure and the lead chromate test. The eye alone cannot tell them apart." },
  { q: "How many kilograms of fresh turmeric make one kilogram of dried?", a: "About four to five. Dried turmeric is usually 20 to 25 percent of the weight of the fresh root, depending on the variety and the place." },
  { q: "What mesh size should turmeric powder be?", a: "The Indian Standard asks for all of it to pass a 300 micron sieve, which is about 50 mesh. Finer powder mixes better into drinks and capsules. Coarser powder is fine for pickles and rubs." },
  { q: "How long does bulk turmeric powder last?", a: "Suppliers commonly state about 24 months in sealed bags. Light fades the colour and damp makes it cake, so store it cool, dark and dry, and close each bag again after use." },
  { q: "Is curcumin the same as turmeric?", a: "No. Curcumin is the yellow compound inside turmeric, usually 2 to 7 percent of it. Extracts sold as 95 percent curcumin are a different product with its own rules, and should not be priced against a spice." },
];
