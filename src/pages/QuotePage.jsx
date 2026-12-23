import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone, UserPlus } from 'lucide-react';
import Hero from '../components/sections/Hero';
import QuoteForm from '../components/quote/QuoteForm';
import CtaBand from '../components/sections/CtaBand';
import SectionHead from '../components/common/SectionHead';
import { CONTACT } from '../data/company';
import './pages.css';

const NEXT_STEPS = [
  'We read the cargo details and check the routing, the corridor and the modes available.',
  'An account contact comes back with a quotation, and with any question we still need answered.',
  'Once you confirm, we book the shipment and send the collection instructions.',
];

export default function QuotePage() {
  return (
    <>
      <Hero
        eyebrow="Request a quote"
        title="Tell us what you are shipping"
        lede="Freight is quoted per shipment, so the more of this you can fill in the more accurate the price. The six fields marked with an asterisk are the ones we cannot quote without."
        breadcrumb={[]}
        current="Request a quote"
      />

      <section className="band" data-component="quote-section">
        <div className="container form-layout">
          <div>
            <SectionHead
              eyebrow="Shipment details"
              title="Quote request"
              lede="This website stores nothing. When you submit, your request is written into an email draft or a WhatsApp message that you send yourself — so you can see exactly what we receive."
            />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <QuoteForm />
            </div>
          </div>

          <aside className="form-aside">
            <div className="form-aside__card">
              <h2 className="t-heading-sm">What happens next</h2>
              <ol className="step-list">
                {NEXT_STEPS.map((step, index) => (
                  <li key={step}>
                    <span className="step-list__index">Step {index + 1}</span>
                    <p className="step-list__body">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="form-aside__card">
              <h2 className="t-heading-sm">Rather not use a form?</h2>
              <p className="t-body-sm t-muted" style={{ marginTop: 'var(--s-xs)' }}>
                Message {CONTACT.contactName} directly — most first enquiries arrive on WhatsApp.
              </p>
              <div className="band-head__actions" style={{ marginTop: 'var(--s-md)' }}>
                <a className="btn btn--whatsapp" href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircle size={18} aria-hidden="true" />
                  WhatsApp
                </a>
                <a className="btn btn--secondary" href={`mailto:${CONTACT.email}`}>
                  <Mail size={18} aria-hidden="true" />
                  Email
                </a>
                <a className="btn btn--secondary" href={CONTACT.phoneHref}>
                  <Phone size={18} aria-hidden="true" />
                  {CONTACT.phoneDisplay}
                </a>
                <a className="btn btn--register" href={CONTACT.portal} target="_blank" rel="noreferrer">
                  <UserPlus size={18} aria-hidden="true" />
                  {CONTACT.portalLabel}
                </a>
              </div>
            </div>

            <p className="t-caption">
              Sending batteries or other regulated cargo? Read the{' '}
              <Link to="/services/sensitive-goods">sensitive and regulated cargo</Link> service first — it saves a round of
              questions.
            </p>
          </aside>
        </div>
      </section>

      <CtaBand
        showQuote={false}
        title="A forwarder answers, not an autoresponder"
        copy="Register on the operations portal to manage shipments yourself, or reach the team directly on WhatsApp or by email."
      />
    </>
  );
}
