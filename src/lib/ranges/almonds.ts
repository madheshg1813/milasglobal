import type { Faq } from "../faqs";
import { images } from "../images";
import type { Item } from "../items";

/** Almonds: the forms and questions of /categories/dried-fruits-nuts/almonds. */
export const almondItems: Item[] = [
  { name: "Almonds in shell", image: images.almondShell, note: "Hard or soft shell, the variety, and the share of kernel inside." },
  { name: "Whole natural almonds", image: images.almondsLoose, note: "Brown skin on. Variety, count per ounce and grade." },
  { name: "Blanched almonds", image: images.almondBlanched, note: "Skin taken off. Whole or split, and how white." },
  { name: "Sliced almonds", image: images.almondCroissants, note: "With skin or without, and the slice thickness." },
  { name: "Diced and chopped almonds", image: images.almondChocolate, note: "Piece size, and raw or roasted." },
  { name: "Almond flour and meal", image: images.almondFlour, note: "Blanched or with skin, and how fine." },
];

export const almondFaqs: Faq[] = [
  { q: "Does Milas Global grow or process almonds itself?", a: "No. We buy from packers and processors who do. We agree the variety, size and grade with you, get a sample to your desk and follow the lot until it is loaded." },
  { q: "Which countries does Milas Global source almonds from?", a: "The large export crops come from California, Australia and Spain. We ask in the country whose season and variety suit your order, and name the origin on the offer. India buys far more almonds than it grows, so we import them too." },
  { q: "Can Milas Global supply almonds already sliced, diced or ground?", a: "Yes, ask for the cut you need with its thickness, piece size or fineness. Say whether the skin stays on. Cut almonds go stale sooner than whole ones, so packing is agreed at the same time." },
  { q: "What should an almond enquiry to Milas Global include?", a: "The form, the variety or type, the count per ounce, the grade, raw or pasteurised, the quantity, the packing and the port. If you only know the product you make, tell us that and we start there." },
  { q: "What does 23/25 mean on an almond offer?", a: "It is the size: between 23 and 25 kernels in one ounce, which is 28.35 grams. A smaller number means a bigger almond. Common steps run from 18/20 for large kernels to 34/40 for small ones." },
  { q: "What are double almonds?", a: "Two kernels that grew in one shell, so each has a flat or hollow side. They taste the same but look uneven and split more easily. Grades limit them: 3 percent in US Fancy, 15 percent in US No. 1." },
  { q: "Are raw almonds pasteurised?", a: "Almonds grown in California and sold in North America must be treated to reduce salmonella. Lots exported elsewhere may be untreated. Steam or propylene oxide can be used, and some countries do not accept the second, so name the method." },
  { q: "What is the aflatoxin limit for almonds in the European Union?", a: "For almonds ready to eat, 8 micrograms per kilogram of aflatoxin B1 and 10 in total. Lots that will be sorted or treated first may hold 12 and 15. Every lot should travel with a test report." },
  { q: "How should bulk almonds be stored?", a: "Cool, dry and away from strong smells. The Almond Board of California advises below 10 degrees Celsius and below 65 percent humidity. Kept like that, natural almonds can last more than two years." },
  { q: "Are bitter almonds the same as sweet almonds?", a: "No. Bitter almonds release cyanide and are not a snack. Trade almonds are the sweet kind, and US grades allow no more than 1 percent bitter kernels mixed in. Almond extract is often made from the bitter kind or from apricot stones." },
];
