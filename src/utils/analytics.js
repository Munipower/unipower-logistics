/**
 * GA4 measurement with Google Consent Mode v2.
 *
 * Consent defaults follow Google's regional model: visitors in the EEA, the
 * UK and Switzerland start with every consent type denied and only get
 * measured after accepting the cookie bar; everyone else starts granted and
 * can still decline. The choice is stored in localStorage and can be changed
 * later from the footer.
 */
const FALLBACK_GA4_ID = 'G-BT90MZ57J9';

export const GA4_MEASUREMENT_ID = (import.meta.env.VITE_GA4_ID || FALLBACK_GA4_ID || '').trim();

export const CONSENT_STORAGE_KEY = 'upl-cookie-consent';
export const OPEN_CONSENT_EVENT = 'upl:open-consent';

/** EEA member states plus the UK, Switzerland, Iceland, Liechtenstein and Norway. */
const EEA_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU',
  'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES',
  'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
];

const GRANTED = {
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted',
  analytics_storage: 'granted',
};

const DENIED = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
};

let initialised = false;

export function getStoredConsent() {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

function pushConsent(kind, payload) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('consent', kind, payload);
  }
}

/** Stores the choice and forwards it to Consent Mode. */
export function saveConsent(choice) {
  const value = choice === 'granted' ? 'granted' : 'denied';
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    /* private mode: the choice still applies for this page view */
  }
  pushConsent('update', value === 'granted' ? GRANTED : DENIED);
  return value;
}

/** Lets the footer link reopen the bar on any page. */
export function openConsentBanner() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}

export function initAnalytics() {
  if (typeof window === 'undefined' || initialised) return;
  initialised = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  pushConsent('default', GRANTED);
  pushConsent('default', { ...DENIED, region: EEA_REGIONS });

  const stored = getStoredConsent();
  if (stored === 'denied') pushConsent('update', DENIED);
  if (stored === 'granted') pushConsent('update', GRANTED);

  window.gtag('js', new Date());

  if (GA4_MEASUREMENT_ID) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
    document.head.appendChild(script);
    window.gtag('config', GA4_MEASUREMENT_ID, { send_page_view: false });
  }

  document.addEventListener('click', handleOutboundClick, true);
}

function handleOutboundClick(event) {
  const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!anchor) return;
  const href = anchor.getAttribute('href') || '';
  if (href.includes('wa.me')) trackEvent('contact_whatsapp_click', { link_url: href });
  else if (href.startsWith('tel:')) trackEvent('contact_phone_click');
  else if (href.startsWith('mailto:')) trackEvent('contact_email_click');
  else if (href.includes('ops.unipowerlogix.com')) trackEvent('portal_click');
}

export function trackPageView(path, title) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: title || document.title,
  });
}

export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}
