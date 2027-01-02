import { categories } from "./categories";
import { careItems, ingredientItems } from "./ranges/personal-care";
import {
  chemicalItems,
  chemicalUseItems,
  clayItems,
  driedFruitItems,
  drinkItems,
  flatMetalItems,
  glassMineralItems,
  longMetalItems,
  metalwareItems,
  nutItems,
  oreItems,
  stoneItems,
  wireMetalItems,
  woodItems,
  wovenItems,
} from "./items";
import { fixingItems, flowItems, madeItems, motionItems, toolItems } from "./ranges/engineering";
import { fruitItems, vegetableItems } from "./ranges/fresh-produce";

/**
 * Everything the homepage search finds (src/components/ProductSearch.astro): the categories and the items on their
 * pages. An entry without a page of its own has no `url`, and opens the enquiry form with its name filled in.
 */
export interface SearchEntry {
  name: string;
  category?: string;
  url?: string;
  /** Other words a buyer may type for it. Never shown. */
  also?: string;
}

/** The items on each category page. A new category page adds its own here. */
const shelves: Record<string, { items: { name: string; also?: string; href?: string }[] }[]> = {
  "agricultural-food": [
    {
      items: [
        { name: "Rice", also: "basmati paddy parboiled" },
        { name: "Grains", also: "wheat maize corn millet cereals" },
        { name: "Pulses", also: "dal lentils chickpeas beans peas" },
        { name: "Processed foods", also: "packed packaged food" },
      ],
    },
  ],
  "spices-herbs": [
    {
      items: [
        { name: "Turmeric powder", also: "haldi curcumin fingers bulbs root bulk", href: "/categories/spices-herbs/turmeric-powder" },
        { name: "Red chilli", also: "chili chilly pepper flakes powder" },
        { name: "Cumin", also: "jeera seeds" },
        { name: "Black pepper", also: "peppercorn" },
        { name: "Cardamom", also: "elaichi" },
        { name: "Coriander", also: "dhania seeds" },
        { name: "Fennel", also: "saunf seeds" },
        { name: "Fenugreek", also: "methi seeds" },
        { name: "Dried ginger" },
        { name: "Dried herbs" },
        { name: "Spice blends", also: "masala mix" },
      ],
    },
  ],
  "textiles-apparel": [
    {
      items: [
        { name: "Cotton fabric", also: "cloth poplin voile cambric twill drill canvas sateen sheeting denim wholesale", href: "/categories/textiles-apparel/cotton-fabric" },
        { name: "Bed linen and towels", also: "sheets home textiles" },
        { name: "Table and kitchen linen", also: "home textiles" },
        { name: "Curtains and cushion covers", also: "home textiles" },
        { name: "Tote and drawstring bags", also: "made-ups cotton" },
        { name: "Aprons and napkins", also: "made-ups" },
      ],
    },
  ],
  "dried-fruits-nuts": [
    { items: nutItems },
    { items: driedFruitItems },
  ],
  "industrial-engineering": [{ items: [...fixingItems, ...motionItems, ...flowItems, ...toolItems, ...madeItems] }],
  "fresh-produce": [
    { items: fruitItems },
    { items: vegetableItems },
  ],
  "tea-coffee-beverages": [{ items: drinkItems }],
  "personal-care-wellness": [
    { items: ingredientItems },
    { items: careItems },
  ],
  "metals-steel": [
    { items: flatMetalItems },
    { items: longMetalItems },
    { items: wireMetalItems },
  ],
  "industrial-chemicals": [{ items: [...chemicalItems, ...chemicalUseItems] }],
  "minerals-ores": [{ items: [...oreItems, ...glassMineralItems, ...stoneItems] }],
  "home-decor-handicrafts": [
    { items: [...clayItems, ...metalwareItems, ...woodItems, ...wovenItems] },
    {
      items: [
        { name: "Brass decor", also: "vases candle holders diya oil lamp statue figurine urli knocker", href: "/categories/home-decor-handicrafts/brass-decor" },
      ],
    },
  ],
};

export const searchEntries: SearchEntry[] = categories.flatMap((c) => {
  const items = c.page
    ? (shelves[c.slug] ?? []).flatMap((s) =>
        s.items.map(({ name, also, href }) => ({ name, also, category: c.title, url: href ?? c.page })),
      )
    : (c.items ?? []).filter((name) => !name.startsWith("Other")).map((name) => ({ name, category: c.title }));
  return [{ name: c.title, url: c.page, also: c.text }, ...items];
});
