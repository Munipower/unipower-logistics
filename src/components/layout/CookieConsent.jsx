import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStoredConsent, saveConsent, OPEN_CONSENT_EVENT } from '../../utils/analytics';
import './consent.css';

/**
 * Cookie choices bar. Rendered only in the browser (after mount) so the
 * prerendered HTML stays identical for every visitor.
 */
export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!getStoredConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const decide = (choice) => {
    saveConsent(choice);
    setOpen(false);
  };

  return (
    <section className="consent-bar" role="dialog" aria-label="Cookie choices">
      <div className="consent-bar__inner">
        <p className="consent-bar__text">
          <strong>Cookies for measurement.</strong> We use Google Analytics to see which freight pages are read and which
          forms are used. Visitors in the EEA, the UK and Switzerland are only measured after accepting.{' '}
          <Link to="/privacy">Privacy and cookies</Link>
        </p>
        <div className="consent-bar__actions">
          <button type="button" className="consent-bar__btn consent-bar__btn--quiet" onClick={() => decide('denied')}>
            Decline
          </button>
          <button type="button" className="consent-bar__btn consent-bar__btn--accept" onClick={() => decide('granted')}>
            Accept analytics
          </button>
        </div>
      </div>
    </section>
  );
}
