/** Canonical origin and shared SEO defaults for the production domain. */
export const SITE_URL = 'https://unipowerlogix.org';

export const SITE_NAME = 'Uni Power Logistics';

export const DEFAULT_TITLE =
  'Uni Power Logistics — freight forwarding and door-to-door shipping from China';

export const DEFAULT_DESCRIPTION =
  'Shenzhen Uni Power Logistics is an international freight forwarding and supply chain service provider approved by the Ministry of Commerce of the PRC. Sea, rail, air, truck and express freight, DDU and DDP door-to-door delivery, Amazon FBA fulfilment and sensitive cargo handling from China to North America, Europe, Australia and the Middle East.';

export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/images/og-cover.jpg`;

export const OG_IMAGE_WIDTH = '1200';
export const OG_IMAGE_HEIGHT = '630';

export const OG_LOCALE = 'en_US';

/** Canonical URL for a pathname: apex origin, no trailing slash except the root. */
export function canonicalFor(pathname) {
  if (!pathname || pathname === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${pathname.replace(/\/+$/, '')}`;
}
