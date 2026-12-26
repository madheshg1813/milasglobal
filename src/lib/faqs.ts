/**
 * The questions on each service page: four about the company, then six about the service. No question or answer is
 * used on two pages. Company facts come only from docs/BRAND.md; general trade facts from the sources listed in
 * docs/service-research.md. Open owner questions (MOQ, payment terms, certifications) are not answered here.
 */
export type Faq = { q: string; a: string };

export const exportFaqs: Faq[] = [
  { q: "Is Milas Global a manufacturer or a trading company?", a: "Milas Global Import & Export LLP is an international trade company headquartered in India. We work with manufacturers, producers and artisans, and supply their goods to buyers abroad." },
  { q: "Who will I deal with during an export order?", a: "You have one point of contact at Milas Global, who manages the suppliers, the samples and the paperwork from enquiry to dispatch." },
  { q: "Will Milas Global keep my product idea and pricing private?", a: "Yes. Product, pricing and supplier details are kept confidential." },
  { q: "What kind of buyers does Milas Global export to?", a: "Our export service is for importers, distributors, wholesalers, retail chains, private-label brands, procurement teams, and hospitality and food service businesses." },
  { q: "What if my product is not in your export categories?", a: "Ask anyway. We have no fixed catalogue: we start from your product, specification and quantity, then look for a supplier." },
  { q: "Can I check a sample before the full export order?", a: "Yes, where the product needs one. The sample is arranged for you to review, and the approved version becomes the reference for the order." },
  { q: "Can the goods be packed under my own label?", a: "Tell us the label and packing you need when you enquire. Packaging is part of the specification we agree in writing before the order starts." },
  { q: "Do I need a certificate of origin for goods from India?", a: "You may. Customs in your country, your bank or a trade agreement can ask for one. Check with your customs broker and tell us before the order is confirmed, so it is planned with the other papers." },
  { q: "Can you export fresh fruit and vegetables from India?", a: "Fresh produce can be sourced, subject to the season and to the import rules of the destination country. Share both the product and the country when you enquire." },
  { q: "What if no supplier in India has the product I want?", a: "We look for it in other countries and supply it to yours. That is our global sourcing service." },
];

export const importFaqs: Faq[] = [
  { q: "Where in India is Milas Global based?", a: "Our office is at 6-3-193/3, Pillar No. 308, Airport Road, Shivrampally, Rajendranagar, RR District 500052." },
  { q: "Who runs Milas Global?", a: "Milas Global was co-founded by Shahzad Ahmed, Mohammed Faisal and Sameer Ahmed. You can read more on the About page." },
  { q: "Does Milas Global sell the goods it imports?", a: "Yes. We import goods into India, and sell and distribute them to distributors and buyers here." },
  { q: "How soon will Milas Global answer my import enquiry?", a: "We typically reply within 1 to 2 business days." },
  { q: "Can I ask for an imported material you do not list?", a: "Yes. The materials on this page are the categories we already import. Send the name, grade and quantity of anything else, and we will look at sourcing it." },
  { q: "Which places in India can imported goods be supplied to?", a: "We supply distributors and buyers across the country. Give us the delivery place in your enquiry, because it affects the port, the transport and the price." },
  { q: "What is a bill of entry?", a: "It is the declaration filed with Indian customs for goods arriving from abroad. Customs uses it, with the invoice and transport document, to assess duty and release the goods." },
  { q: "Does every import into India need a licence?", a: "No. It depends on the product's ITC (HS) code. Many goods are free to import, while restricted goods need permission from the Directorate General of Foreign Trade first." },
  { q: "What should a steel or mineral enquiry include?", a: "For steel, give the grade, size, finish and quantity. For ores and minerals, give the purity or chemical composition, particle size, moisture limit and quantity." },
  { q: "Why can the landed cost differ from the supplier's price?", a: "The supplier's price may leave out freight, insurance, customs duty, taxes, port charges and transport in India. Compare offers on the cost at your own site." },
];

export const globalFaqs: Faq[] = [
  { q: "Is Milas Global only an exporter of Indian goods?", a: "No. We are headquartered in India and look there first, but we also source from other countries for buyers abroad, and import goods into India." },
  { q: "Which parts of the world does Milas Global serve?", a: "We work with enquiries from buyers anywhere, including North America, Europe and the UK, East Asia, the Middle East and GCC, Africa, Southeast Asia, Australia and Oceania." },
  { q: "How does Milas Global agree terms with a buyer overseas?", a: "In writing. Specification, packaging, pricing, terms and timelines are confirmed before procurement begins, and you hear from us early if anything changes." },
  { q: "Why ask a company in India to source from another country?", a: "Because one enquiry covers both. If India has the product, we source it there. If it does not, the same team looks in other countries, so you do not start again with someone new." },
  { q: "What is country-to-country sourcing?", a: "It means buying goods in one country and supplying them to a buyer in another, with the trader based in a third. In India this is known as merchanting trade." },
  { q: "Do the goods have to pass through India?", a: "No. In merchanting trade the goods do not enter the Indian domestic market. The route for your order is agreed with you before you confirm it." },
  { q: "Which country will be shown as the origin of my goods?", a: "The country where they were produced or substantially transformed, not India and not the country of the company that sold them to you." },
  { q: "Will I pay a different import duty if the origin changes?", a: "You may. Many countries set duty by product and origin, and some origins have trade agreements. Ask your customs broker for the rate before you approve an option." },
  { q: "Can I choose the country my product comes from?", a: "Yes. If you prefer a country of origin, or need to avoid one, write it in your enquiry and we treat it as part of the requirement." },
  { q: "Can I see a sample when the supplier is in another country?", a: "Yes, where the product needs one. Samples are arranged for you to review before you confirm, as they are for goods from India." },
];

export const textileFaqs: Faq[] = [
  { q: "Is there a fabric catalogue I can choose from?", a: "No. We have no fixed catalogue. Tell us the fibre, weave, weight, width and finish you need, and we look for a mill or maker who can supply it." },
  { q: "Can one order combine fabric and home textiles from different makers?", a: "Yes. One contact at Milas Global speaks with each supplier. Say in your enquiry if the goods should travel together, so the packing and dates are planned that way." },
  { q: "Can you match a fabric swatch I already have?", a: "Tell us you have one when you enquire. A swatch settles handle and colour better than a description, and we use it as the reference when we approach suppliers." },
  { q: "Do you source textiles from outside India too?", a: "Yes. India is where we look first for textiles. If the fabric or finish you want is not made here, we look for it in other countries." },
  { q: "What does GSM mean when buying cotton fabric wholesale?", a: "Grams per square metre, the weight of the cloth. Cotton voile is usually around 50 to 80 GSM and poplin around 120 to 150. A higher number means a heavier, denser fabric." },
  { q: "What is greige fabric?", a: "Cloth straight from the loom or knitting machine, before any bleaching, dyeing or printing. Buyers choose it when they want to do the colour and finish themselves. Finished fabric is ready to cut." },
  { q: "Should I choose poplin, twill or sateen?", a: "Poplin is a plain weave: crisp and light, for shirts and linings. Twill has a diagonal rib and wears harder, for workwear and bags. Sateen is smooth with a soft shine, for bedding and curtains." },
  { q: "How is the quality of a fabric roll judged?", a: "Many buyers use the four-point system. Each fault scores one to four points, and the total is counted per 100 square yards. A roll with up to 40 points is commonly accepted, but agree your own limit." },
  { q: "What must a label on imported home textiles say?", a: "It depends on your market. The United States asks for the fibres with their percentages, the country of origin and the company responsible. The European Union requires the fibre composition. Confirm the wording with your customs broker." },
  { q: "Can I ask for organic or certified cotton?", a: "Yes. Name the standard your customers expect in your enquiry, so it is part of the requirement from the start and only suppliers who can meet it are considered." },
];

export const spiceFaqs: Faq[] = [
  { q: "Can Milas Global supply spices that are not grown in India?", a: "Yes. We source spices from India and from other origins, so an order is not limited to what Indian farms grow." },
  { q: "Can I ask for just one spice?", a: "Yes. Ask for one spice or a full list. Send the quantity of each, because suppliers, packing and price are worked out spice by spice." },
  { q: "Can you source a blend made to my recipe?", a: "Ask us. Send the recipe, or a sample of the blend you use today, with the pack size. Your product details are kept confidential." },
  { q: "Who checks the spices before they are shipped?", a: "We coordinate checks against the specification and the sample you approved. If you need a laboratory report, name the tests before the order is confirmed so that they are planned in." },
  { q: "What curcumin level should I ask for in turmeric?", a: "Curcumin gives turmeric its yellow colour. Ground turmeric is commonly traded at around 2, 3 or 5 percent, and higher levels cost more. Choose by use: colour matters more in some recipes than in others." },
  { q: "What is the difference between ASTA colour and Scoville heat in chilli?", a: "ASTA is a measure of how much red colour the chilli gives. Scoville heat units measure how hot it is. A chilli can be deep red and mild, so state both." },
  { q: "Is it better to buy spices whole or ground?", a: "Whole spices hold their aroma for longer and are easier to inspect. Ground spices are ready to use but need a mesh size and closer testing, because the original seed or root can no longer be seen." },
  { q: "Which contaminants do spice importers test for?", a: "Salmonella, aflatoxins, pesticide residues and heavy metals such as lead are common ones. The limits differ by country, so ask your customs broker or laboratory for yours." },
  { q: "Do spices need to be steam sterilised?", a: "Not always, but many buyers ask for it to reduce microbes without chemicals. Say so before the quotation, because it adds a step, a cost and some time." },
  { q: "How are bulk spices packed for export?", a: "Often in food-grade bags of 12.5 or 25 kilograms that keep out air and moisture. Tell us if you need another size, or retail packs with your own label." },
];

export const teaCoffeeFaqs: Faq[] = [
  { q: "Does Milas Global sell coffee under its own brand?", a: "No. We source coffee and tea to your requirement and supply it to you. The brand on the bag is yours, or the lot travels as plain bulk." },
  { q: "Can one enquiry cover both coffee and tea?", a: "Yes. List each one with its grade and quantity. They come from different suppliers, and one person at Milas Global speaks with all of them for you." },
  { q: "Can you source coffee from countries other than India?", a: "Yes. If your blend needs a coffee India does not grow, we look for it in another origin and supply it to your country." },
  { q: "What should I send to get a coffee or tea quote?", a: "For coffee: Arabica or Robusta, washed or unwashed, the grade, the quantity and the destination. For tea: the type, the leaf grade and how it will be packed. If you are not sure, tell us what you serve now." },
  { q: "What is the difference between Plantation and Cherry coffee?", a: "In India, Plantation means washed Arabica. Cherry means the fruit was dried whole around the bean, so Arabica Cherry and Robusta Cherry are both unwashed coffees. Washed Robusta is sold as Robusta Parchment." },
  { q: "What does AA mean on Indian coffee beans?", a: "It is a size grade. For Plantation AA, at least 90 percent of the beans by weight stay on a screen with 7.10 mm holes, known as screen 18. It describes the size of the bean, so taste a sample as well." },
  { q: "What is Monsooned Malabar coffee?", a: "Unwashed coffee that is left open to the damp monsoon winds on India’s west coast. The beans swell and turn pale, and the cup is mellow with low acidity. It is packed at a higher moisture level than other Indian coffees." },
  { q: "How much moisture should green coffee beans have?", a: "Indian standards set about 10.5 percent for washed coffees and 11.5 percent for unwashed ones at packing, with half a point of tolerance. Monsooned coffee is packed at 13 to 14.5 percent." },
  { q: "What is the difference between CTC and orthodox tea?", a: "CTC stands for crush, tear, curl. Machines turn the leaf into small, even pellets that brew quickly. Orthodox tea is rolled in the traditional way and sold by leaf size, from whole leaf down to dust." },
  { q: "Is a higher tea grade always a better tea?", a: "No. A grade describes the size and look of the leaf, not its flavour. Fannings from a fine garden can taste better than whole leaf from a plain one, so choose by the sample in your cup." },
];

export const nutFaqs: Faq[] = [
  { q: "Does Milas Global import nuts and dried fruits as well as export them?", a: "Yes. This category goes both ways. We bring nuts and dried fruits into India, export them from India, and supply buyers in one country with goods from another." },
  { q: "Can I order cashews, almonds and raisins from you together?", a: "Yes. Send one list with the size and quantity of each. They usually come from different suppliers, and we tell you which of them can travel in the same shipment." },
  { q: "How does Milas Global check a lot of nuts before dispatch?", a: "Against the size, moisture and defect limits in your order, and against the sample you approved. If you want a laboratory report as well, name the tests before the order is confirmed." },
  { q: "Can you pack nuts and dried fruits for my shop brand?", a: "Ask us. Send the net weight, the type of pouch or jar and your label artwork, so that packing is quoted as part of the order." },
  { q: "What does W320 mean for cashews?", a: "W stands for white wholes, and 320 is the number of kernels in a pound. A lower number means a bigger kernel, so W180 is larger than W320, and W450 is smaller." },
  { q: "Which cashew grade should I buy in bulk?", a: "Match it to the use. Large wholes suit gift packs and snack counters, middle sizes suit everyday retail packs, and splits or pieces suit bakeries, sauces and sweets where the shape is not seen." },
  { q: "How much moisture is acceptable in nuts and raisins?", a: "Common trade limits are 5 percent for cashew kernels, 6 percent for almonds and 18 percent for seedless raisins. Some buyers ask for less. Write your figure into the order." },
  { q: "Why are nuts tested for aflatoxin?", a: "Aflatoxins are toxins made by moulds that grow on nuts kept warm and damp. Most countries set a legal limit, and a lot above it can be refused at the border, so test before the goods leave." },
  { q: "Are raisins treated with sulphur dioxide?", a: "Some golden raisins are, to keep their light colour. Sulphur dioxide has to be declared on the label in many markets, so tell us if you need untreated fruit." },
  { q: "How are cashews packed in bulk?", a: "Usually in airtight tins or flexible bags of 10 to 25 kilograms, with the air removed or replaced by nitrogen or carbon dioxide. That keeps the kernels fresh and slows down insects." },
];

export const metalFaqs: Faq[] = [
  { q: "Does Milas Global own a steel mill?", a: "No. We are a trade company, so we are not tied to one mill. We look for a mill or stockist that makes your grade and size, and manage the order for you." },
  { q: "Can Milas Global supply steel into India as well as out of it?", a: "Yes. Metals move both ways: we bring them into India, export them from India, and supply buyers in one country with metal made in another." },
  { q: "Can one enquiry list plates, pipes and beams together?", a: "Yes. Put each size on its own line with the grade and tonnes. Different mills roll different shapes, and one person at Milas Global follows all of them." },
  { q: "Can I send drawings for cut or fabricated steel parts?", a: "Yes. Send the drawing, the material grade, the tolerance and the finish. Your drawing is kept confidential and shared only as far as a supplier needs it to quote." },
  { q: "What is a mill test certificate?", a: "It is the maker's record of the steel, listed by heat number. It shows the chemistry, strength, elongation and dimensions, so you can check the metal you receive against the grade you ordered." },
  { q: "What is the difference between a 3.1 and a 3.2 certificate?", a: "Both come from the standard EN 10204. A 3.1 is signed by the maker's own inspector, who is independent of production. A 3.2 is also signed by an outside inspector, so it costs more and takes longer." },
  { q: "Should I buy hot rolled or cold rolled steel coil?", a: "Hot rolled coil suits structures, frames and pipes, where a rough surface is fine. Cold rolled coil has a smoother face and closer size, for panels, appliances and parts that will be painted." },
  { q: "When is 316 stainless steel worth the extra cost over 304?", a: "When the metal will meet salt or chlorides, as in marine, coastal and chemical use. The molybdenum in 316 helps it resist that attack. Indoors and in most kitchens, 304 is usually enough." },
  { q: "What is a steel billet used for?", a: "A billet is a semi-finished length with a square or round section. Rolling mills heat it and roll it into bars, rods and wire. Wider pieces, called slabs, become plate and coil." },
  { q: "Does imported steel need BIS approval in India?", a: "Many grades do, under quality control orders, and steel imports are also registered on the government's SIMS portal. The list and the exemptions change, so check your grade with your customs broker before ordering." },
];

export const chemicalFaqs: Faq[] = [
  { q: "Does Milas Global make the chemicals it supplies?", a: "No. The chemicals come from producers. Our part is to find one who can meet your specification, collect the papers and manage the order until it ships." },
  { q: "Which chemicals does Milas Global already handle?", a: "Microsilica, silica fume, specialty chemicals and industrial chemical substances are part of our trade today. For the other materials on this page, send the grade and we will look for a supplier." },
  { q: "Can Milas Global find a chemical from its CAS number?", a: "Yes, and it is the best way to ask. A CAS number points to one substance, whatever the trade name. Add the purity, the quantity and what you will use it for." },
  { q: "Will you ask what I plan to do with the chemical?", a: "Yes. The use decides the right grade, and some substances need a licence or an end-use statement. Tell us at the start, so the supplier and the papers are right first time." },
  { q: "Are microsilica and silica fume the same thing?", a: "Yes. They are two names for one material: a very fine silica powder collected when silicon and ferrosilicon are made. Fumed silica is different. It is made on purpose, and used in much smaller amounts." },
  { q: "How much silica should silica fume contain?", a: "The American standard ASTM C1240 asks for at least 85 percent silicon dioxide, with no more than 3 percent moisture and 6 percent loss on ignition. Some buyers set a higher silica figure." },
  { q: "What is the difference between light and dense soda ash?", a: "They are the same chemical with a different grain. Light soda ash is a fine powder used in detergents and water treatment. Dense soda ash is coarser and heavier, and glass makers prefer it." },
  { q: "What is a safety data sheet?", a: "A document of 16 sections that explains the hazards of a chemical and how to handle, store and move it. Ask for the current one for the exact product, in the language your workplace needs." },
  { q: "Are all industrial chemicals shipped as dangerous goods?", a: "No. It depends on the substance and its form. Caustic soda is a class 8 corrosive with its own UN number, while ordinary salt is not classed as dangerous. Section 14 of the safety data sheet tells you." },
  { q: "Do I need REACH registration to import chemicals into Europe?", a: "A substance brought into the European Union at one tonne or more a year generally has to be registered, by the importer or by an appointed representative. Confirm who holds the registration before you order." },
];

export const mineralFaqs: Faq[] = [
  { q: "Is Milas Global a mine owner?", a: "No. We are a trade company with no mine of our own. We look for miners and processors whose material fits your specification, and handle the order between them and you." },
  { q: "Can Milas Global bring ores into India for a factory?", a: "Yes. Minerals and ores are part of our import work, and we also supply them from India to buyers abroad or move them between two other countries." },
  { q: "Which minerals can I ask Milas Global for?", a: "Iron ore, bauxite, quartz and silica sand are named in our range, along with other mineral resources. If yours is not on this page, send its name, the analysis you need and the tonnes." },
  { q: "Will Milas Global send a sample before a bulk order?", a: "We can ask the supplier for one. For minerals, agree who takes the sample and which laboratory tests it, because a single lump picked by hand says little about a whole stockpile." },
  { q: "What should be in a minerals and ores enquiry?", a: "The mineral, the main content you need, the limits for impurities, the size range, the moisture limit, the tonnes and the port. Add what you will use it for, because that often decides the grade." },
  { q: "What iron content does export iron ore usually have?", a: "Ore that ships without further processing is typically 62 to 64 percent iron. Silica, alumina, phosphorus, sulphur and moisture matter too, so compare the whole analysis and not only the iron figure." },
  { q: "What are the main grades of bauxite?", a: "Bauxite is sold in metallurgical, abrasive, cement, chemical and refractory grades. Most of it is refined into alumina and then made into aluminium. Tell us the use, and we ask for that grade." },
  { q: "How pure is the silica sand used in foundries?", a: "The Indian standard IS 1987 sets three grades. Grade A has more than 98 percent silica, Grade B has 95 to 98 percent, and Grade C has 90 to 95 percent. Clay and sieve size have limits too." },
  { q: "Why does moisture matter when ore goes by sea?", a: "Fine, wet ore can turn to liquid in the hold and make a ship unstable. Cargo of this kind may only load when its moisture is below the transportable moisture limit, shown on a certificate." },
  { q: "How is a bulk mineral cargo weighed?", a: "Often by draft survey. A surveyor reads how deep the ship sits before and after loading, and works out the cargo weight from the difference, with corrections for the water, the fuel and the trim." },
];

export const decorFaqs: Faq[] = [
  { q: "Does Milas Global have its own craft workshop?", a: "No. Handmade goods come from the workshops and makers we find for each order. We carry your sample, sizes and packing rules to them, and check the finished pieces." },
  { q: "Can one Milas Global order mix brass, wood and ceramics?", a: "Yes. The pieces come from different makers, so each has its own sample and finish date. We plan them together, so the goods can travel as one shipment where that suits you." },
  { q: "Can Milas Global make home decor to my own design?", a: "Send a drawing, a photo or a piece you like, with the size and material. We ask makers what they can do and have a sample made for you to approve before the full order." },
  { q: "Does Milas Global also import home decor into India?", a: "Yes. Home décor moves both ways for us. Shops, hotels and distributors in India can ask for goods from other countries, just as overseas buyers can ask for Indian handicrafts." },
  { q: "Which handicrafts is India known for?", a: "Brass from Moradabad, glass from Firozabad, carpets from Bhadohi, durries from Panipat, terracotta from Bankura, and wood carving from Kashmir, Rajasthan and Karnataka are among the best known." },
  { q: "Why do handmade pieces differ from the sample?", a: "Every piece is shaped, fired or carved by hand, so shade, size and pattern move a little. Agree how much is acceptable, in millimetres and with a light and a dark sample, before work starts." },
  { q: "Can handmade ceramics be used for food?", a: "Only when the glaze is made and tested for food contact. Ask for a test for lead and cadmium. In the United States, decorative ware that looks like tableware must be marked as not for food use." },
  { q: "Can sheesham wood handicrafts be exported?", a: "Yes. Sheesham is covered by CITES, but a finished item with less than 10 kg of the timber can ship without a CITES permit, in any number. Heavier items need the paperwork first." },
  { q: "What does the stamp on a wooden crate mean?", a: "It shows that the wood was treated under the ISPM 15 rules, for example heated to 56°C for 30 minutes, so it carries no pests. Plywood and wood of 6 mm or less do not need it." },
  { q: "How should fragile home decor be packed for export?", a: "Wrap each piece, stop it moving inside its own box, then place the boxes in a stronger outer carton. Ask the maker to drop-test one packed carton before the whole order is closed." },
];
