import { images, type SiteImage } from "./images";

/**
 * The items shown on each category page: every one with its own photo and the details a buyer has to settle.
 *
 * Use the name buyers search for ("Makhana (fox nuts)"), because each name also works as a keyword for its page.
 * An item is a plain card until its own page exists; then add `href`, and its page links it.
 */
export interface Item {
  name: string;
  image: SiteImage;
  /** What to tell us, in a few words. */
  note: string;
  href?: string;
}

export const nutItems: Item[] = [
  { name: "Cashew nuts", image: images.cashews, note: "Whole, split or pieces, and the kernel size." },
  { name: "Almonds", image: images.almonds, note: "In shell or shelled, with the size." },
  { name: "Makhana (fox nuts)", image: images.makhana, note: "Raw or roasted. Pop size, and plain or flavoured." },
  { name: "Pistachios", image: images.pistachios, note: "In shell or kernels, and the share split open." },
  { name: "Walnuts", image: images.walnuts, note: "In shell, halves or pieces, and the colour." },
  { name: "Hazelnuts", image: images.hazelnuts, note: "In shell or kernels, natural or blanched." },
  { name: "Peanuts", image: images.peanuts, note: "Type, count per ounce, and skin on or off." },
  { name: "Pecans", image: images.pecans, note: "In shell, halves or pieces." },
  { name: "Macadamia nuts", image: images.macadamias, note: "Whole, halves or chips, raw or roasted." },
  { name: "Pine nuts", image: images.pineNuts, note: "Origin, kernel size and colour." },
];

export const driedFruitItems: Item[] = [
  { name: "Raisins", image: images.raisins, note: "Golden or brown, berry size, seedless or not." },
  { name: "Black raisins", image: images.blackRaisins, note: "With or without seeds, oiled or dry." },
  { name: "Dates", image: images.dates, note: "Variety, soft or dry, stones in or out." },
  { name: "Dried figs", image: images.driedFigs, note: "Loose or strung, size and colour." },
  { name: "Dried apricots", image: images.driedApricots, note: "Whole or diced, sulphured or natural." },
  { name: "Prunes", image: images.prunes, note: "Pitted or whole, count per pound." },
  { name: "Dried cranberries", image: images.driedCranberries, note: "Whole or sliced, sweetened or not." },
  { name: "Goji berries", image: images.gojiBerries, note: "Berry count, moisture and residue limits." },
  { name: "Banana chips", image: images.bananaChips, note: "Slice thickness, the oil used, salted or sweet." },
  { name: "Mixed dried fruit", image: images.mixedDriedFruit, note: "The fruits you want and the share of each." },
];

export const drinkItems: Item[] = [
  { name: "Green coffee beans", image: images.coffeeGreen, note: "Arabica or Robusta, grade and process" },
  { name: "Roasted coffee beans", image: images.coffeeRoasted, note: "Roast level, blend and roast date" },
  { name: "Ground coffee", image: images.groundCoffee, note: "Grind size, and with or without chicory" },
  { name: "Instant coffee", image: images.instantCoffee, note: "Powder, granules or freeze-dried" },
  { name: "Black tea", image: images.blackTea, note: "Region, leaf size, or CTC" },
  { name: "Green tea", image: images.greenTea, note: "Leaf style and origin" },
  { name: "Tea bags", image: images.teaBag, note: "Bag type, grams per bag and box size" },
  { name: "Hibiscus tea", image: images.hibiscusTea, note: "Whole flowers or cut for bags" },
  { name: "Chamomile tea", image: images.chamomile, note: "Whole flowers or fine cut" },
  { name: "Cocoa beans", image: images.cocoaBeans, note: "Origin, bean count and fermentation" },
];
