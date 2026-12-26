import type { ImageMetadata } from "astro";
import heroImage from "@/assets/hero-milas-2560.webp";

/**
 * Photography used across the site.
 *
 * Every photo is a file in src/assets/, so neither the preview nor the build waits for another website. Those in
 * src/assets/photos/ are from Unsplash (free for commercial use under the Unsplash License), cropped to 2400 x 1600 or to the shape of their frame;
 * README.md there lists where each came from. Photo.astro resizes and compresses them. To use Milas Global's own
 * photo, replace the file (same name) and update its alt text here.
 */
const files = import.meta.glob<{ default: ImageMetadata }>("../assets/photos/*.jpg", { eager: true });

function photo(name: string): ImageMetadata {
  const file = files[`../assets/photos/${name}.jpg`];
  if (!file) throw new Error(`No photo named "${name}" in src/assets/photos`);
  return file.default;
}

export type SiteImage = { src: ImageMetadata; alt: string };

export const images = {
  // Milas Global's hero background: ship at port at sunset, trade routes converging on India.
  hero: {
    src: heroImage,
    alt: "Container ship at a port at sunset, with trade routes on a world map converging on India",
  },
  about: { src: photo("about"), alt: "Warehouse with packed goods stacked on shelves and staged for dispatch" },
  markets: { src: photo("markets"), alt: "Lush green tea gardens on rolling hills in India" },
  partnership: { src: photo("partnership"), alt: "Business partners shaking hands after agreeing terms" },
  enquiry: { src: photo("enquiry"), alt: "Cargo ship being loaded at a port at dusk" },

  // Markets section: from Indian farms and workshops to ships bound for the world.
  harvest: { src: photo("harvest"), alt: "Women harvesting tea leaves in a green tea garden in India" },
  shipping: { src: photo("shipping"), alt: "Aerial view of a loaded container ship at sea" },
  supply: { src: photo("supply"), alt: "Sacks of grains and spices in a storehouse" },
  weaver: { src: photo("weaver"), alt: "Weaver working at a handloom in India" },

  agri: { src: photo("agri"), alt: "Rows of young crops growing in an agricultural field" },
  spices: { src: photo("spices"), alt: "Bowls of whole and ground Indian spices" },
  textiles: { src: photo("textiles"), alt: "Garments in natural fabrics hanging on a rail" },
  crafts: { src: photo("crafts"), alt: "Handmade ceramic cups and home decor pieces" },
  industrial: { src: photo("industrial"), alt: "Engineer working with industrial equipment in a factory" },
  components: { src: photo("components"), alt: "Machined steel gears, bearings and shafts piled together" },
  tea: { src: photo("tea"), alt: "Teapot and cup of freshly brewed tea" },
  food: { src: photo("food"), alt: "Fresh fruit and vegetables arranged in crates" },
  wellness: { src: photo("wellness"), alt: "Natural personal care and wellness products" },

  // Agricultural & Food page: one photo for each product group.
  rice: { src: photo("rice"), alt: "A mound of uncooked long-grain white rice on a wooden board" },
  grains: { src: photo("grains"), alt: "Close-up of whole golden wheat grains" },
  pulses: { src: photo("pulses"), alt: "Metal bowls of dried beans, chickpeas and other pulses" },
  packedFoods: { src: photo("packed-foods"), alt: "Jars of preserved foods and condiments on shop shelves" },

  // Imports into India: industrial raw materials.
  chemicals: { src: photo("chemicals"), alt: "A scoop of fine white industrial powder on a pile of powder" },
  minerals: { src: photo("minerals"), alt: "Rough lumps of metal-bearing ore with rust, copper and green colours" },
  metals: { src: photo("metals"), alt: "Rolls of steel coil lined up in a warehouse" },

  // Dried fruits and nuts: their own line of trade.
  driedFruits: { src: photo("dried-fruits"), alt: "Dried apricots, figs, nuts and other dried fruits on display" },

  // The six steps of an order: requirement, supplier, terms in writing, quality check (samples and shipping are above).
  drawing: { src: photo("drawing"), alt: "Two machined metal parts resting on their engineering drawings" },
  supplier: { src: photo("supplier"), alt: "Factory worker in India noting details beside large rolls of yarn" },
  signing: { src: photo("signing"), alt: "Person signing printed order papers at a desk" },
  inspection: { src: photo("inspection"), alt: "Hands measuring a metal part with a digital caliper" },

  // Ports, containers and storage: the heroes and trade sections of the inner pages.
  portNight: { src: photo("port-night"), alt: "Cranes unloading a container ship at a lit port in the evening" },
  portDusk: { src: photo("port-dusk"), alt: "Port cranes against a purple and gold sky at dusk" },
  portAerial: { src: photo("port-aerial"), alt: "Container ships at a large port at sunset, seen from above" },
  harbour: { src: photo("harbour"), alt: "Tugboat passing port cranes as the sun sets over the water" },
  containers: { src: photo("containers"), alt: "Wall of stacked shipping containers in many colours" },
  warehouse: { src: photo("warehouse"), alt: "Forklift between tall warehouse racks filled with goods" },
  bulkBags: { src: photo("bulk-bags"), alt: "Forklift carrying a pallet of bagged material inside a warehouse" },
  meeting: { src: photo("meeting"), alt: "People taking notes together at a wooden table" },
  paddy: { src: photo("paddy"), alt: "Path through a ripening rice field in golden evening light" },

  // Textiles & Apparel page.
  loomWhite: { src: photo("loom-white"), alt: "Power loom in a mill winding white woven cloth onto a wide roll" },
  loomColours: { src: photo("loom-colours"), alt: "Brightly coloured warp threads stretched on a loom" },
  fabricRolls: { src: photo("fabric-rolls"), alt: "Rolls of patterned and plain fabric stacked on a shelf" },
  foldedCloth: { src: photo("folded-cloth"), alt: "Folded lengths of green and blue fabric in a stack" },
  rawCotton: { src: photo("raw-cotton"), alt: "Bales of undyed cotton cloth stacked in a mill" },
  printedCloth: { src: photo("printed-cloth"), alt: "Printed fabrics in blue, cream and brown hanging in a row" },
  swatches: { src: photo("swatches"), alt: "Fabric swatch cards fanned out in many colours" },
  towels: { src: photo("towels"), alt: "Folded cotton towels stacked by colour on a shelf" },
  toteBags: { src: photo("tote-bags"), alt: "Plain cotton tote bags laid out on white cloth" },
  handLoom: { src: photo("hand-loom"), alt: "Hands checking newly woven white cloth on a wooden loom" },

  // Spices & Herbs page.
  spiceSacks: { src: photo("spice-sacks"), alt: "Open sacks of red and yellow ground spices at a market" },
  turmeric: { src: photo("turmeric"), alt: "Wooden spoon of ground turmeric beside dried turmeric fingers" },
  chillies: { src: photo("chillies"), alt: "Dried red chillies filling an open jute sack" },
  cumin: { src: photo("cumin"), alt: "Close-up of whole cumin seeds" },
  pepper: { src: photo("pepper"), alt: "Close-up of whole black peppercorns" },
  cardamom: { src: photo("cardamom"), alt: "Green cardamom pods on dark slate" },
  spiceBox: { src: photo("spice-box"), alt: "Round steel spice box holding seven spices and blends" },
  chilliPowder: { src: photo("chilli-powder"), alt: "Pot of chilli powder with dried chillies and a stone mortar" },
  turmericRoot: { src: photo("turmeric-root"), alt: "Turmeric as fresh root, dried fingers and ground powder" },
  chilliMarket: { src: photo("chilli-market"), alt: "White sacks of dried chillies at a market" },

  // Dried Fruits & Nuts and Tea, Coffee & Beverages. Item photos are shown small, so those files are smaller.
  coffeeSack: { src: photo("coffee-sack"), alt: "Open burlap sack full of unroasted coffee beans" },
  coffeeGreen: { src: photo("coffee-green"), alt: "Pale green unroasted coffee beans in a woven basket" },
  coffeeCherries: { src: photo("coffee-cherries"), alt: "Red coffee cherries on a leafy coffee plant" },
  coffeeSpoon: { src: photo("coffee-spoon"), alt: "Two spoons skimming the top of a cup of coffee at a tasting" },
  coffeeRoasted: { src: photo("coffee-roasted"), alt: "Dark roasted coffee beans in a printed burlap sack" },
  blackTea: { src: photo("black-tea"), alt: "Twisted dry black tea leaves seen from above" },
  teaSpoons: { src: photo("tea-spoons"), alt: "Silver spoons holding different loose leaf teas on white marble" },
  teaPicker: { src: photo("tea-picker"), alt: "Tea picker at work among waist-high tea bushes under shade trees" },
  cashews: { src: photo("cashews"), alt: "Whole raw cashew kernels spread out in a single layer" },
  cashewPile: { src: photo("cashew-pile"), alt: "Pile of pale whole cashew kernels on a wooden board" },
  cashewTree: { src: photo("cashew-tree"), alt: "Red cashew apple on the tree with the nut hanging below it" },
  almonds: { src: photo("almonds"), alt: "Shelled brown almonds seen from above" },
  raisins: { src: photo("raisins"), alt: "Pile of golden brown raisins on a white surface" },
  dates: { src: photo("dates"), alt: "Glossy dark brown dried dates piled together" },
  pistachios: { src: photo("pistachios"), alt: "Pistachios with their shells split open" },
  nutBowls: { src: photo("nut-bowls"), alt: "Small bowls in a row, each holding a different nut" },
  driedFruitHeap: { src: photo("dried-fruit-heap"), alt: "Heap of mixed dried fruits: figs, apricots, apple rings and berries" },
  makhana: { src: photo("makhana"), alt: "Popped white makhana, also called fox nuts, seen close up" },
  walnuts: { src: photo("walnuts"), alt: "Walnuts seen close up" },
  hazelnuts: { src: photo("hazelnuts"), alt: "Brown hazelnuts in their shells" },
  pecans: { src: photo("pecans"), alt: "Pecan nuts seen close up" },
  pineNuts: { src: photo("pine-nuts"), alt: "Pale pine nuts without their shells" },
  macadamias: { src: photo("macadamias"), alt: "Shelled macadamia nuts in a metal tray" },
  peanuts: { src: photo("peanuts"), alt: "Shelled peanuts, some split in half" },
  blackRaisins: { src: photo("black-raisins"), alt: "Small heap of black raisins on a white surface" },
  driedFigs: { src: photo("dried-figs"), alt: "Pale dried figs piled together" },
  driedApricots: { src: photo("dried-apricots"), alt: "Dried apricots seen close up" },
  prunes: { src: photo("prunes"), alt: "Black prunes in a white bowl" },
  driedCranberries: { src: photo("dried-cranberries"), alt: "Dark red dried cranberries" },
  gojiBerries: { src: photo("goji-berries"), alt: "Bright red dried goji berries" },
  bananaChips: { src: photo("banana-chips"), alt: "Yellow banana chips on a black surface" },
  mixedDriedFruit: { src: photo("mixed-dried-fruit"), alt: "Mixed dried fruit with kiwi, banana and papaya pieces" },
  groundCoffee: { src: photo("ground-coffee"), alt: "Ground coffee on a spoon beside roasted beans" },
  instantCoffee: { src: photo("instant-coffee"), alt: "Instant coffee granules in a glass jar" },
  greenTea: { src: photo("green-tea"), alt: "Flat dried green tea leaves seen close up" },
  teaBag: { src: photo("tea-bag"), alt: "A tea bag with a red tag" },
  hibiscusTea: { src: photo("hibiscus-tea"), alt: "A cup of red hibiscus tea among dried petals" },
  chamomile: { src: photo("chamomile"), alt: "Chamomile flowers against a dark background" },
  cocoaBeans: { src: photo("cocoa-beans"), alt: "Two hands full of dried cocoa beans" },
  snackMix: { src: photo("snack-mix"), alt: "Mixed nuts with raisins, cashews, walnuts and almonds" },
  nutCake: { src: photo("nut-cake"), alt: "Cut cake topped with sliced almonds and nuts" },
  cashewSweets: { src: photo("cashew-sweets"), alt: "Diamond-shaped cashew sweets with silver leaf, beside whole cashews" },
  granola: { src: photo("granola"), alt: "Bowl of granola with goji berries, seeds and nuts" },
  espresso: { src: photo("espresso"), alt: "Espresso running from a coffee machine" },
  teaTin: { src: photo("tea-tin"), alt: "Open tin of loose blended tea" },
  teaRoom: { src: photo("tea-room"), alt: "Teapot, cups and cakes on a tray beside a fire" },
  herbalPot: { src: photo("herbal-pot"), alt: "Glass teapot of herbal tea with dried flowers in front" },
  hotChocolate: { src: photo("hot-chocolate"), alt: "Mug of hot chocolate with marshmallows" },

  // Metals & Steel.
  steelPour: { src: photo("steel-pour"), alt: "Molten metal pouring from a furnace into a ladle" },
  steelBillet: { src: photo("steel-billet"), alt: "Ladle of molten steel being poured, with sparks flying" },
  steelCoils: { src: photo("steel-coils"), alt: "Bright steel coils lying side by side, tied with straps" },
  stainlessSheet: { src: photo("stainless-sheet"), alt: "Brushed stainless steel sheet seen close up" },
  galvanisedSheet: { src: photo("galvanised-sheet"), alt: "Corrugated galvanised steel sheet" },
  chequeredPlate: { src: photo("chequered-plate"), alt: "Steel plate with a raised diamond pattern" },
  rebar: { src: photo("rebar"), alt: "Ribbed steel reinforcing bars stacked in rows" },
  roundBars: { src: photo("round-bars"), alt: "Four smooth round metal bars of different diameters" },
  flatBars: { src: photo("flat-bars"), alt: "Loose pile of cut flat steel bars" },
  steelBeam: { src: photo("steel-beam"), alt: "Steel I-beams bolted together on a building site" },
  squareTubes: { src: photo("square-tubes"), alt: "Racks packed with square and rectangular steel tubes, seen from the end" },
  steelPipes: { src: photo("steel-pipes"), alt: "Open ends of large round steel pipes in a stack" },
  steelWire: { src: photo("steel-wire"), alt: "Coil of shiny steel wire on a stand" },
  wireRope: { src: photo("wire-rope"), alt: "Thick twisted steel wire ropes" },
  wireMesh: { src: photo("wire-mesh"), alt: "Woven metal mesh seen close up" },
  steelMill: { src: photo("steel-mill"), alt: "Long steelworks hall with coils and overhead lights" },
  steelRack: { src: photo("steel-rack"), alt: "Round and flat steel bars sorted on a tall storage rack" },
  steelWarehouse: { src: photo("steel-warehouse"), alt: "Steel tubes and sections on racks in a warehouse" },
  rebarWorker: { src: photo("rebar-worker"), alt: "Worker in a yellow helmet tying steel bars on a building site" },
  metalGrinder: { src: photo("metal-grinder"), alt: "Worker grinding a steel part, with sparks flying" },
  steelFrame: { src: photo("steel-frame"), alt: "Steel frame of a tall building with a crane above it" },
  pipeBundle: { src: photo("pipe-bundle"), alt: "Bundle of new steel pipes on a factory line" },

  // Industrial Chemicals & Materials.
  silicaFume: { src: photo("silica-fume"), alt: "Small heap of very fine dark grey powder" },
  whitePowder: { src: photo("white-powder"), alt: "Heap of white powder on a wooden table" },
  whiteGranules: { src: photo("white-granules"), alt: "Small white granules spread on a dark surface" },
  fineWhitePowder: { src: photo("fine-white-powder"), alt: "Bright white powder scattered on a white surface" },
  pigments: { src: photo("pigments"), alt: "Wooden trays of red, brown and yellow pigment powder" },
  colourPowder: { src: photo("colour-powder"), alt: "Brightly coloured powder in bands of pink, orange, green and blue" },
  blackPowder: { src: photo("black-powder"), alt: "Line of coarse black powder on a white surface" },
  saltCrystals: { src: photo("salt-crystals"), alt: "Large clear salt crystals" },
  washBeads: { src: photo("wash-beads"), alt: "White and blue detergent beads" },
  waterTreatment: { src: photo("water-treatment"), alt: "Round and rectangular tanks at a water treatment plant, seen from above" },
  paintPots: { src: photo("paint-pots"), alt: "Open pots of paint in many colours, one being stirred" },
  drumsRed: { src: photo("drums-red"), alt: "Red and cream steel drums stacked on their sides" },
  labFlasks: { src: photo("lab-flasks"), alt: "Laboratory flasks holding green, red and blue liquids" },
  chemicalPlant: { src: photo("chemical-plant"), alt: "Chemical plant with striped chimneys lit up at night" },
  concreteSite: { src: photo("concrete-site"), alt: "Builders standing on steel reinforcement for concrete columns" },
  glassFurnace: { src: photo("glass-furnace"), alt: "Glass worker at the mouth of a glowing furnace" },
  paintTin: { src: photo("paint-tin"), alt: "Open tin of dark blue paint with a brush in it" },
  labGlass: { src: photo("lab-glass"), alt: "Glass beakers and a pipette on a laboratory bench" },

  // Minerals & Ores.
  oreConveyor: { src: photo("ore-conveyor"), alt: "Conveyor throwing dark ore onto a stockpile in an open mine" },
  openPit: { src: photo("open-pit"), alt: "Terraced open-pit mine seen from above, with water at the bottom" },
  ironOre: { src: photo("iron-ore"), alt: "Heap of rough red iron-rich rock lumps" },
  bauxite: { src: photo("bauxite"), alt: "Red gravel with small rounded pebbles, like bauxite" },
  copperOre: { src: photo("copper-ore"), alt: "Rock face with green copper minerals and rust" },
  quartz: { src: photo("quartz"), alt: "Clear quartz crystals growing in rock" },
  silicaSand: { src: photo("silica-sand"), alt: "Fine white sand in soft ripples" },
  feldspar: { src: photo("feldspar"), alt: "Pale feldspar vein in a red open pit, with two trucks beside it" },
  mica: { src: photo("mica"), alt: "Curved sheets of mica in a piece of rock" },
  limestone: { src: photo("limestone"), alt: "Pale limestone quarry with heaps of broken stone" },
  marbleBlocks: { src: photo("marble-blocks"), alt: "Marble quarry cut into large square steps" },
  crushedStone: { src: photo("crushed-stone"), alt: "Brown and grey crushed stone, sorted side by side" },
  mineralSamples: { src: photo("mineral-samples"), alt: "Mineral samples in many colors laid out on a white table" },
  oreTruck: { src: photo("ore-truck"), alt: "Yellow excavator loading a mining truck" },
  bulkCarrier: { src: photo("bulk-carrier"), alt: "Two bulk cargo ships with deck cranes, side by side at sea" },
  stockpile: { src: photo("stockpile"), alt: "Conveyor dropping crushed stone onto a pile" },
  marbleLoader: { src: photo("marble-loader"), alt: "Yellow wheel loader in front of a marble quarry wall" },

  // Home Décor & Handicrafts.
  potteryShelves: { src: photo("pottery-shelves"), alt: "Handmade vases and stacked bowls on wooden shelves" },
  ceramicCups: { src: photo("ceramic-cups"), alt: "Shelves of handmade ceramic cups and bowls in many colors" },
  blueBowl: { src: photo("blue-bowl"), alt: "Handmade bowl with a wavy rim and blue spots" },
  terracottaPots: { src: photo("terracotta-pots"), alt: "Plain terracotta pots seen from above" },
  clayVases: { src: photo("clay-vases"), alt: "Group of unglazed clay vases with narrow necks" },
  colouredGlass: { src: photo("coloured-glass"), alt: "Red, green and blue glass bottles in a row" },
  brassware: { src: photo("brassware"), alt: "Polished brass containers with ribbed lids" },
  copperware: { src: photo("copperware"), alt: "Old copper vessels and fittings piled together" },
  lanterns: { src: photo("lanterns"), alt: "Two metal lanterns with candles inside" },
  marbleInlay: { src: photo("marble-inlay"), alt: "Shelves of white marble plates and boxes with colored stone inlay" },
  carvedWood: { src: photo("carved-wood"), alt: "Wooden panel carved with a flower and a patterned border" },
  woodenBowls: { src: photo("wooden-bowls"), alt: "Turned wooden bowls and plates" },
  nestingTables: { src: photo("nesting-tables"), alt: "Three wooden tables that fit inside each other" },
  framedMirrors: { src: photo("framed-mirrors"), alt: "Small mirrors in metal and wooden frames on a white wall" },
  baskets: { src: photo("baskets"), alt: "Wicker baskets of many shapes hung on a wall" },
  rugs: { src: photo("rugs"), alt: "Folded patterned rugs in red, blue and orange" },
  embroideredCushion: { src: photo("embroidered-cushion"), alt: "Blue cushion embroidered with small bright stars" },
  macrame: { src: photo("macrame"), alt: "Knotted cotton wall hanging on a wooden rod" },
  potterHands: { src: photo("potter-hands"), alt: "Hands shaping a clay pot on a wheel" },
  potterWheel: { src: photo("potter-wheel"), alt: "Potter’s wheel and tools seen from above" },
  woodCarver: { src: photo("wood-carver"), alt: "Hand cutting a pattern into wood with a chisel" },
  carvingTools: { src: photo("carving-tools"), alt: "Wood carver at a bench with a long row of chisels" },
  glassVases: { src: photo("glass-vases"), alt: "Glass vases with bright mixed colors" },
  decorShop: { src: photo("decor-shop"), alt: "Home décor shop with bowls and vases on dark shelves" },
  hotelLobby: { src: photo("hotel-lobby"), alt: "Hotel lobby with lamps, seating and tall curtains" },
  plainCarton: { src: photo("plain-carton"), alt: "Plain closed cardboard box" },
  fragileBox: { src: photo("fragile-box"), alt: "Cardboard box sealed with red and white fragile tape" },
} satisfies Record<string, SiteImage>;
