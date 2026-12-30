import type { Faq } from "../faqs";
import { images } from "../images";
import type { Item } from "../items";

/** Coffee Beans: the forms and questions of /categories/tea-coffee/coffee-beans. */
export const coffeeItems: Item[] = [
  { name: "Washed Arabica", image: images.coffeeGreen, note: "Fruit taken off before drying. A clean, bright cup for filter and single origin." },
  { name: "Natural Arabica", image: images.coffeeDrying, note: "Dried inside the fruit. Fuller and sweeter, good in a blend." },
  { name: "Washed Robusta", image: images.coffeeSack, note: "Smoother than most Robusta, with the crema an espresso blend needs." },
  { name: "Natural Robusta", image: images.dryingPatio, note: "Heavy body at a lower cost, for blends, instant and milk coffee." },
  { name: "Small specialty lots", image: images.cherryHand, note: "One estate or one picking. Ask for the cupping notes with the sample." },
  { name: "Roasted beans", image: images.coffeeRoasted, note: "Roasted to your level and packed for shops or cafés. Agree the roast date." },
];

export const coffeeFaqs: Faq[] = [
  { q: "Does Milas Global own a coffee estate or a roastery?", a: "No. We buy from growers, curers and roasters who suit your order. That leaves us free to compare several, and to tell you who grew and who processed the lot." },
  { q: "Can Milas Global arrange coffee samples before I order?", a: "Yes. Tell us the coffee and where to send it. The sample is kept as the reference, so the lot that ships is checked against the beans you tasted." },
  { q: "Will Milas Global import coffee beans into India for me?", a: "We can. Import duty, plant quarantine and food safety rules apply to beans entering India, so tell us the origin and whether they are green or roasted before we quote." },
  { q: "How will Milas Global describe my coffee in the offer?", a: "By species, process, grade, screen size, moisture, crop year, bag and port. Words like “fine” or “export quality” do not appear without a number beside them." },
  { q: "How many bags of green coffee fit in a 20 ft container?", a: "Usually 275 to 320 bags of 60 kilograms, which is 16.5 to 19.2 tonnes. The number changes with the size of the bag, the liner and the weight limit on your roads." },
  { q: "How much green coffee do I need for 100 kg roasted?", a: "About 118 kilograms for a medium roast, because the beans lose around 15 percent of their weight. A light roast needs less and a dark roast needs about 125 kilograms." },
  { q: "Is Arabica always better than Robusta?", a: "No. Arabica has more aroma and less bitterness. Robusta brings body, crema and more caffeine, so many espresso and instant coffees are built on it. A good lot of either beats a poor lot of the other." },
  { q: "What is a quaker in a batch of coffee?", a: "An unripe bean that stays pale after roasting and tastes of paper or dry nuts. You cannot see it easily in green coffee, so roast a small sample and count them." },
  { q: "Should green coffee travel in lined bags?", a: "A sealed liner inside the sack keeps damp and smells out on a long voyage. It also keeps moisture in, so the coffee must be properly dry before the bag is closed." },
  { q: "How long do green coffee beans keep?", a: "Many roasters aim to use them within a year of harvest. They fade slowly in a cool, dry and dark store, and much faster in heat or damp. Ask for the crop year on every offer." },
];
