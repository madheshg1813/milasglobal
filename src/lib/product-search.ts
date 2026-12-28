import { categories } from "./categories";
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
import { careItems, ingredientItems } from "./ranges/personal-care";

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

/** The items on each category page, and the part of the page that shows them. A new category page adds its own here. */
const shelves: Record<string, { at: string; items: { name: string; also?: string; href?: string }[] }[]> = {
  "agricultural-food": [
    {
      at: "products",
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
      at: "spices",
      items: [
        { name: "Turmeric", also: "haldi curcumin" },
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
      at: "range",
      items: [
        { name: "Cotton fabric", also: "cloth poplin voile cambric twill drill canvas sateen sheeting" },
        { name: "Bed linen and towels", also: "sheets home textiles" },
        { name: "Table and kitchen linen", also: "home textiles" },
        { name: "Curtains and cushion covers", also: "home textiles" },
        { name: "Tote and drawstring bags", also: "made-ups cotton" },
        { name: "Aprons and napkins", also: "made-ups" },
      ],
    },
  ],
  "dried-fruits-nuts": [
    { at: "nut-items", items: nutItems },
    { at: "dried-fruit-items", items: driedFruitItems },
  ],
  "industrial-engineering": [{ at: "items", items: [...fixingItems, ...motionItems, ...flowItems, ...toolItems, ...madeItems] }],
  "fresh-produce": [
    { at: "fruit", items: fruitItems },
    { at: "vegetables", items: vegetableItems },
  ],
  "tea-coffee-beverages": [{ at: "items", items: drinkItems }],
  "personal-care-wellness": [
    { at: "ingredients", items: ingredientItems },
    { at: "finished", items: careItems },
  ],
  "metals-steel": [
    { at: "rack-flat", items: flatMetalItems },
    { at: "rack-long", items: longMetalItems },
    { at: "rack-wire", items: wireMetalItems },
  ],
  "industrial-chemicals": [{ at: "items", items: [...chemicalItems, ...chemicalUseItems] }],
  "minerals-ores": [{ at: "items", items: [...oreItems, ...glassMineralItems, ...stoneItems] }],
  "home-decor-handicrafts": [{ at: "items", items: [...clayItems, ...metalwareItems, ...woodItems, ...wovenItems] }],
};

export const searchEntries: SearchEntry[] = categories.flatMap((c) => {
  const items = c.page
    ? (shelves[c.slug] ?? []).flatMap((s) =>
        s.items.map(({ name, also, href }) => ({ name, also, category: c.title, url: href ?? `${c.page}#${s.at}` })),
      )
    : (c.items ?? []).filter((name) => !name.startsWith("Other")).map((name) => ({ name, category: c.title }));
  return [{ name: c.title, url: c.page, also: c.text }, ...items];
});
