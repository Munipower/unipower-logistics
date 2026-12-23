/**
 * Company identity, contact routes and verified credentials.
 *
 * Every value traces to the client's own website (unipowerlogix.com), their
 * Alibaba.com storefront, or contact details supplied directly by the client.
 * Do not add memberships, awards, certifications, transit times or statistics
 * that are not in this set.
 */

export const COMPANY = {
  legalName: 'Shenzhen Uni Power Logistics Co., Ltd.',
  brand: 'Uni Power Logistics',
  founded: 'March 2013',
  registeredCapital: 'RMB 5 million',
  licence: 'Approved by the Ministry of Commerce of the PRC',
  businessScope:
    'Domestic and international freight forwarding, supply chain management, logistics project planning and design, customs clearance, warehousing and distribution, and door-to-door delivery.',
  focusMarkets: 'North America, Europe, Australia and the Middle East',
  postCode: '518000',
  icp: '粤ICP备17053988号',
  hqAddress: {
    lines: ['6F, E-Cube Plaza, Hongmian Road', 'Liuyue Community, Henggang Town', 'Longgang District, Shenzhen, China'],
    postCode: '518000',
  },
};

export const CONTACT = {
  contactName: 'Muriel Chan',
  email: 'muriel@unipowerlogix.com',
  emailAlt: 'info@unipowerlogistics.com.cn',
  phoneDisplay: '+86 755 2589 8350',
  phoneHref: 'tel:+8675525898350',
  faxDisplay: '+86 755 8266 4362',
  whatsappDisplay: '+86 159 8660 3307',
  whatsappHref: 'https://wa.me/8615986603307',
  portal: 'http://ops.unipowerlogix.com/',
  portalLabel: 'Customer registration',
  website: 'http://www.unipowerlogix.com',
  storefront: 'https://unipowerlogix.en.alibaba.com/',
  storefrontLabel: 'unipowerlogix.en.alibaba.com',
};

export const OFFICES = [
  {
    city: 'Shenzhen',
    role: 'Head office',
    lines: ['6F, E-Cube Plaza, Hongmian Road', 'Liuyue Community, Henggang Town', 'Longgang District, 518000'],
  },
  { city: 'Hong Kong', role: 'Branch office', lines: ['Hong Kong SAR'] },
  { city: 'Shanghai', role: 'Representative office', lines: ['Shanghai, China'] },
  { city: 'Ningbo', role: 'Representative office', lines: ['Ningbo, Zhejiang, China'] },
];

export const ORIGIN_HUBS = [
  'Shenzhen',
  'Shanghai',
  'Ningbo',
  'Tianjin',
  'Qingdao',
  'Xiamen',
  'Guangzhou',
  'Yiwu',
];

/** Figures used on the navy statistics band. */
export const STATS = [
  { value: '2013', label: 'Founded in Shenzhen' },
  { value: '26', label: 'European countries on the rail service' },
  { value: '8', label: 'Operation warehouses across China' },
  { value: '100%', label: 'On-time shipment rate on our B2B storefront' },
];

/** Post-hero credibility strip. Verified facts only — no client logos exist. */
export const CREDIBILITY = [
  { value: 'TÜV Rheinland', label: 'Third-party verified company', lead: true },
  { value: '13 years', label: 'Freight forwarding out of China' },
  { value: '≤3 hours', label: 'Typical response time to enquiries' },
  { value: 'Tens of thousands', label: 'Shipments into Amazon warehouses and 3PL hubs' },
];

export const CREDENTIALS = [
  { label: 'Verification', value: 'TÜV Rheinland verified' },
  {
    label: 'Storefront checks',
    value: 'Alibaba Supplier Assessment and Onsite Check — supplier visited by Alibaba.com and legal status confirmed by a third-party verification company',
  },
  { label: 'Storefront rating', value: '5.0 from 12 reviews' },
  { label: 'On-time shipment', value: '100% on our Alibaba.com storefront' },
  { label: 'Response time', value: 'Within 3 hours' },
  { label: 'Repeat purchase', value: '21% of B2B buyers reorder' },
  { label: 'Company size', value: '11–50 people, 101–500 m² of premises' },
  { label: 'Nearest ports', value: 'Shenzhen Port and Hong Kong Port' },
  { label: 'Payment terms', value: 'T/T' },
  { label: 'Customisation MOQ', value: '10' },
];

export const COMPANY_FACTS = [
  { label: 'Legal name', value: COMPANY.legalName },
  { label: 'Founded', value: `${COMPANY.founded}, registered capital ${COMPANY.registeredCapital}` },
  { label: 'Licence', value: COMPANY.licence },
  { label: 'Business scope', value: COMPANY.businessScope },
  { label: 'Head office', value: 'Longgang District, Shenzhen, China' },
  { label: 'Offices', value: 'Hong Kong branch; representative offices in Shanghai and Ningbo' },
  { label: 'Focus markets', value: COMPANY.focusMarkets },
];

/** The company's own four-word philosophy, in their own words. */
export const PHILOSOPHY = [
  { word: 'Rigorousness', gloss: 'The paperwork and the packing are checked before the cargo moves.' },
  { word: 'Pragmatism', gloss: 'We recommend the routing that fits the shipment, not the one that is easiest to sell.' },
  { word: 'Aggressiveness', gloss: 'Since 2023 that has meant building a Class 9 battery consolidation service.' },
  { word: 'Integrity-Win', gloss: 'The price we quote is the price you are invoiced against.' },
];
