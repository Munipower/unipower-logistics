import { COMPANY, CONTACT } from './company.js';

/** Answers are limited to what the client publishes or states as policy. */
export const GENERAL_FAQS = [
  {
    q: 'How do I get a price?',
    a: 'Freight is quoted per enquiry. We do not publish rates, because the price depends on the mode, the volume, the commodity and the destination — send us the shipment details through the quote form or on WhatsApp and you will get a quotation for the shipment you actually have.',
  },
  {
    q: 'What do you need from me to quote a shipment?',
    a: 'The cargo type, the weight or volume, the carton count and dimensions, the pickup city in China, the full destination address or postcode, and the date the cargo will be ready. If the goods contain batteries or anything regulated, say so up front so the quotation reflects the correct routing.',
  },
  {
    q: 'Which destinations do you cover?',
    a: 'Our focus markets are North America, Europe, Australia and the Middle East, and we provide door-to-door service to the United States, Canada, Mexico, the United Kingdom, Germany, Spain, France, the Netherlands, Australia, the United Arab Emirates, Japan, India, Singapore and Thailand. Sea freight also reaches South America, Oceania, Southeast Asia and the Middle East.',
  },
  {
    q: 'What is the difference between DDU and DDP?',
    a: 'Under DDU (Delivered Duty Unpaid) we handle the shipment up to the destination and you keep the duty and the tax. Under DDP (Delivered Duty Paid) we carry the duty, the taxes and the destination charges, so the price you agree covers the cargo arriving at the door. We quote both.',
  },
  {
    q: 'Can you handle batteries and other regulated goods?',
    a: 'Yes. Sensitive and regulated cargo is one of our specialist services, covering new energy vehicles, energy storage products, pure batteries, solar energy equipment and frozen food, handled to IATA and IMDG standards and local safety rules, with a focus on the United States, Canada and selected EU countries.',
  },
  {
    q: 'Do you deliver into Amazon FBA warehouses?',
    a: 'Yes. Amazon FBA delivery covers Europe, the United States, Australia, the Middle East and South America, including cargo transfer into fulfilment centres, label printing, inventory replenishment and order fulfilment. We also run express into Amazon warehouses for replenishment.',
  },
  {
    q: 'Do you deliver to private and commercial addresses?',
    a: 'Yes. Under DDU or DDP the final-mile leg runs to Amazon warehouses, commercial addresses and residential addresses. Tell us which it is when you request the quote, because it changes the destination charges.',
  },
  {
    q: 'Can you collect from my supplier?',
    a: 'Yes. We collect from the factory or the supplier, handle the export declaration, and consolidate, label or palletise the cargo as the shipment requires. If you buy from several suppliers, our Chinese operation warehouses receive from each one and combine the goods.',
  },
  {
    q: 'Where are your warehouses?',
    a: 'We operate eight warehouses across China — Shenzhen, Shanghai, Ningbo, Tianjin, Qingdao, Xiamen, Guangzhou and Yiwu — and an overseas warehouse network in the United States, Canada, the United Kingdom, Germany, Spain and Australia.',
  },
  {
    q: 'How do I register as a customer?',
    a: `Customer registration runs on our operations portal at ${CONTACT.portal}. Registering there gives you the booking, labelling, tracking and receipt functions of the E-POWER platform; if you would rather talk to someone first, message us on WhatsApp or send a quote request.`,
  },
  {
    q: 'What are your payment terms?',
    a: 'Our published terms are T/T. The exact schedule is confirmed with the quotation.',
  },
  {
    q: 'Are you a licensed forwarder?',
    a: `Yes. ${COMPANY.legalName} was founded in ${COMPANY.founded} and is ${COMPANY.licence.toLowerCase()} as an international freight forwarding and supply chain service provider. We are also TÜV Rheinland verified, and our Alibaba.com storefront carries Supplier Assessment and Onsite Check verification.`,
  },
];
