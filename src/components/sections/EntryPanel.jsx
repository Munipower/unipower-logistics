import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageCircle, UserPlus } from 'lucide-react';
import { CONTACT } from '../../data/company';
import { FREIGHT_MODES } from '../../data/services';
import './sections.css';

/**
 * The hero entry panel: a mode tablist whose selection changes the readout and
 * the recommended action without a page load. Tabs wrap at 375px and each keeps
 * a 44px target.
 */
export default function EntryPanel() {
  const [active, setActive] = useState(FREIGHT_MODES[0].slug);
  const baseId = useId();
  const mode = FREIGHT_MODES.find((service) => service.slug === active) ?? FREIGHT_MODES[0];

  const onKeyDown = (event) => {
    const index = FREIGHT_MODES.findIndex((service) => service.slug === active);
    let next = null;
    if (event.key === 'ArrowRight') next = (index + 1) % FREIGHT_MODES.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + FREIGHT_MODES.length) % FREIGHT_MODES.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = FREIGHT_MODES.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(FREIGHT_MODES[next].slug);
    document.getElementById(`${baseId}-tab-${FREIGHT_MODES[next].slug}`)?.focus();
  };

  return (
    <div className="entry-panel" data-component="hero-entry-panel">
      <h2 className="t-heading-sm entry-panel__title">Start a shipment</h2>

      <div className="entry-panel__tabs" role="tablist" aria-label="Freight mode" onKeyDown={onKeyDown}>
        {FREIGHT_MODES.map((service) => (
          <button
            key={service.slug}
            id={`${baseId}-tab-${service.slug}`}
            type="button"
            role="tab"
            className="entry-panel__tab"
            aria-selected={service.slug === active}
            aria-controls={`${baseId}-panel`}
            tabIndex={service.slug === active ? 0 : -1}
            onClick={() => setActive(service.slug)}
          >
            {service.tabLabel}
          </button>
        ))}
      </div>

      <div className="entry-panel__readout" id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${mode.slug}`}>
        <p>{mode.cardLine}</p>
        <div className="entry-panel__facts">
          {mode.chips.map((chip) => (
            <span className="chip-status" key={chip}>
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="entry-panel__actions">
        <Link to="/quote" className="btn btn--primary">
          Request a quote
        </Link>
        <a className="btn btn--register" href={CONTACT.portal} target="_blank" rel="noreferrer">
          <UserPlus size={18} aria-hidden="true" />
          {CONTACT.portalLabel}
        </a>
      </div>

      <div className="entry-panel__direct">
        <Link className="link-more" to={`/services/${mode.slug}`}>
          {mode.name}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <a className="link-more" href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
          <MessageCircle size={16} aria-hidden="true" />
          WhatsApp
        </a>
        <a className="link-more" href={`mailto:${CONTACT.email}`}>
          <Mail size={16} aria-hidden="true" />
          Email
        </a>
      </div>
    </div>
  );
}
