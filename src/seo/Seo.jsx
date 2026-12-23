import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteMeta } from './meta';
import { SITE_NAME, OG_LOCALE, OG_IMAGE_WIDTH, OG_IMAGE_HEIGHT } from './site';

function upsertMeta(name, content) {
  let element = document.head.querySelector(`meta[name="${name}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute('name', name);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertProperty(property, content) {
  let element = document.head.querySelector(`meta[property="${property}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute('property', property);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    if (link) link.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(nodes) {
  const existing = document.getElementById('route-json-ld');
  if (existing) existing.remove();
  if (!nodes.length) return;
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = 'route-json-ld';
  script.textContent = JSON.stringify(nodes.length === 1 ? nodes[0] : nodes);
  document.head.appendChild(script);
}

/** Keeps title, description, canonical, Open Graph and JSON-LD in step with the route. */
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);

    document.title = meta.title;
    upsertMeta('description', meta.description);
    upsertMeta('robots', meta.noindex ? 'noindex, follow' : 'index, follow');
    upsertCanonical(meta.canonical);

    upsertProperty('og:title', meta.title);
    upsertProperty('og:description', meta.description);
    upsertProperty('og:type', 'website');
    upsertProperty('og:site_name', SITE_NAME);
    upsertProperty('og:locale', OG_LOCALE);
    upsertProperty('og:image', meta.image);
    upsertProperty('og:image:width', OG_IMAGE_WIDTH);
    upsertProperty('og:image:height', OG_IMAGE_HEIGHT);
    if (meta.canonical) upsertProperty('og:url', meta.canonical);

    upsertMeta('twitter:card', 'summary_large_image');
    upsertMeta('twitter:title', meta.title);
    upsertMeta('twitter:description', meta.description);
    upsertMeta('twitter:image', meta.image);

    upsertJsonLd(meta.jsonLd);
  }, [pathname]);

  return null;
}
