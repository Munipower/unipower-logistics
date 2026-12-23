import { Link } from 'react-router-dom';
import { Mail, MessageCircle, UserPlus } from 'lucide-react';
import { CONTACT } from '../data/company';
import { NAV_LINKS } from '../data/navigation';
import { FREIGHT_MODES } from '../data/services';
import './pages.css';

export default function NotFoundPage() {
  return (
    <section className="not-found" data-component="not-found">
      <div className="container">
        <div className="prose">
          <p className="t-display not-found__code">404</p>
          <h1 className="t-display-sm" style={{ marginTop: 'var(--s-md)' }}>
            That page has moved, or never existed
          </h1>
          <p className="t-body-lg t-muted" style={{ marginTop: 'var(--s-md)' }}>
            The link you followed does not point anywhere on this site. Everything you might have been looking for is one click
            away — and if it is not, tell us what you were after and we will send it to you.
          </p>

          <div className="not-found__actions">
            <Link to="/quote" className="btn btn--primary">
              Request a quote
            </Link>
            <Link to="/services" className="btn btn--secondary">
              All services
            </Link>
            <a className="btn btn--whatsapp" href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp
            </a>
            <a className="btn btn--secondary" href={CONTACT.portal} target="_blank" rel="noreferrer">
              <UserPlus size={18} aria-hidden="true" />
              {CONTACT.portalLabel}
            </a>
          </div>

          <div className="not-found__links">
            <p className="t-eyebrow">Freight modes</p>
            <ul className="link-list">
              {FREIGHT_MODES.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`}>{service.name}</Link>
                </li>
              ))}
            </ul>
            <p className="t-eyebrow" style={{ marginTop: 'var(--s-md)' }}>
              The rest of the site
            </p>
            <ul className="link-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`}>
                  <Mail size={14} aria-hidden="true" /> {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
