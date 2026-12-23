import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone, Printer, UserPlus } from 'lucide-react';
import Hero from '../components/sections/Hero';
import MessageForm from '../components/quote/MessageForm';
import CtaBand from '../components/sections/CtaBand';
import SectionHead from '../components/common/SectionHead';
import { COMPANY, CONTACT, OFFICES } from '../data/company';
import './pages.css';

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Contact"
        title="Talk to a forwarder, not a chatbot"
        lede="WhatsApp is the fastest channel and most first enquiries arrive there. Email is better if you want the quotation in writing. Either way you reach the same team."
        breadcrumb={[]}
        current="Contact"
      />

      <section className="band band--tight" data-component="contact-channels">
        <div className="container">
          <div className="contact-grid">
            <article className="contact-card">
              <span className="t-caption">WhatsApp</span>
              <a className="contact-card__value" href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
                {CONTACT.whatsappDisplay}
              </a>
              <p className="t-body-sm t-muted">
                <MessageCircle size={16} aria-hidden="true" /> Fastest route to {CONTACT.contactName} and the shipment team.
              </p>
            </article>

            <article className="contact-card">
              <span className="t-caption">Email</span>
              <a className="contact-card__value" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
              <p className="t-body-sm t-muted">
                <Mail size={16} aria-hidden="true" /> Also {CONTACT.emailAlt} — best for documents and quotations in writing.
              </p>
            </article>

            <article className="contact-card">
              <span className="t-caption">Telephone</span>
              <a className="contact-card__value" href={CONTACT.phoneHref}>
                {CONTACT.phoneDisplay}
              </a>
              <p className="t-body-sm t-muted">
                <Phone size={16} aria-hidden="true" /> Shenzhen head office, China Standard Time (UTC+8).
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="band" data-component="contact-form">
        <div className="container form-layout">
          <div>
            <SectionHead
              eyebrow="Send a message"
              title="How can we help?"
              lede="This website stores nothing. Your message is written into an email draft or a WhatsApp message that you send yourself."
            />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <MessageForm />
            </div>
          </div>

          <aside className="form-aside">
            <div className="form-aside__card">
              <h2 className="t-heading-sm">Head office</h2>
              <p className="t-body-sm t-muted" style={{ marginTop: 'var(--s-xs)', display: 'flex', gap: 'var(--s-xs)' }}>
                <MapPin size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: 'var(--s-half)' }} />
                <address>
                  {COMPANY.legalName}
                  <br />
                  {COMPANY.hqAddress.lines.map((line) => (
                    <span key={line}>
                      {line}
                      <br />
                    </span>
                  ))}
                  Post code {COMPANY.postCode}
                </address>
              </p>
              <p className="t-body-sm t-muted" style={{ marginTop: 'var(--s-md)', display: 'flex', gap: 'var(--s-xs)' }}>
                <Printer size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: 'var(--s-half)' }} />
                Fax {CONTACT.faxDisplay}
              </p>
              <h2 className="t-heading-sm" style={{ marginTop: 'var(--s-lg)' }}>
                Also in
              </h2>
              <p className="t-body-sm t-muted" style={{ marginTop: 'var(--s-xs)' }}>
                {OFFICES.slice(1)
                  .map((office) => `${office.city} (${office.role.toLowerCase()})`)
                  .join(' · ')}
              </p>
            </div>

            <div className="form-aside__card">
              <h2 className="t-heading-sm">Customer registration</h2>
              <p className="t-body-sm t-muted" style={{ marginTop: 'var(--s-xs)' }}>
                Bookings, labelling and tracking run on our operations portal:
              </p>
              <p className="t-body-sm" style={{ marginTop: 'var(--s-xs)', overflowWrap: 'anywhere' }}>
                <a href={CONTACT.portal} target="_blank" rel="noreferrer">
                  ops.unipowerlogix.com
                </a>
              </p>
              <div className="band-head__actions" style={{ marginTop: 'var(--s-md)' }}>
                <a className="btn btn--register btn--block" href={CONTACT.portal} target="_blank" rel="noreferrer">
                  <UserPlus size={18} aria-hidden="true" />
                  {CONTACT.portalLabel}
                </a>
              </div>
            </div>

            <div className="form-aside__card">
              <h2 className="t-heading-sm">Ready to price a shipment?</h2>
              <p className="t-body-sm t-muted" style={{ marginTop: 'var(--s-xs)' }}>
                The quote form asks for the cargo details we need to come back with a routing and a price.
              </p>
              <div className="band-head__actions" style={{ marginTop: 'var(--s-md)' }}>
                <Link to="/quote" className="btn btn--primary btn--block">
                  Request a quote
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title="Send the shipment, not a placeholder"
        copy="Even a rough description — what it is, where it is going and when it is ready — is enough for us to tell you how it moves."
      />
    </>
  );
}
