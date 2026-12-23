import { UserPlus } from 'lucide-react';
import { CONTACT } from '../../data/company';
import './sections.css';

/**
 * Introduces the customer operations portal as a first-class destination. The
 * portal is an external link, never an embedded flow.
 *
 * @param {Object} props
 * @param {string} props.title
 * @param {string} props.copy
 */
export default function PortalBanner({ title, copy }) {
  return (
    <aside className="portal-banner" data-component="portal-banner">
      <div>
        <h2 className="t-heading-md">{title}</h2>
        <p className="portal-banner__copy">{copy}</p>
      </div>
      <div className="portal-banner__actions">
        <a className="btn btn--register" href={CONTACT.portal} target="_blank" rel="noreferrer">
          <UserPlus size={18} aria-hidden="true" />
          {CONTACT.portalLabel}
        </a>
        <a className="btn btn--secondary" href={CONTACT.storefront} target="_blank" rel="noreferrer">
          B2B storefront
        </a>
      </div>
    </aside>
  );
}
