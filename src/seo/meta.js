import { getService } from '../data/services';
import { getLane } from '../data/lanes';
import { getArticle } from '../data/articles';
import { GENERAL_FAQS } from '../data/faqs';
import { COMPANY } from '../data/company';
import { SITE_URL, SITE_NAME, DEFAULT_TITLE, DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, canonicalFor } from './site';

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const PAGES = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  '/services': {
    title: 'Services — five freight modes and three specialist services | Uni Power Logistics',
    description:
      'Sea freight, China–Europe rail, air freight, FTL trucking, DHL/FedEx/UPS express, sensitive goods, oversize cargo and warehousing with Amazon delivery.',
  },
  '/articles': {
    title: 'Insights — freight notes for importers | Uni Power Logistics',
    description:
      'Practical notes on moving cargo out of China: DDP and DDU, China–Europe rail transit, documentation and the questions that come up before a booking.',
  },
  '/lanes': {
    title: 'Trade lanes — shipping from China by destination and mode | Uni Power Logistics',
    description:
      'Sea, rail, air, express and trucking lanes from China to the USA, Europe, Australia and the Middle East: ports, transit windows, terms and what each lane includes.',
  },
  '/network': {
    title: 'Network and coverage — destinations, corridors and origin hubs | Uni Power Logistics',
    description:
      'Door-to-door markets, rail corridors and Chinese origin hubs: Los Angeles, New York, Hamburg, Rotterdam, Jebel Ali, Singapore, Sydney and more.',
  },
  '/platform': {
    title: 'E-POWER platform — FBA, dropshipping and overseas warehouse online | Uni Power Logistics',
    description:
      'E-POWER connects sellers, buyers, operators and carriers for Amazon FBA, dropshipping and overseas warehouse operations.',
  },
  '/about': {
    title: 'About — Shenzhen Uni Power Logistics, forwarding since 2013',
    description:
      'Founded in March 2013 and approved by the Ministry of Commerce of the PRC, with a Hong Kong branch and offices in Shanghai and Ningbo.',
  },
  '/quote': {
    title: 'Request a quote — send your cargo details | Uni Power Logistics',
    description:
      'Send cargo type, route, mode and delivery terms and we come back with routing and a price. No obligation, and no rates are published because every shipment is quoted individually.',
  },
  '/contact': {
    title: 'Contact Uni Power Logistics — WhatsApp, email and telephone',
    description:
      'Talk to Uni Power Logistics on WhatsApp, by email or telephone, or visit the office at E-Cube Plaza, Longgang District, Shenzhen.',
  },
  '/faq': {
    title: 'Frequently asked questions | Uni Power Logistics',
    description:
      'Answers on quoting, DDP and DDU, Amazon FBA delivery, lithium batteries, customer registration and documentation.',
  },
  '/privacy': {
    title: 'Privacy and cookies | Uni Power Logistics',
    description:
      'What unipowerlogix.org collects, how Google Analytics cookies are controlled by Consent Mode, and how visitors in Europe can change their choice.',
  },
};

function notFound() {
  return {
    title: `Page not found | ${SITE_NAME}`,
    description: 'The page you requested does not exist. Browse the services, coverage or contact routes instead.',
    canonical: null,
    image: DEFAULT_OG_IMAGE,
    noindex: true,
    jsonLd: [],
  };
}

function breadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function serviceSchema(service, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.cardLine,
    url,
    provider: { '@id': ORG_ID },
    areaServed: ['North America', 'Europe', 'Australia', 'Middle East'],
  };
}

function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GENERAL_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

/**
 * @param {string} pathname
 * @returns {{title: string, description: string, canonical: string|null, image: string, noindex: boolean, jsonLd: Array<Object>}}
 */
export function getRouteMeta(pathname = '/') {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (clean.startsWith('/services/')) {
    const service = getService(clean.slice('/services/'.length));
    if (!service) return notFound();
    const url = canonicalFor(clean);
    return {
      title: `${service.name} | ${SITE_NAME}`,
      description: service.cardLine,
      canonical: url,
      image: DEFAULT_OG_IMAGE,
      noindex: false,
      jsonLd: [
        serviceSchema(service, url),
        breadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Services', url: `${SITE_URL}/services` },
          { name: service.name, url },
        ]),
      ],
    };
  }

  if (clean.startsWith('/articles/')) {
    const article = getArticle(clean.slice('/articles/'.length));
    if (!article) return notFound();
    const url = canonicalFor(clean);
    return {
      title: `${article.title} | Uni Power Logistics`,
      description: article.description,
      canonical: url,
      image: DEFAULT_OG_IMAGE,
      noindex: false,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: article.title,
          description: article.description,
          datePublished: article.date,
          dateModified: article.updated || article.date,
          author: { '@id': ORG_ID },
          publisher: { '@id': ORG_ID },
          mainEntityOfPage: url,
          url,
        },
        breadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Insights', url: `${SITE_URL}/articles` },
          { name: article.title, url },
        ]),
      ],
    };
  }

  if (clean.startsWith('/lanes/')) {
    const lane = getLane(clean.slice('/lanes/'.length));
    if (!lane) return notFound();
    const url = canonicalFor(clean);
    return {
      title: lane.metaTitle,
      description: lane.metaDescription,
      canonical: url,
      image: DEFAULT_OG_IMAGE,
      noindex: false,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: lane.title,
          description: lane.metaDescription,
          url,
          provider: { '@id': ORG_ID },
          areaServed: lane.region,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: lane.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        },
        breadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Trade lanes', url: `${SITE_URL}/lanes` },
          { name: lane.title, url },
        ]),
      ],
    };
  }

  const page = PAGES[clean];
  if (!page) return notFound();

  const jsonLd = [];
  if (clean === '/faq') jsonLd.push(faqSchema());
  if (clean !== '/') {
    jsonLd.push(
      breadcrumb([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: page.title.split(' — ')[0].split(' | ')[0], url: canonicalFor(clean) },
      ])
    );
  }

  return {
    title: page.title,
    description: page.description,
    canonical: canonicalFor(clean),
    image: DEFAULT_OG_IMAGE,
    noindex: false,
    jsonLd,
  };
}

/** Shared Organization / WebSite nodes, also embedded statically in index.html. */
export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: COMPANY.brand,
  legalName: COMPANY.legalName,
  url: `${SITE_URL}/`,
  foundingDate: '2013-03',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '6F, E-Cube Plaza, Hongmian Road, Liuyue Community, Henggang Town, Longgang District',
    addressLocality: 'Shenzhen',
    addressRegion: 'Guangdong',
    postalCode: COMPANY.postCode,
    addressCountry: 'CN',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+86-755-25898350',
      email: 'muriel@unipowerlogix.com',
      contactType: 'sales',
      availableLanguage: ['English', 'Chinese'],
    },
  ],
  sameAs: ['https://unipowerlogix.en.alibaba.com/', 'https://www.unipowerlogix.com/'],
};

export const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: COMPANY.brand,
  url: `${SITE_URL}/`,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en',
};
