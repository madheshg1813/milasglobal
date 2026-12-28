import type { Faq } from "../faqs";
import { images } from "../images";
import type { Item } from "../items";

/** Fresh Produce: the items and questions of /categories/fresh-produce. */
export const fruitItems: Item[] = [
  { name: "Mangoes", image: images.mangoes, note: "Variety, weight of each fruit, and ripeness on arrival." },
  { name: "Bananas", image: images.greenBananas, note: "Shipped green. Finger length and box weight." },
  { name: "Grapes", image: images.greenGrapes, note: "Colour, seedless or not, berry size and sugar level." },
  { name: "Pomegranates", image: images.pomegranate, note: "Fruit weight, skin colour, count in a box." },
  { name: "Papayas", image: images.papayas, note: "Variety, weight, and how much colour at packing." },
  { name: "Lemons and limes", image: images.limes, note: "Size, colour, seedless or not." },
  { name: "Fresh coconuts", image: images.coconuts, note: "Green or brown, with husk or trimmed, and weight." },
  { name: "Watermelons", image: images.watermelons, note: "Weight range, seedless or not, bins or cartons." },
];

export const vegetableItems: Item[] = [
  { name: "Onions", image: images.redOnions, note: "Red, white or yellow, size in millimetres, bag weight." },
  { name: "Potatoes", image: images.potatoes, note: "Table or processing type, and the size range." },
  { name: "Okra", image: images.okra, note: "Pod length, colour, and air or sea freight." },
  { name: "Green chillies", image: images.greenChilli, note: "Variety, length, heat, and stem on or off." },
  { name: "Ginger", image: images.freshGinger, note: "Piece weight, washed or not, skin dry." },
  { name: "Garlic", image: images.garlic, note: "Bulb size in millimetres, white or purple." },
  { name: "Tomatoes", image: images.tomatoes, note: "Type, size, and colour stage at packing." },
  { name: "Carrots", image: images.carrots, note: "Length, washed or not, tops on or off." },
];

export const produceFaqs: Faq[] = [
  { q: "Does Milas Global have farms of its own?", a: "No. The fruit and vegetables come from growers and packhouses that we find for each order. We give them your size, colour and packing rules, and follow the lot until it is loaded." },
  { q: "Can Milas Global bring fresh fruit into India?", a: "Yes, where India allows that fruit from that country. Fresh produce moves both ways for us, and we also supply buyers in one country with crops grown in another." },
  { q: "How early should I contact Milas Global about a crop?", a: "Before the harvest, if you can. A good packhouse plans its season in advance. Send the product, the weeks you need it, the quantity per week and the destination." },
  { q: "Will Milas Global tell me if my crop is out of season?", a: "Yes. We say so and give you the choices: wait for the next harvest, take another variety, or look at a country where the crop is being picked now." },
  { q: "At what temperature should mangoes be shipped?", a: "About 13°C, where they usually keep for two to three weeks. Colder air damages the fruit, although the harm may only show once it warms up again. Some varieties need a slightly different setting." },
  { q: "Can different fruits share one refrigerated container?", a: "Only if they like the same temperature and humidity, and do not harm each other. Ripening fruit gives off ethylene, a gas that ages nearby produce, and onions can pass on their smell." },
  { q: "What is a phytosanitary certificate?", a: "A paper from the plant health office of the exporting country. It says that the produce was inspected and meets the pest rules of the country it is going to. Most fresh produce needs one for the European Union." },
  { q: "Which fruits need no phytosanitary certificate in the EU?", a: "Pineapples, coconuts, durians, bananas and dates are exempt. Other rules, such as residue limits and labels, still apply to them. Lists change, so ask your customs broker before each season." },
  { q: "Why is fresh produce turned back at the border?", a: "In Europe, pesticide residue above the legal limit is a main reason. If no limit has been set for a substance, a default of 0.01 mg per kilogram applies, so ask for a residue test before the lot leaves." },
  { q: "Is it better to send fresh vegetables by air or by sea?", a: "It depends on how long they keep. Okra lasts 7 to 10 days, so it often flies. Dry onions can last months and go by sea. Air costs much more per kilogram, so check that your price allows it." },
];
