import { CONTACT } from '../data/company';

/**
 * Assembles the plain-text lead summary carried by the email draft and the
 * WhatsApp handoff, so a visitor never types the details twice. The site never
 * transmits this itself — the visitor's own client does.
 *
 * @param {Array<[string, string]>} rows
 * @returns {string}
 */
export function buildLeadBody(rows) {
  const lines = rows
    .filter(([, value]) => value !== '' && value !== undefined && value !== null)
    .map(([label, value]) => `${label}: ${value}`);
  return [`Enquiry for ${CONTACT.email}`, '', ...lines, '', '— Composed on the Uni Power Logistics website'].join('\n');
}

/**
 * @param {string} subject
 * @param {string} body
 * @returns {string}
 */
export function buildMailtoUrl(subject, body) {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * @param {string} text
 * @returns {string}
 */
export function buildWhatsAppUrl(text) {
  return `${CONTACT.whatsappHref}?text=${encodeURIComponent(text)}`;
}

/**
 * @param {string} text
 * @returns {Promise<boolean>} Whether the clipboard write succeeded.
 */
export async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
