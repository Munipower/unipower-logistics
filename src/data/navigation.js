import { FREIGHT_MODES, SPECIALIST_SERVICES } from './services.js';

/** Grouped navigation — the group words match the on-page section words. */
export const NAV_GROUPS = [
  {
    id: 'freight',
    label: 'Freight modes',
    href: '/services',
    items: FREIGHT_MODES.map((service) => ({
      label: service.name,
      to: `/services/${service.slug}`,
      hint: service.cardLine,
    })),
  },
  {
    id: 'specialist',
    label: 'Specialist services',
    href: '/services',
    items: SPECIALIST_SERVICES.map((service) => ({
      label: service.name,
      to: `/services/${service.slug}`,
      hint: service.cardLine,
    })),
  },
];

export const NAV_LINKS = [
  { label: 'Network', to: '/network' },
  { label: 'Platform', to: '/platform' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_LINKS = {
  company: [
    { label: 'About us', to: '/about' },
    { label: 'Network & coverage', to: '/network' },
    { label: 'E-POWER platform', to: '/platform' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Contact', to: '/contact' },
    { label: 'Request a quote', to: '/quote' },
  ],
  services: [
    { label: 'All services', to: '/services' },
    ...FREIGHT_MODES.map((service) => ({ label: service.name, to: `/services/${service.slug}` })),
  ],
  specialist: SPECIALIST_SERVICES.map((service) => ({ label: service.name, to: `/services/${service.slug}` })),
};
