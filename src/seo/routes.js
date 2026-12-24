import { SERVICES } from '../data/services';
import { LANES } from '../data/lanes';
import { ARTICLES } from '../data/articles';

/** Every indexable path. Feeds the prerenderer and the generated sitemap. */
export const STATIC_PATHS = ['/', '/services', '/lanes', '/network', '/platform', '/about', '/quote', '/contact', '/faq', '/privacy'];

export const ALL_PATHS = [
  '/',
  '/services',
  ...SERVICES.map((service) => `/services/${service.slug}`),
  '/lanes',
  ...LANES.map((lane) => `/lanes/${lane.slug}`),
  '/network',
  '/platform',
  '/about',
  '/quote',
  '/contact',
  '/faq',
  '/privacy',
  '/articles',
  ...ARTICLES.map((article) => `/articles/${article.slug}`),
];
