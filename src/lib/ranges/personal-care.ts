import type { Faq } from "../faqs";
import { images } from "../images";
import type { Item } from "../items";

/** Personal Care & Wellness: the items and questions of /categories/personal-care-wellness. */
export const ingredientItems: Item[] = [
  { name: "Essential oils", image: images.dropperBottle, note: "Plant name, how it is extracted, and the test report." },
  { name: "Coconut oil", image: images.coconutOil, note: "Virgin or refined, food or cosmetic use." },
  { name: "Aloe vera", image: images.aloeVera, note: "Gel, juice or powder, and the strength." },
  { name: "Neem", image: images.neemLeaves, note: "Leaf, powder or oil, and how it is dried." },
  { name: "Henna and herbal powders", image: images.herbalPowder, note: "Plant, mesh size, and nothing added." },
  { name: "Rose petals and rose water", image: images.rosePetals, note: "Dried or distilled, colour and scent." },
  { name: "Bath salts", image: images.bathSalt, note: "Salt type, grain size, scent and colour." },
];

export const careItems: Item[] = [
  { name: "Handmade soap", image: images.soapBars, note: "Weight, base oils, scent and wrap." },
  { name: "Creams and lotions", image: images.creamJar, note: "Skin type, texture, jar or tube." },
  { name: "Shampoo and body wash", image: images.pumpBottles, note: "Formula, sulphates or none, bottle size." },
  { name: "Hair and body oils", image: images.amberBottle, note: "Oil blend, scent, bottle and dropper." },
  { name: "Wooden brushes and combs", image: images.hairBrush, note: "Wood, pin or bristle, and the finish." },
  { name: "Bamboo toothbrushes", image: images.bambooBrushes, note: "Handle, bristle hardness and pack." },
  { name: "Incense sticks", image: images.incense, note: "Scent, burning time, sticks in a pack." },
];

export const careFaqs: Faq[] = [
  { q: "Does Milas Global make its own skincare range?", a: "No. We have no brand of our own on the shelf. We look for a maker who can produce to your formula, or offer one of theirs, and manage the order for you." },
  { q: "Can Milas Global find a maker for my beauty brand?", a: "Yes. Send the product type, the pack size, the look you want and the countries you sell in. We ask makers who can show the papers those countries need." },
  { q: "Do you import personal care goods into India as well?", a: "Yes. We trade in both directions. Cosmetics sold in India follow Indian rules on registration and labels, so we look at those papers before an order is placed." },
  { q: "Will Milas Global send samples of oils and creams?", a: "We can ask the maker for them. Test each sample on the people and in the climate where you will sell, and keep one sealed sample to compare with the final batch." },
  { q: "What papers should come with an essential oil?", a: "Ask for a certificate of analysis for the batch, a GC-MS report that shows what the oil contains, and a safety data sheet. Check that the batch number on each one matches the drum." },
  { q: "What do I need to sell cosmetics in the European Union?", a: "A responsible person based in the EU, a safety report, a product information file, and a notification on the CPNP portal before the first sale. The label and the claims have their own rules." },
  { q: "What does the American MoCRA law ask for?", a: "Cosmetic factories register with the FDA and renew every two years. Each product is listed and updated yearly by the company named on its label. Some small businesses are exempt from parts of it." },
  { q: "Is henna allowed on skin in the United States?", a: "The FDA has approved henna only as a hair dye, not for use on skin. Natural henna stains brown or orange-brown. Black henna often has a chemical dye called PPD added, which can harm skin." },
  { q: "Can a cream be sold as a treatment for a skin problem?", a: "Be careful. In many countries, a product that claims to treat or cure is judged as a medicine, with much stricter rules. Agree the wording on the label before it is printed." },
  { q: "How long do natural cosmetics keep?", a: "It depends on the formula, the preservative and the pack. Ask for the stability test and the date set by the maker. Products with water in them spoil sooner than pure oils and dry powders." },
];
