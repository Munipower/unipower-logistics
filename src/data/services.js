/**
 * The eight services, split into freight modes and specialist services.
 *
 * Scope, equipment, corridors, carrier and airline relationships and every
 * transit window below come from the client's own published material. Where the
 * client publishes no transit window, the value is the explicit string used by
 * `TRANSIT_UNKNOWN` rather than an invented number.
 */

import { IMAGES } from './images.js';

export const TRANSIT_UNKNOWN = 'Confirmed per shipment';

export const SERVICE_GROUPS = [
  {
    id: 'freight',
    label: 'Freight modes',
    lede: 'The five ways cargo leaves China: sea, rail, air, road and express.',
  },
  {
    id: 'specialist',
    label: 'Specialist services',
    lede: 'Cargo that needs a different routing, a different container, or a warehouse at both ends.',
  },
];

export const SERVICES = [
  {
    slug: 'sea-freight',
    tabLabel: 'Sea',
    name: 'Sea Freight DDU & DDP',
    group: 'freight',
    cardLine: 'Full-container and less-than-container ocean freight, with duties handled or left to you.',
    lede:
      'End-to-end ocean freight for FCL and LCL shipments, delivered under DDU or DDP. Long-term partnerships with the major carriers secure slot capacity, stable transit times and routing that survives port congestion.',
    chips: ['FCL', 'LCL', 'DDU', 'DDP'],
    media: {
      kind: 'image',
      src: IMAGES.oceanFreight,
      alt: 'Gantry cranes loading a container vessel at a deep-sea terminal during blue hour',
      caption: 'Ocean freight — illustrative industry photography',
    },
    specs: [
      { label: 'Mode', value: 'Ocean freight, FCL and LCL' },
      { label: 'Delivery terms', value: 'DDU (Delivered Duty Unpaid) and DDP (Delivered Duty Paid)' },
      { label: 'Carrier partnerships', value: 'OOCL, Hapag-Lloyd, COSCO, EVERGREEN, TSL LINE, WANHAI, RCL' },
      { label: 'Coverage', value: 'North America, Europe, South America, Oceania, Southeast Asia, Middle East' },
      { label: 'Transit time', value: TRANSIT_UNKNOWN },
      { label: 'Container types', value: '20ft and 40ft, including open-top, flat-rack and platform for non-standard cargo' },
    ],
    capabilities: [
      'Premium slot capacity and stable transit times through long-term carrier partnerships',
      'Dedicated FCL containers for bulk, heavy or high-volume cargo, with door-to-door oversight',
      'LCL consolidation with cargo grouping, customs clearance and last-mile distribution',
      'Origin warehousing and customs declaration before departure',
      'Destination customs clearance and duty payment when the shipment moves under DDP',
      'Final-mile delivery to a warehouse, factory, commercial address or Amazon fulfilment centre',
    ],
    requirements: [
      'Cargo type and whether the goods contain batteries or other regulated items',
      'Weight or volume, and the carton count with dimensions if you have them',
      'The pickup city in China and the full destination address or postcode',
      'When the cargo will be ready, and whether you want DDU or DDP terms',
    ],
    faqs: [
      {
        q: 'Should I ship FCL or LCL?',
        a: 'FCL gives you a sealed container and is the better choice once your volume approaches a meaningful share of the box, or when the cargo is valuable, fragile or bulky. LCL is the cost-effective route for smaller volumes, samples and mid-sized orders, where we consolidate your cargo with compatible freight.',
      },
      {
        q: 'What is the difference between DDU and DDP?',
        a: 'Under DDU we handle the shipment up to the destination but the duty and tax stay with you. Under DDP we carry the duty, the taxes and the destination charges as well, so the price you agree is the cost of the cargo arriving at the door.',
      },
      {
        q: 'Can you collect from my supplier instead of a port?',
        a: 'Yes. We collect from the factory or the supplier, handle the export declaration, consolidate or load the container, and take it through to the destination address you nominate.',
      },
    ],
  },
  {
    slug: 'rail-freight',
    tabLabel: 'Rail',
    name: 'China–Europe Rail Freight',
    group: 'freight',
    cardLine: 'The China–Europe Railway Express as 20ft or 40ft FCL and LCL, under DDU or DDP.',
    lede:
      'We use the China–Europe Railway Express — the corridor the industry calls the Steel Camel Caravan — to reach 26 European countries through the West, Central and East corridors, crossing at Alashankou and Horgos.',
    chips: ['20ft', '40ft', 'DDU', 'DDP'],
    media: {
      kind: 'schematic',
      id: 'rail-corridors',
      caption: 'Corridor schematic — origin hubs, border crossings and European destinations',
    },
    specs: [
      { label: 'Mode', value: 'Rail, China–Europe Railway Express' },
      { label: 'Delivery terms', value: 'DDU and DDP' },
      { label: 'Container types', value: '20ft and 40ft FCL, plus LCL consolidation with no minimum volume' },
      { label: 'Corridors', value: 'West, Central and East corridors' },
      { label: 'Border crossings', value: 'Alashankou and Horgos' },
      { label: 'European coverage', value: '26 countries' },
      { label: 'Rail hubs', value: 'Germany, Poland, France, the Netherlands and Spain' },
      { label: 'Transit time', value: '15–22 days' },
    ],
    capabilities: [
      'FCL containers sealed at origin and delivered intact along fixed rail corridors',
      'LCL consolidation for small-batch, sample or medium-volume cargo with no minimum volume constraints',
      'Pickup from Chinese factories with customised packaging for the rail leg',
      'AEO-certified customs teams handling European import clearance',
      'Duty calculation and payment under DDP, or DDU where you keep the duty',
      'Last-mile delivery to warehouses, Amazon FBA centres or commercial addresses',
      'GPS tracking, a dedicated account manager and full insurance cover',
    ],
    requirements: [
      'The destination country and city, so we can confirm which corridor and hub applies',
      'Whether you want FCL or LCL, and the volume you expect',
      'The cargo type and any batteries or regulated goods inside the shipment',
      'The pickup city in China and the ready date',
    ],
    faqs: [
      {
        q: 'When does rail beat sea and air?',
        a: 'Rail sits between the two. Our published figures put the corridor at 15–22 days, roughly 40–50% faster than sea freight, at rates about 60–70% below air freight. It is the right answer when sea is too slow and air is too expensive.',
      },
      {
        q: 'Which European countries does the rail service reach?',
        a: 'The service covers 26 European countries with hubs in Germany, Poland, France, the Netherlands and Spain. Tell us the destination city and we will confirm the corridor, the crossing and the delivery arrangement.',
      },
      {
        q: 'Is there a minimum volume for LCL?',
        a: 'No. The LCL consolidation service has no minimum volume constraints, which makes it workable for a first trial order or a small replenishment.',
      },
    ],
  },
  {
    slug: 'air-freight',
    tabLabel: 'Air',
    name: 'Air Freight DDU & DDP',
    group: 'freight',
    cardLine: 'Priority air uplift on partner airlines, delivered under DDU or DDP.',
    lede:
      'Air freight for consignments where the schedule matters more than the unit cost, booked through partner airlines that give us priority slots and competitive rates.',
    chips: ['Air', 'DDU', 'DDP'],
    media: {
      kind: 'image',
      src: IMAGES.airFreight,
      alt: 'Cargo aircraft on an airport apron being loaded with wrapped air-cargo pallets',
      caption: 'Air freight — illustrative industry photography',
    },
    specs: [
      { label: 'Mode', value: 'Air freight, including charter and consolidated services' },
      { label: 'Delivery terms', value: 'DDU and DDP' },
      { label: 'Airline partnerships', value: 'COSCO Air, CMA CGM Air, EVA Air, Qatar Airways' },
      { label: 'Coverage', value: 'North America, Europe, Australia, Japan, the UAE and Saudi Arabia' },
      { label: 'Transit time', value: '3–7 days to North America and Europe; 5–10 days to Australia, the UAE and Saudi Arabia' },
      { label: 'Handling', value: 'Airport-to-airport, airport-to-door or fully door-to-door' },
    ],
    capabilities: [
      'Priority slots and competitive rates through long-term airline partnerships',
      'Charter and regular flight solutions for larger air consignments',
      'Consolidated LCL air freight for smaller volumes',
      'Origin pickup and export declaration before the flight',
      'Destination customs clearance and duty payment under DDP',
      'Final-mile delivery to a warehouse, FBA centre or commercial address',
    ],
    requirements: [
      'Chargeable weight and the number of pieces, or the volume if you do not have the weight yet',
      'The destination airport, city or full address',
      'Whether the cargo contains batteries, liquids or other regulated goods',
      'The date the cargo must arrive by, if you have a hard deadline',
    ],
    faqs: [
      {
        q: 'How fast is the air service?',
        a: 'Our published transit windows are 3–7 days to North America and Europe, and 5–10 days to Australia, the UAE and Saudi Arabia, measured door to door under DDP.',
      },
      {
        q: 'Can you fly batteries?',
        a: 'Battery cargo needs handling to IATA standards and, in many cases, a specific routing. We run a dedicated sensitive and regulated cargo service for pure batteries, energy storage products and battery-powered goods — tell us what is inside the shipment and we will confirm what is possible.',
      },
      {
        q: 'Do you handle the destination clearance?',
        a: 'Yes. Under DDP we clear the shipment at destination, pay the duty and taxes, and deliver to the address you nominate.',
      },
    ],
  },
  {
    slug: 'trucking',
    tabLabel: 'Truck',
    name: 'China–Europe Full Truck Load',
    group: 'freight',
    cardLine: 'Door-to-door FTL trucking into key European hubs, without container constraints.',
    lede:
      'Full truck load trucking from China into Europe, delivered under DDU or DDP. The dedicated trucking network covers the key European hubs and removes the container constraints that limit oversized or time-sensitive cargo.',
    chips: ['FTL', 'DDU', 'DDP'],
    media: {
      kind: 'image',
      src: IMAGES.intermodalTrucking,
      alt: 'Container semi-trailer backed into a warehouse loading dock at dawn with the dock door open',
      caption: 'China–Europe FTL — illustrative industry photography',
    },
    specs: [
      { label: 'Mode', value: 'Road freight, full truck load' },
      { label: 'Delivery terms', value: 'DDU and DDP' },
      { label: 'Coverage', value: 'Key European hubs' },
      { label: 'Delivery points', value: 'Warehouses, commercial addresses and Amazon FBA facilities' },
      { label: 'On the ground', value: 'Localised European teams' },
      { label: 'Transit time', value: TRANSIT_UNKNOWN },
    ],
    capabilities: [
      'Direct, flexible transit for bulk, oversized or time-sensitive cargo with no container constraints',
      'Origin pickup and loading at the Chinese factory',
      'Cross-border customs clearance along the route',
      'Route optimisation and end-to-end tracking',
      'Final-mile delivery to warehouses, commercial addresses or FBA facilities',
      'Localised European teams handling the delivery end',
    ],
    requirements: [
      'Cargo dimensions, weight and whether it can be stacked',
      'The destination city and the receiving address or warehouse',
      'Whether the goods need DDU or DDP terms',
      'The loading date at origin and any delivery window at destination',
    ],
    faqs: [
      {
        q: 'When is FTL better than rail or sea?',
        a: 'When the cargo is bulky, oversized or time-sensitive enough that loading it into a shared container is the problem rather than the solution. A dedicated truck removes the container constraint and can be routed to the European hub you actually need.',
      },
      {
        q: 'Can a full truck be delivered to an Amazon warehouse?',
        a: 'Yes. FTL deliveries run to warehouses, commercial addresses and Amazon FBA facilities, with the local European team handling the delivery appointment.',
      },
      {
        q: 'Which European hubs do you cover?',
        a: 'The trucking network covers the key European hubs. Send us the destination city and we will confirm the routing and the delivery arrangement.',
      },
    ],
  },
  {
    slug: 'express',
    tabLabel: 'Express',
    name: 'Express with DHL, FedEx & UPS',
    group: 'freight',
    cardLine: 'Courier uplift for FBA replenishment, samples and high-value parcels.',
    lede:
      'International express through DHL, FedEx and UPS, built around Amazon FBA and cross-border e-commerce sellers, with door-to-door DDU and DDP cover from pickup to the final address.',
    chips: ['Express', 'DDU', 'DDP'],
    media: {
      kind: 'schematic',
      id: 'express-channels',
      caption: 'Channel schematic — the three carriers and the door-to-door chain',
    },
    specs: [
      { label: 'Mode', value: 'International express' },
      { label: 'Carriers', value: 'DHL, FedEx and UPS' },
      { label: 'Delivery terms', value: 'DDU and DDP' },
      { label: 'Coverage', value: 'North America, Europe, Australia, the Middle East and Asia' },
      { label: 'Delivery points', value: 'Amazon warehouses, commercial addresses and residential addresses' },
      { label: 'Transit time', value: TRANSIT_UNKNOWN },
    ],
    capabilities: [
      'Negotiated rates through DHL, FedEx and UPS',
      'Real-time end-to-end tracking on every parcel',
      'Origin pickup, customs clearance and duty handling under DDP',
      'Final-mile delivery to Amazon warehouses, commercial addresses and residential addresses',
      'Built for urgent samples, high-value goods and FBA inventory replenishment',
      'A dedicated account manager for sellers shipping regularly',
    ],
    requirements: [
      'Piece count, weight and dimensions of each parcel',
      'The destination: an Amazon warehouse code, a business address or a residential address',
      'The declared value, which drives the duty calculation under DDP',
      'Whether the goods contain batteries',
    ],
    faqs: [
      {
        q: 'Can you deliver straight into an Amazon warehouse?',
        a: 'Yes. Express is the usual route for FBA inventory replenishment, and deliveries run to Amazon warehouses as well as commercial and residential addresses.',
      },
      {
        q: 'Do you deliver to a private address?',
        a: 'Yes. Under DDU or DDP we deliver to Amazon warehouses, commercial addresses and residential addresses — the last-mile leg is included in the door-to-door service.',
      },
      {
        q: 'Which carrier will you use?',
        a: 'We hold negotiated rates with DHL, FedEx and UPS and pick the carrier that fits the destination, the weight and the deadline. Tell us the requirement and we will confirm the channel in the quotation.',
      },
    ],
  },
  {
    slug: 'sensitive-goods',
    name: 'Sensitive & Regulated Cargo',
    group: 'specialist',
    cardLine: 'New energy vehicles, energy storage, pure batteries, solar equipment and frozen food.',
    lede:
      'High-risk and special commodities handled to IATA and IMDG standards and local safety rules: new energy vehicles, energy storage products, pure batteries, solar energy equipment and frozen food.',
    chips: ['Class 9', 'IATA', 'IMDG'],
    media: {
      kind: 'image',
      src: IMAGES.dgBattery,
      alt: 'Lithium battery modules, power banks and a folded e-scooter on a steel bench in a packing bay',
      caption: 'Regulated cargo handling — illustrative industry photography',
    },
    specs: [
      { label: 'Mode', value: 'Multi-modal, routed to the commodity' },
      { label: 'Standards', value: 'IATA and IMDG, plus local safety standards at origin and destination' },
      { label: 'Delivery terms', value: 'DDU and DDP' },
      { label: 'Commodities', value: 'New energy vehicles, energy storage products, pure batteries, solar energy equipment, frozen food' },
      { label: 'Coverage', value: 'United States, Canada and selected EU countries' },
      { label: 'Frozen food', value: 'Temperature-controlled shipping with real-time temperature monitoring' },
    ],
    capabilities: [
      'Strict compliance with IATA and IMDG standards and local regulations',
      'Routing selected for the commodity rather than forced into a standard box',
      'Temperature-controlled shipping for frozen food with real-time temperature monitoring',
      'Under DDU, everything up to destination is handled and the duty and tax stay with you',
      'Under DDP, we carry the duties, the taxes and the logistics through to the designated address',
      'Delivery to a warehouse, a factory or a commercial location',
    ],
    requirements: [
      'Exactly what the commodity is, and whether the battery is loose, packed with the device or inside it',
      'The battery type and the watt-hour or lithium content per unit',
      'Any test documentation you already hold, such as a UN38.3 summary',
      'The destination country, because regulated-goods rules differ by market',
    ],
    faqs: [
      {
        q: 'Which commodities do you classify as sensitive?',
        a: 'New energy vehicles, energy storage products, pure batteries, solar energy equipment and frozen food. If you are unsure whether your product falls into a regulated category, send us the product details and we will tell you which category it sits in before anything is quoted.',
      },
      {
        q: 'Can you ship frozen food?',
        a: 'Yes. Frozen food moves in temperature-controlled shipping with real-time temperature monitoring, which is the part of that service that actually protects the cargo.',
      },
      {
        q: 'Where can regulated cargo be delivered?',
        a: 'Our published coverage for sensitive goods focuses on the United States, Canada and selected EU countries, delivered under DDU or DDP to a warehouse, a factory or a commercial location.',
      },
    ],
  },
  {
    slug: 'oversize-cargo',
    name: 'Oversize & Project Cargo',
    group: 'specialist',
    cardLine: 'Large, heavy and non-standard goods on open-top, flat-rack and platform equipment.',
    lede:
      'Large, heavy, lengthy, bulky and non-standard goods that need special handling, moved as FCL on specialised equipment or consolidated as LCL, under DDU or DDP.',
    chips: ['FCL', 'LCL', 'DDU', 'DDP'],
    media: {
      kind: 'schematic',
      id: 'oversize-equipment',
      caption: 'Equipment schematic — the container types used for non-standard cargo',
    },
    specs: [
      { label: 'Mode', value: 'Ocean freight as FCL and LCL consolidation' },
      { label: 'Delivery terms', value: 'DDU and DDP' },
      { label: 'Equipment', value: 'Open-top, flat-rack and platform containers' },
      { label: 'Handling', value: 'Professional loading, bracing, lashing and securing' },
      { label: 'Delivery', value: 'Any warehouse, factory or designated address' },
      { label: 'Transit time', value: TRANSIT_UNKNOWN },
    ],
    capabilities: [
      'Non-standard cargo routed onto equipment that can actually be loaded and secured',
      'Professional loading, bracing, lashing and securing at origin',
      'LCL consolidation of oversize cargo with compatible goods where that is the cheaper route',
      'Pickup and special handling before the export declaration',
      'International shipping, destination clearance and tax handling',
      'Final delivery to any warehouse, factory or designated address',
    ],
    requirements: [
      'Dimensions, weight and centre of gravity for every piece',
      'Whether each piece can be lifted, rolled or must be skidded',
      'Any lifting points, and the equipment available at origin and destination',
      'The destination address, and whether there is access for the receiving equipment',
    ],
    faqs: [
      {
        q: 'What equipment do you use for oversize cargo?',
        a: 'Open-top containers for cargo that is too tall to load through a standard door, flat-rack for cargo that is too wide or cannot be packed inside, and platform containers for pieces that only need a base. The choice is driven by the dimensions and the lifting points.',
      },
      {
        q: 'Can oversize cargo move as LCL?',
        a: 'Sometimes. Where the pieces allow it, we consolidate oversize cargo with compatible goods to avoid paying for a whole container. Where they do not, FCL on specialised equipment is the correct answer.',
      },
      {
        q: 'Do you handle the securing?',
        a: 'Yes. Loading, bracing, lashing and securing are part of the service, because that is where oversize shipments fail.',
      },
    ],
  },
  {
    slug: 'warehousing',
    name: 'Global Warehousing & Amazon Delivery',
    group: 'specialist',
    cardLine: 'Overseas warehouses and eight Chinese operation warehouses feeding Amazon fulfilment centres.',
    lede:
      'Overseas warehouse space in six markets and eight operation warehouses across China, with the transfer, labelling and replenishment work that gets inventory into Amazon fulfilment centres.',
    chips: ['Overseas warehouse', 'FBA', 'Fulfilment'],
    media: {
      kind: 'image',
      src: IMAGES.fbaWarehouse,
      alt: 'Cartons stacked on a pallet with blank shipping labels inside a fulfilment warehouse',
      caption: 'Warehousing and fulfilment — illustrative industry photography',
    },
    specs: [
      { label: 'Overseas warehouses', value: 'United States, Canada, United Kingdom, Germany, Spain, Australia' },
      {
        label: 'Chinese operation warehouses',
        value: 'Shenzhen, Shanghai, Ningbo, Tianjin, Qingdao, Xiamen, Guangzhou, Yiwu',
      },
      { label: 'Amazon FBA delivery', value: 'Europe, the United States, Australia, the Middle East and South America' },
      { label: 'Services', value: 'Cargo transfer to Amazon fulfilment centres, label printing, inventory replenishment, order fulfilment' },
      { label: 'Storage', value: 'Advanced storage facilities with professional inventory management systems' },
      { label: 'On the ground', value: 'Experienced local teams in each overseas market' },
    ],
    capabilities: [
      'Overseas warehouse receiving, storage and local distribution',
      'Cargo transfer from our overseas warehouses into Amazon fulfilment centres',
      'Label printing and re-labelling for FBA requirements',
      'Inventory replenishment planning so the next shipment is ready before the stock runs out',
      'Order fulfilment for sellers who hold stock overseas',
      'Eight Chinese operation warehouses covering the main export clusters',
    ],
    requirements: [
      'Which Amazon marketplace and fulfilment centre you are shipping into',
      'Whether the goods need to be stored first or moved straight through',
      'The supplier list, if we are receiving from several factories',
      'Whether you need labelling, palletising or order fulfilment as well',
    ],
    faqs: [
      {
        q: 'Which markets have an overseas warehouse?',
        a: 'The overseas warehouse network covers the United States, Canada, the United Kingdom, Germany, Spain and Australia, each with local teams and inventory management.',
      },
      {
        q: 'Can you receive from several of my suppliers?',
        a: 'Yes. Our Chinese operation warehouses in Shenzhen, Shanghai, Ningbo, Tianjin, Qingdao, Xiamen, Guangzhou and Yiwu receive from your suppliers, consolidate the goods and prepare them for the main leg.',
      },
      {
        q: 'Do you handle Amazon FBA labelling?',
        a: 'Yes. Label printing and re-labelling are part of the FBA delivery service, alongside cargo transfer into the fulfilment centre and inventory replenishment.',
      },
    ],
  },
];

export const FREIGHT_MODES = SERVICES.filter((service) => service.group === 'freight');
export const SPECIALIST_SERVICES = SERVICES.filter((service) => service.group === 'specialist');

export function getService(slug) {
  return SERVICES.find((service) => service.slug === slug);
}
