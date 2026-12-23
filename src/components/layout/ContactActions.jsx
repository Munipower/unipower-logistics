import { Link } from 'react-router-dom';
import { FileText, MessageCircle, Phone, UserPlus } from 'lucide-react';
import { CONTACT } from '../../data/company';
import './layout.css';

/**
 * Persistent actions. The sticky bar owns the phone form factor below 640px and
 * the float takes over above it, so the two never occupy the same space. The
 * right-hand rail is a wide-viewport enhancement on data-heavy routes only,
 * where it sits outside the content container.
 *
 * @param {Object} props
 * @param {boolean} [props.showRail]
 */
export default function ContactActions({ showRail = false }) {
  return (
    <>
      <a
        className="whatsapp-fab"
        href={CONTACT.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={`Message Uni Power Logistics on WhatsApp at ${CONTACT.whatsappDisplay}`}
        data-component="whatsapp-fab"
      >
        <MessageCircle size={24} aria-hidden="true" />
      </a>

      <nav className="sticky-actions" aria-label="Quick actions" data-component="sticky-actions">
        <a className="sticky-actions__btn" href={CONTACT.phoneHref}>
          <Phone size={20} aria-hidden="true" />
          Call
        </a>
        <a className="sticky-actions__btn" href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
          <MessageCircle size={20} aria-hidden="true" />
          WhatsApp
        </a>
        <Link className="sticky-actions__btn sticky-actions__btn--accent" to="/quote">
          <FileText size={20} aria-hidden="true" />
          Quote
        </Link>
      </nav>

      {showRail ? (
        <nav className="action-rail" aria-label="Page actions" data-component="action-rail">
          <Link className="action-rail__btn" to="/quote">
            <FileText size={20} aria-hidden="true" />
            Quote
          </Link>
          <a className="action-rail__btn" href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
            <MessageCircle size={20} aria-hidden="true" />
            WhatsApp
          </a>
          <a className="action-rail__btn" href={CONTACT.portal} target="_blank" rel="noreferrer">
            <UserPlus size={20} aria-hidden="true" />
            Register
          </a>
        </nav>
      ) : null}
    </>
  );
}
