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
