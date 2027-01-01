import type { Faq } from "../faqs";
import { images } from "../images";
import type { Item } from "../items";

/** Cotton fabric: the cloths and questions of /categories/textiles-apparel/cotton-fabric. */
export const cottonItems: (Item & { use: string })[] = [
  { name: "Poplin and cambric", image: images.poplinFolds, use: "Shirts, dresses, linings", note: "Plain weave, smooth and firm. Give the yarn count." },
  { name: "Cotton sheeting", image: images.cottonSheets, use: "Bed linen, hospital linen", note: "Plain and wide. Give the finished width first." },
  { name: "Cotton sateen", image: images.creamCloth, use: "Bedding, curtains, linings", note: "Long floats give a soft shine. Ask about snagging." },
  { name: "Twill and drill", image: images.greyTwill, use: "Workwear, trousers, aprons", note: "Diagonal rib. Say how often it will be washed." },
  { name: "Denim", image: images.denimCloth, use: "Jeans, jackets, bags", note: "Dyed warp, white weft. Say rigid or with stretch." },
  { name: "Canvas and duck", image: images.plainCanvas, use: "Bags, covers, shoes", note: "Heavy plain weave. Say if it must keep out water." },
  { name: "Checks and stripes", image: images.checkedCloth, use: "Shirts, table linen, furnishing", note: "Yarn is dyed before weaving. Send the repeat size." },
  { name: "Printed cotton", image: images.printedCloth, use: "Dresses, quilting, cushions", note: "Send artwork, number of colours and the base cloth." },
];

export const cottonFaqs: Faq[] = [
  { q: "Does Milas Global own a cotton mill?", a: "No. Mills spin and weave, and process houses bleach, dye and print. We find the right ones for your cloth, stay in touch with them for you and check the rolls against the agreed sample." },
  { q: "Can Milas Global send cotton fabric samples before a bulk order?", a: "Yes, samples come before any bulk order. For a dyed shade you approve a small dyed piece first. For a print you approve a strike-off. The mill then works from the piece you signed." },
  { q: "Does Milas Global import cotton fabric into India as well?", a: "Yes. Garment makers and brands in India can ask us for cloth that is woven or finished abroad, in the same way that overseas buyers ask us for Indian cotton." },
  { q: "What does Milas Global need to price cotton cloth by the metre?", a: "The weave, GSM, usable width, colour or print, metres for each colour and the port. If you have the yarn count and the threads per inch, send those too. A cutting of the cloth can replace most of it." },
  { q: "What does a cotton fabric construction such as 40 x 40 / 133 x 72 mean?", a: "The first pair is the yarn count, warp then weft. A higher number is a finer yarn. The second pair is the number of threads in an inch, warp then weft. Width and GSM complete the description." },
  { q: "How much does cotton fabric shrink?", a: "It depends on the cloth and finish. Untreated cotton can lose as much as 10 percent in the first wash. Pre-shrunk, or sanforized, cloth loses far less. Write your limit for length and width into the order." },
  { q: "How many metres of cotton fabric are in a kilogram?", a: "Divide 1,000 by the GSM multiplied by the width in metres. At 120 GSM and 1.5 metres wide, one kilogram is about 5.6 metres. At 300 GSM it is about 2.2 metres." },
  { q: "What is mercerised cotton?", a: "Cotton that was held under tension in caustic soda and then neutralised. The fibres swell for good. The cloth gains lustre and strength, and takes dye more deeply." },
  { q: "Are azo dyes allowed in cotton fabric for Europe?", a: "Many are. The European Union bans those that can release certain aromatic amines above 30 milligrams per kilogram in textiles that touch the skin. Ask for a laboratory report on your own colours." },
  { q: "Why do two dye lots of the same cotton look different?", a: "Each dye bath is a little different. Ask for the lot number on every roll, set how much difference you accept, and cut one garment from one lot. Compare shades in daylight, not under shop lights." },
];
