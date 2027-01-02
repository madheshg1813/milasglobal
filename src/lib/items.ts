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
  { name: "Cashew nuts", image: images.cashews, note: "Whole, split or pieces, and the kernel size.", href: "/categories/dried-fruits-nuts/cashew-nuts" },
  { name: "Almonds", href: "/categories/dried-fruits-nuts/almonds", image: images.almonds, note: "In shell or shelled, with the size." },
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
  { name: "Raisins", image: images.raisins, note: "Golden or brown, berry size, seedless or not.", href: "/categories/dried-fruits-nuts/raisins" },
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
  { name: "Green coffee beans", image: images.coffeeGreen, note: "Arabica or Robusta, grade and process", href: "/categories/tea-coffee/coffee-beans" },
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

/** Steel is asked for by shape first, so the metals page sorts its items that way. */
export const flatMetalItems: Item[] = [
  { name: "Pig iron and cast iron", image: images.steelPour, note: "Carbon, silicon and phosphorus limits, and the piece weight." },
  { name: "Steel billets", image: images.billetLine, note: "Cast from molten steel. Grade, section, length and heat analysis.", href: "/categories/metals-steel/steel-billets" },
  { name: "Steel coils", image: images.steelCoils, note: "Hot or cold rolled, thickness, width and coil weight." },
  { name: "Stainless steel sheet", image: images.stainlessSheet, note: "Grade such as 304 or 316, thickness and surface finish." },
  { name: "Galvanised steel sheet", image: images.galvanisedSheet, note: "Flat or corrugated, thickness and zinc coating." },
  { name: "Steel plate", image: images.chequeredPlate, note: "Plain or chequered, thickness, size and grade." },
];

export const longMetalItems: Item[] = [
  { name: "TMT bars (rebar)", image: images.rebar, note: "Grade, diameter, and straight lengths or bent." },
  { name: "Round bars", image: images.roundBars, note: "Diameter, tolerance, and bright or black finish." },
  { name: "Flat bars", image: images.flatBars, note: "Width, thickness, length and edge." },
  { name: "Beams, angles and channels", image: images.steelBeam, note: "Section size, weight per metre and length." },
  { name: "Square and rectangular tubes", image: images.squareTubes, note: "Outside size, wall thickness and coating." },
  { name: "Steel pipes", image: images.steelPipes, note: "Seamless or welded, diameter, wall and end finish." },
];

export const wireMetalItems: Item[] = [
  { name: "Steel wire and wire rod", image: images.steelWire, note: "Diameter, carbon content, bare or galvanised." },
  { name: "Steel wire rope", image: images.wireRope, note: "Construction, diameter, core and breaking load." },
  { name: "Wire mesh", image: images.wireMesh, note: "Opening, wire thickness, woven or welded." },
];

/** `formula` is the chemical formula, which buyers use to tell similar names apart. */
export const chemicalItems: (Item & { formula: string })[] = [
  { formula: "SiO₂", name: "Microsilica (silica fume)", image: images.silicaFume, note: "Silica content, and densified or undensified.", href: "/categories/industrial-chemicals/microsilica" },
  { formula: "Na₂CO₃", name: "Soda ash", image: images.chemicals, note: "Light or dense, purity and chloride limit." },
  { formula: "NaOH", name: "Caustic soda", image: images.whiteGranules, note: "Flakes, pearls or solution, and the strength." },
  { formula: "CaCO₃", name: "Calcium carbonate", image: images.whitePowder, note: "Ground or precipitated, particle size, whiteness." },
  { formula: "TiO₂", name: "Titanium dioxide", image: images.fineWhitePowder, note: "Rutile or anatase, and the use." },
  { formula: "Fe₂O₃", name: "Iron oxide pigments", image: images.pigments, note: "Shade, tinting strength and fineness." },
  { formula: "C", name: "Activated carbon", image: images.blackPowder, note: "Powder or granules, mesh and iodine number." },
  { formula: "NaCl", name: "Industrial salt", image: images.saltCrystals, note: "Purity, crystal size, moisture, washed or refined." },
];

export const chemicalUseItems: Item[] = [
  { name: "Dyes and colourants", image: images.colourPowder, note: "Dye class, colour index number and fibre." },
  { name: "Detergent chemicals", image: images.washBeads, note: "Active content, and powder, bead or liquid." },
  { name: "Water treatment chemicals", image: images.waterTreatment, note: "The water you treat and the result you need." },
  { name: "Paint and coating materials", image: images.paintPots, note: "Resin or additive type, solids and viscosity." },
  { name: "Solvents and liquids in drums", image: images.drumsRed, note: "Purity, water content and drum type." },
  { name: "Specialty chemicals", image: images.labFlasks, note: "CAS number, grade and end use." },
];

/** `use` is what most buyers want the mineral for. */
export const oreItems: (Item & { use: string })[] = [
  { use: "Iron and steel", name: "Iron ore", image: images.ironOre, note: "Lumps, fines or pellets, iron content and moisture." },
  { use: "Alumina and aluminium", name: "Bauxite", image: images.bauxite, note: "Metallurgical, refractory or cement grade, and the alumina content." },
  { use: "Copper smelting", name: "Copper ore", image: images.copperOre, note: "Ore or concentrate, copper content and other metals present." },
];

export const glassMineralItems: (Item & { use: string })[] = [
  { use: "Glass and silicon", name: "Quartz", image: images.quartz, note: "Lumps, grains or powder, silica content and colour." },
  { use: "Glass and foundries", name: "Silica sand", image: images.silicaSand, note: "Silica and iron content, sieve size, washed or dried." },
  { use: "Glass and ceramics", name: "Feldspar", image: images.feldspar, note: "Potash or soda type, lumps or powder." },
  { use: "Insulation and fillers", name: "Mica", image: images.mica, note: "Sheet, flakes or ground, with the mesh size." },
];

export const stoneItems: (Item & { use: string })[] = [
  { use: "Cement, lime and steel", name: "Limestone", image: images.limestone, note: "Calcium carbonate content, and the lump size." },
  { use: "Slabs, tiles and carving", name: "Marble blocks", image: images.marbleBlocks, note: "Colour, block size, and natural or squared faces." },
  { use: "Concrete and roads", name: "Crushed stone", image: images.crushedStone, note: "Rock type, size range and strength test." },
];

/** Four shelves of four on the home décor page. */
export const clayItems: Item[] = [
  { name: "Ceramic cups and bowls", image: images.ceramicCups, note: "Size, glaze, and for food or display." },
  { name: "Terracotta pots", image: images.terracottaPots, note: "Diameter, drain hole, plain or painted." },
  { name: "Decorative vases", image: images.clayVases, note: "Height, shape, and glazed or raw." },
  { name: "Coloured glassware", image: images.colouredGlass, note: "Blown or moulded, colour and size." },
];

export const metalwareItems: Item[] = [
  { name: "Brassware", image: images.brassware, note: "Solid or plated, polish or antique finish.", href: "/categories/home-decor-handicrafts/brass-decor" },
  { name: "Copperware", image: images.copperware, note: "Gauge, lining, and plain or hammered." },
  { name: "Lanterns and candle holders", image: images.lanterns, note: "Metal, glass type, height and finish." },
  { name: "Marble inlay pieces", image: images.marbleInlay, note: "Plates, boxes or table tops, and pattern." },
];

export const woodItems: Item[] = [
  { name: "Carved wood panels", image: images.carvedWood, note: "Timber, panel size, depth and polish." },
  { name: "Wooden bowls and plates", image: images.woodenBowls, note: "Timber, diameter and food-safe oil." },
  { name: "Small wooden furniture", image: images.nestingTables, note: "Drawing or photo, timber and joints." },
  { name: "Mirrors and frames", image: images.framedMirrors, note: "Frame material, glass size and fixings." },
];

export const wovenItems: Item[] = [
  { name: "Cane and bamboo baskets", image: images.baskets, note: "Fibre, size, handles and lining." },
  { name: "Rugs and durries", image: images.rugs, note: "Wool or cotton, weave, size and backing." },
  { name: "Cushion covers", image: images.embroideredCushion, note: "Fabric, embroidery, size and closure." },
  { name: "Macramé wall hangings", image: images.macrame, note: "Cord, width, length and rod." },
];
