import { Link } from 'react-router-dom';
import { Mail, MessageCircle, UserPlus } from 'lucide-react';
import { CONTACT } from '../../data/company';
import './sections.css';

/**
 * Closes every route with all three conversions. Nothing claims the site sent
 * anything — the request completes in the visitor's own client.
 *
 * @param {Object} props
 * @param {string} props.title
 * @param {string} props.lede
 * @param {boolean} [props.showQuote] Set false on the quote route, where the form is already on the page.
 */
export default function CtaBand({ title, lede, showQuote = true }) {
  return (
    <section className="cta-band on-dark" data-component="cta-band">
      <div className="container">
        <div className="cta-band__grid">
          <div>
            <h2 className="t-display-sm">{title}</h2>
            <p className="t-body-lg cta-band__lede">{lede}</p>
          </div>
          <div>
            <div className="cta-band__actions">
              {showQuote ? (
                <Link to="/quote" className="btn btn--primary">
                  Request a quote
                </Link>
              ) : null}
              <a className="btn btn--secondary" href={CONTACT.portal} target="_blank" rel="noreferrer">
                <UserPlus size={18} aria-hidden="true" />
                {CONTACT.portalLabel}
              </a>
              <a className="btn btn--whatsapp" href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
            <div className="cta-band__direct">
              <a href={`mailto:${CONTACT.email}`}>
                <Mail size={16} aria-hidden="true" /> {CONTACT.email}
              </a>
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
