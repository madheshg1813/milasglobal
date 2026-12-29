import type { Faq } from "../faqs";
import { images } from "../images";
import type { Item } from "../items";

/** Cashew Nuts: the forms and questions of /categories/dried-fruits-nuts/cashew-nuts. */
export const cashewItems: Item[] = [
  { name: "White whole cashews", image: images.cashewBowl, note: "The W grades. Pale, whole kernels sold by size, from W180 down to W450." },
  { name: "Scorched whole cashews", image: images.cashewLoose, note: "Whole kernels, a little darker from the heat. They cost less and roast well." },
  { name: "Cashew splits and pieces", image: images.cashewSplits, note: "Halves, large pieces and small pieces, for baking, sauces and sweets." },
  { name: "Roasted and salted cashews", image: images.cashewRoasted, note: "Dry or oil roasted, plain or flavoured, in bulk or shop packs." },
  { name: "Raw cashew nuts in shell", image: images.cashewApple, note: "For processors who crack and grade their own. Ask for kernel yield and moisture." },
];

export const cashewFaqs: Faq[] = [
  { q: "Does Milas Global process cashews itself?", a: "No. Kernels are shelled, graded and packed by processors. We choose one for your grade, agree the specification and follow the lot until it ships." },
  { q: "Where do the cashews from Milas Global come from?", a: "From India or from another cashew country, depending on the grade, the season and the price. The origin is written in your offer, so you know it before you order." },
  { q: "Can Milas Global supply cashews to a buyer in India?", a: "Yes. We bring goods into India as well as send them out. Tell us if you need raw nuts for processing or finished kernels for sale, because the duty and the papers differ." },
  { q: "What does Milas Global need to quote for cashews?", a: "The grade, the quantity, the pack, the destination port, and the month you need it. If you do not know the grade, send a photo of the cashews you buy now, with a coin or ruler beside them." },
  { q: "What do SW, LWP and SWP mean on a cashew offer?", a: "SW is scorched wholes. LWP is large white pieces, and SWP is small white pieces. You may also see WS or LS for splits. Names vary a little by country, so ask for the written definition." },
  { q: "How many cartons of cashews fit in a container?", a: "About 700 to 750 cartons of 25 kilograms, which is roughly 17.5 to 18.75 tonnes. The exact number depends on the carton size and on whether pallets are used." },
  { q: "Are scorched cashews lower in quality?", a: "They are the same nut with more colour from heating, so they are graded below white kernels. The taste is close. If you roast, coat or grind them, the colour matters much less." },
  { q: "How should bulk cashews be stored after delivery?", a: "Keep the sealed bags cool, dry and dark, and away from strong smells. Once a bag is open, use it soon or seal it again, because air makes the oil in the nut go stale." },
  { q: "Do cashews need an allergen label?", a: "Yes, in the European Union, the United States and many other markets. Cashews are tree nuts, so they must be named clearly on any food that contains them." },
  { q: "Should I buy raw or roasted cashews in bulk?", a: "Raw kernels keep longer and leave the flavour to you. Roasted ones save you a step but go stale sooner, so order smaller lots and ask for a pack with the air removed." },
];
