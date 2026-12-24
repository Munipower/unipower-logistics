import Hero from '../components/sections/Hero';
import { COMPANY, CONTACT } from '../data/company';
import './pages.css';

const SECTIONS = [
  {
    heading: 'Who is responsible for your data',
    body: [
      `${COMPANY.legalName} ("Uni Power Logistics", "we") operates unipowerlogix.org. For questions about this notice or about personal data we hold, write to ${CONTACT.email} or to our registered office at ${COMPANY.hqAddress.lines.join(', ')}.`,
    ],
  },
  {
    heading: 'What this website collects',
    body: [
      'unipowerlogix.org is a static brochure site. It has no login, no shopping cart and no database of its own. We only receive personal data in two situations: (1) you send it to us on purpose, or (2) you allow analytics cookies.',
      'When you send it on purpose — through the quote form, the contact form, e-mail, WhatsApp or the customer registration portal — we receive what you choose to give us: name, company, e-mail, phone or WhatsApp number, origin and destination, cargo description and any attachment. Those messages arrive in our e-mail inbox or in WhatsApp; the forms on this site do not store a copy.',
    ],
  },
  {
    heading: 'Cookies and analytics',
    body: [
      'We use Google Analytics 4 to understand which freight pages are read and which forms are started. GA4 sets first-party cookies such as _ga and _ga_<container-id> only when analytics storage is granted.',
      'For visitors in the European Economic Area, the United Kingdom and Switzerland, every consent type starts as "denied" (Google Consent Mode v2). No analytics cookie is written and only cookieless, aggregated pings are processed until you press "Accept analytics". Visitors elsewhere start with analytics enabled and can decline it at any time.',
      'You can change your choice whenever you like with the "Cookie settings" link in the footer of every page. Your choice is stored in your browser under the key upl-cookie-consent; it is not sent to us.',
    ],
  },
  {
    heading: 'Why we use it and how long',
    body: [
      'Analytics data helps us decide which services and trade lanes to write about. The legal basis is your consent (Article 6(1)(a) GDPR) for visitors in the regions above, and our legitimate interest in measuring a business website elsewhere.',
      'Google Analytics retains event-level data for the GA4 default of 14 months. Enquiry correspondence is kept for as long as needed to quote, arrange and support a shipment, and afterwards for the period required by Chinese accounting and tax law.',
    ],
  },
  {
    heading: 'Who else sees it',
    body: [
      'Our analytics provider is Google Ireland Limited / Google LLC; data may be processed outside your country under the European Commission\'s Standard Contractual Clauses. Our e-mail and messaging providers process correspondence on our behalf. We do not sell personal data and we do not run advertising or remarketing tags on this site.',
    ],
  },
  {
    heading: 'Your rights',
    body: [
      'If you are in the EEA or the UK you can ask for access, correction, deletion, restriction, portability, or object to processing, and you can withdraw consent at any time without affecting earlier processing. Send the request to ' + CONTACT.email + '; we answer within one month. You also have the right to complain to your local data-protection authority.',
    ],
  },
  {
    heading: 'Changes',
    body: ['This notice was last updated in December 2026. Material changes will be published on this page.'],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Hero
        eyebrow="Legal"
        title="Privacy and cookies"
        lede="What unipowerlogix.org collects, why, and how visitors in Europe control analytics before any cookie is written."
        breadcrumb={[{ label: 'Home', to: '/' }]}
        current="Privacy and cookies"
      />
      <section className="band">
        <div className="container" style={{ maxWidth: 780 }}>
          {SECTIONS.map((section) => (
            <div key={section.heading} style={{ marginBottom: 'var(--s-xl)' }}>
              <h2 style={{ fontSize: 'var(--fs-heading-sm)', marginBottom: 'var(--s-xs)' }}>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} style={{ color: 'var(--c-ink-muted)', lineHeight: 1.65, marginBottom: 'var(--s-sm)' }}>
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
