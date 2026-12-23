/**
 * Coverage data.
 *
 * Destination ports are real UN/LOCODEs. Mode coverage reflects the services the
 * client publishes for each region; transit windows appear only where the client
 * publishes one, and every other row reads `Confirmed per shipment` rather than
 * carrying an invented number.
 */

export const DESTINATION_NOTE =
  'Routing, transit window and price are confirmed for each shipment. Send us the cargo details and we will quote the actual route rather than a generic lane.';

export const LANE_REGIONS = [
  {
    id: 'north-america',
    label: 'North America',
    lanes: [
      { destination: 'Los Angeles', code: 'USLAX', modes: ['Sea', 'Air', 'Express'], transit: 'Air 3–7 days' },
      { destination: 'New York', code: 'USNYC', modes: ['Sea', 'Air', 'Express'], transit: 'Air 3–7 days' },
      { destination: 'Vancouver', code: 'CAVAN', modes: ['Sea', 'Air', 'Express'], transit: 'Air 3–7 days' },
      { destination: 'Toronto', code: 'CATOR', modes: ['Sea', 'Air', 'Express'], transit: 'Air 3–7 days' },
      { destination: 'Manzanillo', code: 'MXZLO', modes: ['Sea'], transit: 'Confirmed per shipment' },
    ],
  },
  {
    id: 'europe',
    label: 'Europe',
    lanes: [
      { destination: 'Felixstowe', code: 'GBFXT', modes: ['Sea', 'Rail', 'Air', 'Truck', 'Express'], transit: 'Rail 15–22 days · Air 3–7 days' },
      { destination: 'Hamburg', code: 'DEHAM', modes: ['Sea', 'Rail', 'Air', 'Truck', 'Express'], transit: 'Rail 15–22 days · Air 3–7 days' },
      { destination: 'Rotterdam', code: 'NLRTM', modes: ['Sea', 'Rail', 'Air', 'Truck', 'Express'], transit: 'Rail 15–22 days · Air 3–7 days' },
      { destination: 'Gdańsk', code: 'PLGDN', modes: ['Sea', 'Rail', 'Truck'], transit: 'Rail 15–22 days' },
      { destination: 'Le Havre', code: 'FRLEH', modes: ['Sea', 'Rail', 'Air', 'Truck'], transit: 'Rail 15–22 days · Air 3–7 days' },
      { destination: 'Valencia', code: 'ESVLC', modes: ['Sea', 'Rail', 'Air', 'Truck'], transit: 'Rail 15–22 days · Air 3–7 days' },
      { destination: 'Genoa', code: 'ITGOA', modes: ['Sea', 'Rail', 'Truck'], transit: 'Rail 15–22 days' },
    ],
  },
  {
    id: 'middle-east-asia',
    label: 'Middle East & Asia',
    lanes: [
      { destination: 'Jebel Ali', code: 'AEJEA', modes: ['Sea', 'Air', 'Express'], transit: 'Air 5–10 days' },
      { destination: 'Jeddah', code: 'SAJED', modes: ['Sea', 'Air'], transit: 'Air 5–10 days' },
      { destination: 'Tokyo', code: 'JPTYO', modes: ['Air', 'Express'], transit: 'Confirmed per shipment' },
      { destination: 'Nhava Sheva', code: 'INNSA', modes: ['Express'], transit: 'Confirmed per shipment' },
      { destination: 'Singapore', code: 'SGSIN', modes: ['Sea', 'Express'], transit: 'Confirmed per shipment' },
      { destination: 'Bangkok', code: 'THBKK', modes: ['Sea', 'Express'], transit: 'Confirmed per shipment' },
    ],
  },
  {
    id: 'oceania',
    label: 'Oceania',
    lanes: [
      { destination: 'Sydney', code: 'AUSYD', modes: ['Sea', 'Air', 'Express'], transit: 'Air 5–10 days' },
      { destination: 'Melbourne', code: 'AUMEL', modes: ['Sea', 'Air', 'Express'], transit: 'Air 5–10 days' },
    ],
  },
  {
    id: 'south-america',
    label: 'South America',
    lanes: [
      { destination: 'Santos', code: 'BRSSZ', modes: ['Sea'], transit: 'Confirmed per shipment' },
      { destination: 'Cartagena', code: 'COCTG', modes: ['Sea'], transit: 'Confirmed per shipment' },
    ],
  },
];

/** Only what the client publishes: three fixed corridors and two crossings. */
export const CORRIDORS = ['West corridor', 'Central corridor', 'East corridor'];

export const CROSSINGS = ['Alashankou', 'Horgos'];

export const CORRIDOR_NOTE =
  'The rail service runs along three fixed corridors — West, Central and East — crossing at Alashankou and Horgos, and reaching 26 European countries with hubs in Germany, Poland, France, the Netherlands and Spain. We confirm which corridor and crossing applies to your destination when we quote the shipment.';

export const MARKET_DISTRIBUTION = [
  { region: 'North America', share: 55 },
  { region: 'Western Europe', share: 15 },
  { region: 'Oceania', share: 10 },
  { region: 'Eastern Europe', share: 4 },
  { region: 'South America', share: 3 },
  { region: 'Others', share: 13 },
];

export const DESTINATIONS_NOT_SHOWN = [
  'United States',
  'Canada',
  'Mexico',
  'United Kingdom',
  'Germany',
  'Spain',
  'France',
  'Netherlands',
  'Australia',
  'United Arab Emirates',
  'Japan',
  'India',
  'Singapore',
  'Thailand',
];
