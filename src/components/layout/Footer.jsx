import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone, Printer } from 'lucide-react';
import { COMPANY, CONTACT, ORIGIN_HUBS, OFFICES } from '../../data/company';
import { FOOTER_LINKS, LANE_LINKS } from '../../data/navigation';
import { openConsentBanner } from '../../utils/analytics';
import './layout.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" data-component="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <span className="site-footer__heading">Uni Power Logistics</span>
            <p>
              {COMPANY.legalName} is an international freight forwarding and supply chain service provider{' '}
              {COMPANY.licence.toLowerCase()}, moving cargo from China to {COMPANY.focusMarkets} since 2013.
            </p>
            <div style={{ display: 'grid', gap: 'var(--s-xs)', marginTop: 'var(--s-lg)' }}>
              <span className="footer-row">
                <MapPin size={16} aria-hidden="true" />
                <address>
                  {COMPANY.hqAddress.lines.join(', ')} · {COMPANY.postCode}
                </address>
              </span>
              <span className="footer-row">
                <Mail size={16} aria-hidden="true" />
                <span>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                  <br />
                  <a href={`mailto:${CONTACT.emailAlt}`}>{CONTACT.emailAlt}</a>
                </span>
              </span>
              <span className="footer-row">
                <Phone size={16} aria-hidden="true" />
                <span>
                  <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a> · {CONTACT.contactName}
                </span>
              </span>
              <span className="footer-row">
                <Printer size={16} aria-hidden="true" />
                <span>Fax {CONTACT.faxDisplay}</span>
              </span>
              <span className="footer-row">
                <MessageCircle size={16} aria-hidden="true" />
                <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
                  WhatsApp {CONTACT.whatsappDisplay}
                </a>
              </span>
            </div>
          </div>

          <div>
            <span className="site-footer__heading">Company</span>
            <ul className="site-footer__list">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="site-footer__heading">Freight modes</span>
            <ul className="site-footer__list">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="site-footer__heading">Specialist</span>
            <ul className="site-footer__list">
              {FOOTER_LINKS.specialist.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
            <span className="site-footer__heading" style={{ marginTop: 'var(--s-lg)' }}>
              In China
            </span>
            <p>{ORIGIN_HUBS.join(' · ')}</p>
            <span className="site-footer__heading" style={{ marginTop: 'var(--s-lg)' }}>
              Trade lanes
            </span>
            <ul className="site-footer__list">
              {LANE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/lanes">All trade lanes</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__legal">
          <p>
            Offices: {OFFICES.map((office) => `${office.city} (${office.role.toLowerCase()})`).join(' · ')} · TÜV Rheinland verified ·
            Payment terms T/T
          </p>
          <p>
            <a href={CONTACT.portal} target="_blank" rel="noreferrer">
              {CONTACT.portalLabel}
            </a>{' '}
            ·{' '}
            <a href={CONTACT.storefront} target="_blank" rel="noreferrer">
              {CONTACT.storefrontLabel}
            </a>{' '}
            ·{' '}
            <a href={CONTACT.website} target="_blank" rel="noreferrer">
              unipowerlogix.com
            </a>{' '}
            ·{' '}
            <Link to="/privacy">Privacy and cookies</Link>{' '}
            ·{' '}
            <button type="button" className="site-footer__linkbtn" onClick={openConsentBanner}>
              Cookie settings
            </button>
          </p>
          <p>
            © {year} {COMPANY.legalName} · {COMPANY.icp}
          </p>
        </div>
      </div>
    </footer>
  );
}
