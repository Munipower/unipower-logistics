/**
 * Trade-lane landing pages.
 *
 * Each lane pairs one published service with a destination market the client
 * already lists in its coverage. Every statement here is drawn from the same
 * source material as `services.js` and `network.js`: no transit window, price
 * or coverage claim is added for a lane that the client does not publish.
 */

import { getService } from './services';

export const LANES = [
  {
    slug: 'sea-freight-china-to-usa',
    service: 'sea-freight',
    region: 'North America',
    title: 'Sea Freight from China to the USA',
    metaTitle: 'Sea Freight from China to the USA — FCL, LCL, DDU & DDP | Uni Power Logistics',
    metaDescription:
      'Ocean freight from China to Los Angeles and New York: FCL or LCL, DDU or DDP, pickup at your supplier, export clearance and delivery to your address or an Amazon fulfilment centre.',
    lede:
      'Ocean freight from Shenzhen, Shanghai and Ningbo to the United States, picked up at your supplier and delivered under DDU or DDP to a warehouse, a factory, a commercial address or an Amazon fulfilment centre.',
    intro: [
      'The United States is the largest market in our book of business. Containers leave from the main Chinese export clusters and arrive at the US ports on our coverage list — Los Angeles (USLAX) on the West Coast and New York (USNYC) on the East — with the routing confirmed against the cargo you actually have.',
      'Slot capacity comes from long-term agreements with carriers including OOCL, Hapag-Lloyd, COSCO, EVERGREEN, TSL LINE, WANHAI and RCL. That matters less for the price on a quiet week than for the week a port is congested: the container still sails, and the routing is chosen to keep the schedule.',
    ],
    facts: [
      { label: 'Mode', value: 'Ocean freight, FCL and LCL' },
      { label: 'US ports on our network', value: 'Los Angeles (USLAX), New York (USNYC)' },
      { label: 'Delivery terms', value: 'DDU and DDP, door to door' },
      { label: 'Carrier partners', value: 'OOCL, Hapag-Lloyd, COSCO, EVERGREEN, TSL LINE, WANHAI, RCL' },
      { label: 'Transit time', value: 'Confirmed per shipment' },
    ],
    included: [
      'Pickup from your supplier and loading at the Chinese warehouse or factory',
      'Export declaration and origin customs handling before departure',
      'A dedicated 20ft or 40ft container for FCL cargo, including open-top, flat-rack and platform equipment for non-standard pieces',
      'LCL consolidation for smaller volumes, samples and mid-sized orders, with cargo grouping and clearance',
      'Destination customs clearance and duty payment when the shipment moves under DDP',
      'Final-mile delivery to a warehouse, factory, commercial address or an Amazon fulfilment centre',
    ],
    faqs: [
      {
        q: 'How long does sea freight from China to the USA take?',
        a: 'We do not publish a single transit number for ocean freight, because it moves with the sailing schedule, the port pair and the season. Send us the destination postcode and the date the cargo is ready and the quotation will carry the routing and the transit window for that booking.',
      },
      {
        q: 'Should I book FCL or LCL to the United States?',
        a: 'FCL gives you a sealed container and is the better choice once your volume takes up a meaningful share of the box, or when the cargo is valuable, fragile or bulky. LCL is the cost-effective route for smaller volumes and first orders, consolidating your cargo with compatible freight.',
      },
      {
        q: 'Do you deliver to Amazon FBA warehouses in the USA?',
        a: 'Yes. Final-mile delivery runs to warehouses, commercial addresses and Amazon fulfilment centres, and we handle labelling and palletising where the shipment needs it.',
      },
    ],
    related: ['ddp-shipping-china-to-usa', 'amazon-fba-shipping-from-china', 'air-freight-china-to-usa'],
  },
  {
    slug: 'sea-freight-china-to-europe',
    service: 'sea-freight',
    region: 'Europe',
    title: 'Sea Freight from China to Europe',
    metaTitle: 'Sea Freight from China to Europe — FCL, LCL, DDU & DDP | Uni Power Logistics',
    metaDescription:
      'Ocean freight from China to Felixstowe, Hamburg, Rotterdam, Gdańsk, Le Havre, Valencia and Genoa — FCL or LCL, DDU or DDP, with pickup, clearance and door delivery.',
    lede:
      'Container and consolidated ocean freight from China into the United Kingdom, Germany, the Netherlands, Poland, France, Spain and Italy, delivered under DDU or DDP.',
    intro: [
      'European ports on our network are Felixstowe (GBFXT), Hamburg (DEHAM), Rotterdam (NLRTM), Gdańsk (PLGDN), Le Havre (FRLEH), Valencia (ESVLC) and Genoa (ITGOA). Which one your cargo uses depends on the destination and the sailing that fits your ready date, so we quote the port pair with the price.',
      'For most European buyers the question is not whether to ship by sea but what happens after the vessel arrives. Under DDP we clear the goods at destination, pay the duty and taxes and deliver to the address; under DDU we deliver the shipment and leave the duty with you.',
    ],
    facts: [
      { label: 'Mode', value: 'Ocean freight, FCL and LCL' },
      { label: 'European ports on our network', value: 'Felixstowe, Hamburg, Rotterdam, Gdańsk, Le Havre, Valencia, Genoa' },
      { label: 'Delivery terms', value: 'DDU and DDP, door to door' },
      { label: 'Carrier partners', value: 'OOCL, Hapag-Lloyd, COSCO, EVERGREEN, TSL LINE, WANHAI, RCL' },
      { label: 'Transit time', value: 'Confirmed per shipment' },
    ],
    included: [
      'Pickup from your supplier anywhere in the main Chinese export clusters',
      'Export declaration before the vessel sails',
      'FCL in 20ft or 40ft containers, plus open-top, flat-rack and platform equipment for non-standard cargo',
      'LCL consolidation with cargo grouping, customs clearance and last-mile distribution',
      'Destination clearance and duty payment under DDP',
      'Delivery to a warehouse, factory, commercial address or Amazon fulfilment centre',
    ],
    faqs: [
      {
        q: 'Which European port will my cargo arrive at?',
        a: 'That depends on the destination address and the sailing that matches your ready date. Our European coverage lists Felixstowe, Hamburg, Rotterdam, Gdańsk, Le Havre, Valencia and Genoa; the quotation names the port pair and the routing for your shipment.',
      },
      {
        q: 'Is DDP available for European deliveries?',
        a: 'Yes. Under DDP we carry the duty, the taxes and the destination charges, so the price you agree is the cost of the cargo at the door. Under DDU the duty and tax stay with you.',
      },
      {
        q: 'Is sea freight the only option to Europe?',
        a: 'No. The same destination is served by rail on the China–Europe Railway Express in 15–22 days, by air in 3–7 days, and by full truck load into key European hubs. We recommend the mode against your deadline and budget in the quotation.',
      },
    ],
    related: ['rail-freight-china-to-europe', 'ddp-shipping-china-to-europe', 'china-to-europe-ftl-trucking'],
  },
  {
    slug: 'ddp-shipping-china-to-usa',
    service: 'sea-freight',
    region: 'North America',
    title: 'DDP Shipping from China to the USA',
    metaTitle: 'DDP Shipping from China to the USA — Door-to-Door Delivered Duty Paid | Uni Power Logistics',
    metaDescription:
      'Delivered Duty Paid shipping from China to the United States: we carry the freight, the clearance, the duty and the taxes and deliver to your warehouse, factory or Amazon fulfilment centre.',
    lede:
      'Delivered Duty Paid shipping from China to the United States: one price that covers the freight, the export declaration, the destination clearance, the duty and the taxes, and the delivery to your door.',
    intro: [
      'DDP — Delivered Duty Paid — puts the whole move into a single price. We collect the cargo from your supplier, declare it for export, move it on the mode that fits the deadline, clear it at destination, pay the duty and taxes, and deliver it to the address you nominate.',
      'It is the usual choice for sellers shipping into Amazon fulfilment centres and for importers who would rather not run a separate duty payment at destination. The alternative is DDU, where the shipment is delivered and the duty and taxes stay with you.',
    ],
    facts: [
      { label: 'Terms', value: 'DDP — Delivered Duty Paid' },
      { label: 'Modes', value: 'Sea FCL and LCL, air, express' },
      { label: 'Coverage', value: 'United States, door to door' },
      { label: 'What the price covers', value: 'Freight, export declaration, destination clearance, duty and taxes, delivery' },
      { label: 'Delivery points', value: 'Warehouse, factory, commercial address, Amazon fulfilment centre' },
    ],
    included: [
      'Pickup at your supplier and export declaration in China',
      'The main leg by sea, air or express, chosen against your deadline',
      'Destination customs clearance handled by us',
      'Duty and taxes calculated, paid and included in the price you agreed',
      'Final-mile delivery to the warehouse, factory or fulfilment centre you nominate',
      'Milestone updates through the main leg and confirmation at delivery',
    ],
    faqs: [
      {
        q: 'What does DDP include that DDU does not?',
        a: 'Under DDU we handle the shipment up to the destination but the duty and tax stay with you. Under DDP we carry the duty, the taxes and the destination charges as well, so the price you agree is the cost of the cargo arriving at the door.',
      },
      {
        q: 'Which modes can move a DDP shipment to the USA?',
        a: 'Sea freight as FCL or LCL, air freight, and express with DHL, FedEx or UPS. The quotation recommends one of them against your deadline, the cargo and the destination.',
      },
      {
        q: 'Is DDP available for Amazon FBA deliveries?',
        a: 'Yes. DDP delivery runs to Amazon fulfilment centres, and labelling or palletising can be added where the shipment needs it.',
      },
    ],
    related: ['sea-freight-china-to-usa', 'air-freight-china-to-usa', 'amazon-fba-shipping-from-china'],
  },
  {
    slug: 'ddp-shipping-china-to-europe',
    service: 'rail-freight',
    region: 'Europe',
    title: 'DDP Shipping from China to Europe',
    metaTitle: 'DDP Shipping from China to Europe — Rail, Sea, Air and Truck DDP | Uni Power Logistics',
    metaDescription:
      'Delivered Duty Paid shipping from China to Europe by rail, sea, air or truck: clearance, duty and taxes handled, delivery to your warehouse, factory or Amazon fulfilment centre.',
    lede:
      'Delivered Duty Paid shipping from China into 26 European countries, by rail, sea, air or full truck load, with clearance, duty and taxes handled and the cargo delivered to your address.',
    intro: [
      'European import clearance is where a door-to-door promise is usually won or lost. Our customs teams hold AEO certification and handle the European import declaration, the duty calculation and the payment under DDP, or leave the duty with you under DDU.',
      'The mode is chosen against the deadline: rail on the China–Europe Railway Express in 15–22 days, air in 3–7 days, sea on the next available sailing, or full truck load into the key European hubs. Whichever moves, the terms stay the same.',
    ],
    facts: [
      { label: 'Terms', value: 'DDP — Delivered Duty Paid, or DDU' },
      { label: 'Modes', value: 'Rail, sea, air, full truck load' },
      { label: 'Coverage', value: '26 European countries' },
      { label: 'Rail transit time', value: '15–22 days' },
      { label: 'Air transit time', value: '3–7 days' },
    ],
    included: [
      'Pickup from Chinese factories with packaging prepared for the main leg',
      'Export declaration and origin handling',
      'AEO-certified customs teams handling the European import clearance',
      'Duty calculation and payment under DDP, or DDU where you keep the duty',
      'Last-mile delivery to warehouses, Amazon FBA centres or commercial addresses',
      'GPS tracking, a dedicated account manager and full insurance cover on rail shipments',
    ],
    faqs: [
      {
        q: 'Which mode should I use for a DDP shipment to Europe?',
        a: 'Rail sits between sea and air: 15–22 days on our published corridor figures, roughly 40–50% faster than sea freight at rates about 60–70% below air freight. Air at 3–7 days is for when the schedule matters more than the unit cost; full truck load removes the container constraint for bulky or oversized cargo.',
      },
      {
        q: 'Do you handle European import clearance?',
        a: 'Yes. AEO-certified customs teams handle the European import clearance, calculate the duty and pay it under DDP, or leave it with you under DDU.',
      },
      {
        q: 'Can DDP deliveries go into Amazon fulfilment centres in Europe?',
        a: 'Yes. Last-mile delivery runs to warehouses, Amazon FBA centres and commercial addresses, with labelling and palletising where the shipment needs it.',
      },
    ],
    related: ['rail-freight-china-to-europe', 'sea-freight-china-to-europe', 'china-to-europe-ftl-trucking'],
  },
  {
    slug: 'rail-freight-china-to-europe',
    service: 'rail-freight',
    region: 'Europe',
    title: 'China–Europe Rail Freight',
    metaTitle: 'China to Europe Rail Freight — 15–22 Days, FCL & LCL, DDU/DDP | Uni Power Logistics',
    metaDescription:
      'China–Europe Railway Express rail freight: 15–22 days to 26 European countries via the West, Central and East corridors, 20ft or 40ft FCL and LCL, DDU or DDP.',
    lede:
      'The China–Europe Railway Express — the Steel Camel Caravan — moving 20ft and 40ft containers from China to 26 European countries in 15–22 days, under DDU or DDP.',
    intro: [
      'Rail is the middle answer between sea and air. The corridor runs on three fixed routes — West, Central and East — crossing at Alashankou and Horgos, with European hubs in Germany, Poland, France, the Netherlands and Spain.',
      'We publish 15–22 days for the corridor: roughly 40–50% faster than sea freight, at rates about 60–70% below air freight. It is the right choice when the vessel is too slow and the aircraft is too expensive.',
    ],
    facts: [
      { label: 'Mode', value: 'Rail, China–Europe Railway Express' },
      { label: 'Transit time', value: '15–22 days' },
      { label: 'European coverage', value: '26 countries, hubs in Germany, Poland, France, the Netherlands and Spain' },
      { label: 'Corridors and crossings', value: 'West, Central and East corridors via Alashankou and Horgos' },
      { label: 'Containers', value: '20ft and 40ft FCL, plus LCL with no minimum volume' },
    ],
    included: [
      'FCL containers sealed at origin and delivered intact along fixed rail corridors',
      'LCL consolidation for small batches, samples and medium volumes, with no minimum volume',
      'Pickup from Chinese factories with packaging prepared for the rail leg',
      'AEO-certified customs teams handling European import clearance',
      'Duty calculation and payment under DDP, or DDU where you keep the duty',
      'Last-mile delivery to warehouses, Amazon FBA centres or commercial addresses',
      'GPS tracking, a dedicated account manager and full insurance cover',
    ],
    faqs: [
      {
        q: 'How long does rail freight from China to Europe take?',
        a: 'Our published transit window for the China–Europe Railway Express is 15–22 days, measured along the corridor to the European hub that serves your destination.',
      },
      {
        q: 'Which European countries does the rail service reach?',
        a: 'The service covers 26 European countries with hubs in Germany, Poland, France, the Netherlands and Spain. Tell us the destination city and we will confirm the corridor, the crossing and the delivery arrangement.',
      },
      {
        q: 'Is there a minimum volume for LCL rail?',
        a: 'No. LCL consolidation on the rail corridor has no minimum volume constraints, which makes it workable for a first trial order or a small replenishment.',
      },
    ],
    related: ['ddp-shipping-china-to-europe', 'sea-freight-china-to-europe', 'china-to-europe-ftl-trucking'],
  },
  {
    slug: 'air-freight-china-to-usa',
    service: 'air-freight',
    region: 'North America',
    title: 'Air Freight from China to the USA',
    metaTitle: 'Air Freight from China to the USA — 3–7 Days, DDU & DDP | Uni Power Logistics',
    metaDescription:
      'Air freight from China to the United States in 3–7 days on partner airlines, airport-to-airport, airport-to-door or fully door-to-door, under DDU or DDP.',
    lede:
      'Priority air uplift from China to the United States on partner airlines, delivered in a published window of 3–7 days, airport-to-airport, airport-to-door or fully door-to-door.',
    intro: [
      'Air is for consignments where the schedule matters more than the unit cost — a stock-out to prevent, a launch date, a sample that decides an order. We book through partner airlines including COSCO Air, CMA CGM Air, EVA Air and Qatar Airways, which gives priority slots and competitive rates.',
      'Carry the cargo under DDU or DDP: under DDP we clear it at destination, pay the duty and taxes, and deliver it to the address you nominate.',
    ],
    facts: [
      { label: 'Mode', value: 'Air freight, charter and consolidated services' },
      { label: 'Transit time', value: '3–7 days to North America' },
      { label: 'Airline partners', value: 'COSCO Air, CMA CGM Air, EVA Air, Qatar Airways' },
      { label: 'Delivery terms', value: 'DDU and DDP' },
      { label: 'Handling', value: 'Airport-to-airport, airport-to-door or door-to-door' },
    ],
    included: [
      'Priority slots and competitive rates through long-term airline partnerships',
      'Charter and regular flight solutions for larger air consignments',
      'Consolidated air freight for smaller volumes',
      'Origin pickup and export declaration before the flight',
      'Destination customs clearance and duty payment under DDP',
      'Final-mile delivery to a warehouse, FBA centre or commercial address',
    ],
    faqs: [
      {
        q: 'How fast is air freight from China to the USA?',
        a: 'Our published transit window is 3–7 days to North America, measured door to door under DDP.',
      },
      {
        q: 'Can you fly cargo containing batteries?',
        a: 'Battery cargo needs handling to IATA standards and, in many cases, a specific routing. We run a dedicated sensitive and regulated cargo service for pure batteries, energy storage products and battery-powered goods — tell us what is inside the shipment and we will confirm what is possible.',
      },
      {
        q: 'Do you handle destination clearance and duty?',
        a: 'Yes. Under DDP we clear the shipment at destination, pay the duty and taxes, and deliver to the address you nominate.',
      },
    ],
    related: ['ddp-shipping-china-to-usa', 'sea-freight-china-to-usa', 'shipping-lithium-batteries-from-china'],
  },
  {
    slug: 'air-freight-china-to-europe',
    service: 'air-freight',
    region: 'Europe',
    title: 'Air Freight from China to Europe',
    metaTitle: 'Air Freight from China to Europe — 3–7 Days, DDU & DDP | Uni Power Logistics',
    metaDescription:
      'Air freight from China to Europe in 3–7 days on partner airlines, with charter and consolidated options, destination clearance and door delivery under DDU or DDP.',
    lede:
      'Air cargo from China into Europe on partner airlines, in a published window of 3–7 days, cleared at destination and delivered under DDU or DDP.',
    intro: [
      'When a European launch or a restock cannot wait for the rail corridor, air is the mode that keeps the date. We hold priority slots with partner airlines including COSCO Air, CMA CGM Air, EVA Air and Qatar Airways, and quote the routing that fits the deadline.',
      'Air shipments can be chartered or consolidated, handled airport-to-airport, airport-to-door or fully door-to-door, and cleared at destination with the duty paid under DDP.',
    ],
    facts: [
      { label: 'Mode', value: 'Air freight, charter and consolidated services' },
      { label: 'Transit time', value: '3–7 days to Europe' },
      { label: 'Airline partners', value: 'COSCO Air, CMA CGM Air, EVA Air, Qatar Airways' },
      { label: 'Delivery terms', value: 'DDU and DDP' },
      { label: 'Handling', value: 'Airport-to-airport, airport-to-door or door-to-door' },
    ],
    included: [
      'Priority slots and competitive rates through long-term airline partnerships',
      'Charter and regular flight solutions for larger consignments',
      'Consolidated air freight for smaller volumes',
      'Origin pickup and export declaration before the flight',
      'Destination customs clearance and duty payment under DDP',
      'Final-mile delivery to a warehouse, FBA centre or commercial address',
    ],
    faqs: [
      {
        q: 'How fast is air freight from China to Europe?',
        a: 'Our published transit window is 3–7 days to Europe, measured door to door under DDP.',
      },
      {
        q: 'Is air freight cheaper than rail to Europe?',
        a: 'No. Our published figures put rail at rates about 60–70% below air freight, with a transit window of 15–22 days. Air is for consignments where the schedule matters more than the unit cost.',
      },
      {
        q: 'Do you clear the goods at destination?',
        a: 'Yes. Under DDP we clear the shipment at destination, pay the duty and taxes, and deliver to the address you nominate; under DDU the duty and taxes stay with you.',
      },
    ],
    related: ['ddp-shipping-china-to-europe', 'rail-freight-china-to-europe', 'sea-freight-china-to-europe'],
  },
  {
    slug: 'amazon-fba-shipping-from-china',
    service: 'warehousing',
    region: 'Amazon FBA',
    title: 'Amazon FBA Shipping from China',
    metaTitle: 'Amazon FBA Shipping from China — Warehousing, Labelling and Fulfilment Centre Delivery | Uni Power Logistics',
    metaDescription:
      'Amazon FBA shipping from China: eight Chinese operation warehouses, overseas warehouses in six markets, labelling, palletising and delivery into Amazon fulfilment centres.',
    lede:
      'From your supplier to the Amazon fulfilment centre: eight Chinese operation warehouses for receiving and consolidating, overseas warehouses in six markets, and the labelling and palletising that keeps a shipment from being refused.',
    intro: [
      'FBA shipments fail on the details: a label that does not scan, a pallet that does not match the booking, a carton count that disagrees with the shipping plan. We receive from your suppliers at our Chinese operation warehouses in Shenzhen, Shanghai, Ningbo, Tianjin, Qingdao, Xiamen, Guangzhou and Yiwu, consolidate the goods, print and apply labels, and prepare the shipment for the main leg.',
      'Overseas warehouses in the United States, Canada, the United Kingdom, Germany, Spain and Australia give the network somewhere to hold and replenish stock, and local teams handle the transfer into the fulfilment centre. FBA delivery runs to Europe, the United States, Australia, the Middle East and South America.',
    ],
    facts: [
      { label: 'Chinese operation warehouses', value: 'Shenzhen, Shanghai, Ningbo, Tianjin, Qingdao, Xiamen, Guangzhou, Yiwu' },
      { label: 'Overseas warehouses', value: 'United States, Canada, United Kingdom, Germany, Spain, Australia' },
      { label: 'Amazon delivery', value: 'Europe, United States, Australia, Middle East, South America' },
      { label: 'Services', value: 'Cargo transfer to fulfilment centres, label printing, inventory replenishment, order fulfilment' },
      { label: 'Storage', value: 'Advanced storage facilities with professional inventory management systems' },
    ],
    included: [
      'Receiving from your suppliers at any of the eight Chinese operation warehouses',
      'Consolidation, carton labelling and re-labelling for FBA requirements',
      'Main-leg freight by sea, rail, air or express, chosen against the replenishment date',
      'Overseas warehousing, storage and local distribution in the six markets served',
      'Cargo transfer from our overseas warehouses into Amazon fulfilment centres',
      'Inventory replenishment planning and order fulfilment for stock held overseas',
    ],
    faqs: [
      {
        q: 'Can you receive goods from several suppliers for one FBA shipment?',
        a: 'Yes. Our Chinese operation warehouses receive from your suppliers, consolidate the goods and prepare them for the main leg.',
      },
      {
        q: 'Do you handle Amazon FBA labelling?',
        a: 'Yes. Label printing and re-labelling are part of the FBA delivery service, alongside cargo transfer into the fulfilment centre and inventory replenishment.',
      },
      {
        q: 'Which markets can you deliver an FBA shipment to?',
        a: 'Amazon delivery covers Europe, the United States, Australia, the Middle East and South America, supported by overseas warehouses in the United States, Canada, the United Kingdom, Germany, Spain and Australia.',
      },
    ],
    related: ['sea-freight-china-to-usa', 'ddp-shipping-china-to-usa', 'ddp-shipping-china-to-europe'],
  },
  {
    slug: 'shipping-lithium-batteries-from-china',
    service: 'sensitive-goods',
    region: 'Regulated cargo',
    title: 'Shipping Lithium Batteries and Regulated Cargo from China',
    metaTitle: 'Shipping Lithium Batteries from China — Class 9, IATA & IMDG | Uni Power Logistics',
    metaDescription:
      'Lithium batteries, energy storage, new energy vehicles, solar equipment and frozen food shipped from China under IATA and IMDG standards, DDU or DDP to the USA, Canada and the EU.',
    lede:
      'Class 9 and regulated cargo — lithium batteries, energy storage, new energy vehicles, solar equipment and frozen food — handled to IATA and IMDG standards and routed for the commodity.',
    intro: [
      'Regulated cargo is a documentation and routing problem before it is a freight problem. What the battery is, whether it sits loose, packed with the device or inside it, and the watt-hour or lithium content per unit decide which mode, which packaging and which carrier will accept the shipment.',
      'We route to the commodity instead of forcing it into a standard box: to IATA and IMDG standards and the local safety rules at both ends, under DDU or DDP, with delivery to a warehouse, a factory or a commercial location. Coverage focuses on the United States, Canada and selected EU countries.',
    ],
    facts: [
      { label: 'Commodities', value: 'New energy vehicles, energy storage, pure batteries, solar equipment, frozen food' },
      { label: 'Standards', value: 'IATA and IMDG, plus local safety standards' },
      { label: 'Delivery terms', value: 'DDU and DDP' },
      { label: 'Coverage', value: 'United States, Canada, selected EU countries' },
      { label: 'Frozen food', value: 'Temperature-controlled shipping with real-time temperature monitoring' },
    ],
    included: [
      'Classification of the commodity before anything is quoted',
      'Routing chosen for the commodity, across modes',
      'Strict compliance with IATA and IMDG standards and local regulations',
      'Temperature-controlled shipping for frozen food, with real-time temperature monitoring',
      'DDU where everything up to destination is handled and the duty stays with you',
      'DDP where we carry the duties, the taxes and the logistics to the designated address',
    ],
    faqs: [
      {
        q: 'Which commodities count as sensitive or regulated?',
        a: 'New energy vehicles, energy storage products, pure batteries, solar energy equipment and frozen food. If you are unsure where your product sits, send the details and we will tell you which category it falls in before anything is quoted.',
      },
      {
        q: 'What do you need to quote a lithium battery shipment?',
        a: 'Exactly what the commodity is and whether the battery is loose, packed with the device or inside it; the battery type and the watt-hour or lithium content per unit; any test documentation you already hold, such as a UN38.3 summary; and the destination country, because regulated-goods rules differ by market.',
      },
      {
        q: 'Can you ship frozen food from China?',
        a: 'Yes. Frozen food moves in temperature-controlled shipping with real-time temperature monitoring, under DDU or DDP.',
      },
    ],
    related: ['air-freight-china-to-usa', 'ddp-shipping-china-to-usa', 'sea-freight-china-to-europe'],
  },
  {
    slug: 'sea-freight-china-to-australia',
    service: 'sea-freight',
    region: 'Oceania',
    title: 'Sea Freight from China to Australia',
    metaTitle: 'Sea Freight from China to Australia — FCL, LCL, DDU & DDP | Uni Power Logistics',
    metaDescription:
      'Ocean freight from China to Sydney and Melbourne — FCL or LCL, DDU or DDP, with air at 5–10 days and DHL, FedEx or UPS express when the schedule is tighter.',
    lede:
      'Container and consolidated ocean freight from China to Sydney (AUSYD) and Melbourne (AUMEL), with air freight at 5–10 days and express when the replenishment cannot wait for a vessel.',
    intro: [
      'Australia is served from the same Chinese export clusters as the rest of our network. Ocean freight runs as FCL or LCL into Sydney (AUSYD) and Melbourne (AUMEL), delivered under DDU or DDP to a warehouse, a commercial address or an Amazon fulfilment centre.',
      'When the stock position is tighter than a sailing allows, air freight reaches Australia in a published 5–10 days and express with DHL, FedEx or UPS covers FBA replenishment, samples and high-value parcels.',
    ],
    facts: [
      { label: 'Mode', value: 'Ocean freight FCL and LCL; air and express also available' },
      { label: 'Australian ports on our network', value: 'Sydney (AUSYD), Melbourne (AUMEL)' },
      { label: 'Air transit time', value: '5–10 days to Australia' },
      { label: 'Delivery terms', value: 'DDU and DDP, door to door' },
      { label: 'Amazon delivery', value: 'Australia is covered by our FBA delivery network' },
    ],
    included: [
      'Pickup from your supplier and export declaration in China',
      'FCL in 20ft or 40ft containers, or LCL consolidation for smaller volumes',
      'Destination customs clearance and duty payment under DDP',
      'Final-mile delivery to a warehouse, commercial address or Amazon fulfilment centre',
      'Air freight at 5–10 days when the schedule is tighter than a sailing',
      'Express with DHL, FedEx or UPS for samples and urgent replenishment',
    ],
    faqs: [
      {
        q: 'How long does shipping from China to Australia take?',
        a: 'Air freight is published at 5–10 days to Australia. Ocean transit is confirmed per shipment against the port pair and sailing that fits your ready date.',
      },
      {
        q: 'Can you deliver into Amazon fulfilment centres in Australia?',
        a: 'Yes. Australia is part of our Amazon delivery coverage, alongside Europe, the United States, the Middle East and South America.',
      },
      {
        q: 'Do you offer DDP terms to Australia?',
        a: 'Yes. Ocean, air and express shipments can move under DDU or DDP, with clearance and duty handled under DDP.',
      },
    ],
    related: ['sea-freight-china-to-usa', 'air-freight-china-to-usa', 'amazon-fba-shipping-from-china'],
  },
  {
    slug: 'china-to-europe-ftl-trucking',
    service: 'trucking',
    region: 'Europe',
    title: 'China–Europe Full Truck Load Trucking',
    metaTitle: 'China to Europe Full Truck Load (FTL) Trucking — DDU & DDP | Uni Power Logistics',
    metaDescription:
      'Door-to-door full truck load trucking from China into key European hubs, under DDU or DDP, for bulky, oversized or time-sensitive cargo that does not fit a container.',
    lede:
      'Dedicated full truck load trucking from China into key European hubs, under DDU or DDP, for cargo that is too bulky, too oversized or too time-sensitive for a shared container.',
    intro: [
      'FTL removes the container constraint. A dedicated truck takes cargo that will not fit a box, cannot be stacked, or needs to move on its own schedule, and it is routed to the European hub you actually need rather than to a port.',
      'Origin pickup and loading at the Chinese factory, cross-border clearance along the route, route optimisation, end-to-end tracking and final-mile delivery to a warehouse, a commercial address or an Amazon FBA facility are all part of the service, with localised European teams handling the delivery end.',
    ],
    facts: [
      { label: 'Mode', value: 'Road freight, full truck load' },
      { label: 'Coverage', value: 'Key European hubs' },
      { label: 'Delivery terms', value: 'DDU and DDP' },
      { label: 'Delivery points', value: 'Warehouses, commercial addresses, Amazon FBA facilities' },
      { label: 'Transit time', value: 'Confirmed per shipment' },
    ],
    included: [
      'Direct, flexible transit for bulk, oversized or time-sensitive cargo with no container constraints',
      'Origin pickup and loading at the Chinese factory',
      'Cross-border customs clearance along the route',
      'Route optimisation and end-to-end tracking',
      'Final-mile delivery to warehouses, commercial addresses or FBA facilities',
      'Localised European teams handling the delivery end',
    ],
    faqs: [
      {
        q: 'When is full truck load better than rail or sea?',
        a: 'When the cargo is bulky, oversized or time-sensitive enough that loading it into a shared container is the problem rather than the solution. A dedicated truck removes the container constraint and can be routed to the European hub you need.',
      },
      {
        q: 'Can an FTL delivery go to an Amazon warehouse?',
        a: 'Yes. FTL deliveries run to warehouses, commercial addresses and Amazon FBA facilities, with the local European team handling the delivery appointment.',
      },
      {
        q: 'Which European hubs does the trucking network cover?',
        a: 'The trucking network covers the key European hubs. Send us the destination city and we will confirm the routing and the delivery arrangement in the quotation.',
      },
    ],
    related: ['rail-freight-china-to-europe', 'ddp-shipping-china-to-europe', 'sea-freight-china-to-europe'],
  },
];

export const LANE_REGIONS = [...new Set(LANES.map((lane) => lane.region))];

export function getLane(slug) {
  return LANES.find((lane) => lane.slug === slug);
}

export function lanesForService(serviceSlug) {
  return LANES.filter((lane) => lane.service === serviceSlug);
}

/** Resolves the service behind a lane so pages can reuse its published detail. */
export function serviceOfLane(lane) {
  return getService(lane.service);
}
