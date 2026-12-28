import type { Faq } from "../faqs";
import { images } from "../images";
import type { Item } from "../items";

/** Industrial & Engineering Goods: the items and questions of /categories/industrial-engineering. */
export const fixingItems: Item[] = [
  { name: "Hex bolts and nuts", image: images.hexBolts, note: "Thread, length, strength class and coating." },
  { name: "Machine screws", image: images.machineScrews, note: "Head shape, drive, thread and length." },
  { name: "Mixed fasteners", image: images.mixedFixings, note: "One list with a size and count on each line." },
  { name: "Hinges and door hardware", image: images.doorHinge, note: "Size, load, finish and hand." },
];

export const motionItems: Item[] = [
  { name: "Ball bearings", image: images.ballBearings, note: "Bearing number, seals and clearance." },
  { name: "Roller bearings", image: images.rollerBearing, note: "Bearing number, or bore, width and outer size." },
  { name: "Springs", image: images.coilSpring, note: "Wire size, free length, coils and load." },
  { name: "Gears and racks", image: images.gearRack, note: "Module, number of teeth, face width and material." },
];

export const flowItems: Item[] = [
  { name: "Industrial valves", image: images.pipeValves, note: "Type, size, pressure, and what flows through it." },
  { name: "Pipe elbows and fittings", image: images.pipeElbows, note: "Size, wall, material and the type of end." },
  { name: "Flanges", image: images.blueFlanges, note: "Standard, size, pressure class and face." },
  { name: "Pumps and electric motors", image: images.pumpMotors, note: "Flow and head, or power, speed and voltage." },
];

export const toolItems: Item[] = [
  { name: "Spanners and hand tools", image: images.spanners, note: "Sizes, set or single, and the finish." },
  { name: "Drill bits and cutting tools", image: images.drillBit, note: "Diameter, material to cut, and coating." },
  { name: "Measuring tools", image: images.caliper, note: "Range, smallest reading, and calibration papers." },
];

export const madeItems: Item[] = [
  { name: "CNC machined parts", image: images.turnedShaft, note: "Drawing, material, tolerance and quantity." },
  { name: "Metal castings", image: images.foundryLadle, note: "Drawing, metal, weight, and faces to machine." },
  { name: "Forged parts", image: images.anvil, note: "Drawing, steel grade and heat treatment." },
  { name: "Welded fabrications", image: images.welding, note: "Drawing, weld type, paint or galvanising." },
];

export const engineeringFaqs: Faq[] = [
  { q: "Does Milas Global run its own machine shop?", a: "No. We are a trade company. We look for a workshop, foundry or stockist whose machines suit your part, and manage the order between them and you." },
  { q: "Can Milas Global keep my engineering drawing confidential?", a: "Yes. Product details are kept confidential. A supplier sees only what is needed to quote and make the part, and you can remove your company name from the drawing before you send it." },
  { q: "Do you bring engineering goods into India too?", a: "Yes. We import components, tools and machinery parts for buyers in India, supply Indian-made goods abroad, and source from one country for a buyer in another." },
  { q: "Can one order hold standard parts and parts made to drawing?", a: "Yes. Standard parts are bought by size and standard, and made parts by drawing, so they come from different suppliers. One person at Milas Global follows both lists for you." },
  { q: "What if I have a worn part but no drawing?", a: "Send clear photos with a ruler in view, the main sizes, the machine it came from and any number stamped on it. A supplier may need the part itself to measure it and make a drawing." },
  { q: "Is a casting or a forging stronger?", a: "For the same metal, a forging usually takes shock and repeated load better, so it suits shafts and axles. A casting can take shapes a forging cannot, such as housings with hollow sections." },
  { q: "Which file should I send for a CNC machined part?", a: "A PDF drawing with sizes, tolerances and material, plus a 3D file such as STEP if you have one. The drawing decides what is accepted, so keep the two at the same revision." },
  { q: "Why do tight tolerances raise the price of a part?", a: "They need slower cuts, extra passes and more measuring, and more parts are rejected. Ask for a tight tolerance only on faces that fit or move against another part." },
  { q: "What is a first article inspection?", a: "The first finished part is measured against every size on the drawing, and the results are written down. You approve it before the rest are made, which stops one mistake being repeated through the batch." },
  { q: "How are steel parts kept from rusting at sea?", a: "They are cleaned and dried, then oiled or wrapped in VCI paper or film, which gives off a vapour that protects bare metal. The wrap has to go on soon after the parts are made." },
];
