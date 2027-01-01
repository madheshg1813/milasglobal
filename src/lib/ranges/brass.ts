import type { Faq } from "../faqs";
import { images } from "../images";
import type { Item } from "../items";

/** Brass decor: the pieces and questions of /categories/home-decor-handicrafts/brass-decor. */
export const brassItems: Item[] = [
  { name: "Brass vases", image: images.lilyVase, note: "Height, neck width, and whether it must hold water." },
  { name: "Candle holders", image: images.brassCandles, note: "Candle size, single or in sets of different heights." },
  { name: "Diyas and oil lamps", image: images.brassDiya, note: "Number of wicks, base width and weight." },
  { name: "Statues and figurines", image: images.brassGanesha, note: "Height, solid or hollow cast, bright or dark." },
  { name: "Bowls and urlis", image: images.engravedPot, note: "Diameter, rim pattern, for flowers or for food." },
  { name: "Trays and thalis", image: images.brassThali, note: "Diameter, edge, and the lining if food touches it." },
  { name: "Pots and ewers", image: images.brassCoffeePot, note: "Capacity, pattern, for use or only for show." },
  { name: "Knockers and door pulls", image: images.lionKnocker, note: "Fixing holes, door thickness and finish." },
];

export const brassFaqs: Faq[] = [
  { q: "Does Milas Global make its own brass decor?", a: "No. We work with foundries and finishing workshops, and choose one that already makes your kind of piece. You deal with us from the first photo to the packed carton." },
  { q: "Can Milas Global copy a brass piece from my photo or drawing?", a: "Send it with the height, width and target weight. A maker tells us whether it can be cast, and you approve a sample first. The design has to be yours, or one you have permission to use." },
  { q: "Will Milas Global source brassware from countries other than India?", a: "Yes. Many brass orders suit Indian workshops, but if the style or finish you want is made elsewhere, we look there. We also bring brass decor into India for shops and hotels." },
  { q: "What should I send Milas Global for a brass decor quote?", a: "A photo, the size, solid or plated, the finish, the quantity of each design and the delivery port. If you know the weight of the piece, add it, because metal is a large part of the cost." },
  { q: "What is brass made of?", a: "Copper and zinc. Yellow brass is about two thirds copper and one third zinc. More copper makes the colour warmer and redder, and more zinc makes it paler. Bronze is different: it uses tin." },
  { q: "How can I tell solid brass from brass plated decor?", a: "Hold a magnet to it. Solid brass does not pull a magnet, so a strong pull means steel or iron under a thin layer. Plated zinc or aluminium will pass that test, so check the weight and a hidden scratch too." },
  { q: "Does brass decor tarnish?", a: "Yes, bare brass turns brown over time as it meets air and moisture. Lacquer holds that back until it chips or wears. Some buyers leave brass bare on purpose, because they want the darker look." },
  { q: "How do you clean brass without damaging it?", a: "Dust it, wash it with mild soap and warm water, and dry it well. Solid bare brass can take a brass polish after a small test. Keep polish away from plated pieces, where it can wear through the layer." },
  { q: "Is brass decor safe for food?", a: "Treat decor as decor unless it was ordered for food. Brass can contain lead, and acidic food attacks the metal. For serving pieces, ask for a food-safe lining and a test that matches your country’s rules." },
  { q: "Which Indian city is known for brass decor?", a: "Moradabad in Uttar Pradesh, often called Peetal Nagri, the brass city. Different workshops there cast, engrave and polish, so one piece can pass through several pairs of hands." },
];
