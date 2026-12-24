/**
 * GA4 measurement for the single-page site.
 *
 * The measurement ID is read from the build environment (`VITE_GA4_ID`) and
 * falls back to the literal below so it can also be pasted in directly.
 * While it is empty nothing is loaded, no cookie is set and no request leaves
 * the browser — the site stays fully functional without analytics.
 */
const FALLBACK_GA4_ID = 'G-BT90MZ57J9';

export const GA4_MEASUREMENT_ID = (import.meta.env.VITE_GA4_ID || FALLBACK_GA4_ID || '').trim();

let ready = false;

function gtag() {
  window.dataLayer.push(arguments);
}

/** Loads gtag.js once and wires delegated click tracking for contact actions. */
export function initAnalytics() {
  if (typeof window === 'undefined' || ready || !GA4_MEASUREMENT_ID) return;
  ready = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA4_MEASUREMENT_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  document.addEventListener('click', handleClick, true);
}

/** One event per tracked link, keyed by destination rather than by component. */
function handleClick(event) {
  const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!link) return;
  const href = link.getAttribute('href') || '';
  let name = null;

  if (href.includes('wa.me/')) name = 'contact_whatsapp_click';
  else if (href.startsWith('tel:')) name = 'contact_phone_click';
  else if (href.startsWith('mailto:')) name = 'contact_email_click';
  else if (href.includes('ops.unipowerlogix.com')) name = 'portal_click';

  if (!name) return;
  trackEvent(name, { link_url: href, page_path: window.location.pathname });
}

export function trackPageView(pathname, title) {
  if (!ready) return;
  gtag('event', 'page_view', {
    page_path: pathname,
    page_location: window.location.href,
    page_title: title || document.title,
  });
}

export function trackEvent(name, params = {}) {
  if (!ready) return;
  gtag('event', name, params);
}
