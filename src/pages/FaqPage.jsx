import { Link } from 'react-router-dom';
import Hero from '../components/sections/Hero';
import Accordion from '../components/common/Accordion';
import CtaBand from '../components/sections/CtaBand';
import SectionHead from '../components/common/SectionHead';
import { GENERAL_FAQS } from '../data/faqs';
import { FREIGHT_MODES } from '../data/services';
import './pages.css';

export default function FaqPage() {
  return (
    <>
      <Hero
        eyebrow="Frequently asked questions"
        title="The questions we answer before a first shipment"
        lede="If your question is not here, WhatsApp us — you will get a straight answer rather than a brochure."
        breadcrumb={[]}
        current="FAQ"
      />

      <section className="band" data-component="faq">
        <div className="container form-layout">
          <div>
            <SectionHead eyebrow="Answers" title={`${GENERAL_FAQS.length} questions buyers ask us most`} />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <Accordion items={GENERAL_FAQS} />
            </div>
          </div>

          <aside className="form-aside">
            <div className="form-aside__card">
              <h2 className="t-heading-sm">Still unsure?</h2>
              <p className="t-body-sm t-muted" style={{ marginTop: 'var(--s-xs)' }}>
                Describe the shipment in your own words. We will tell you which mode makes sense, what it needs, and what it costs.
              </p>
              <div className="band-head__actions" style={{ marginTop: 'var(--s-md)' }}>
                <Link to="/quote" className="btn btn--primary btn--block">
                  Request a quote
                </Link>
                <Link to="/contact" className="btn btn--secondary btn--block">
                  Contact us
                </Link>
              </div>
            </div>

            <div className="form-aside__card">
              <h2 className="t-heading-sm">Service-specific answers</h2>
              <ul className="link-list">
                {FREIGHT_MODES.map((service) => (
                  <li key={service.slug}>
                    <Link to={`/services/${service.slug}`}>
                      {service.name} — {service.faqs.length} answers
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title="Get an answer, then a price"
        copy="Send the cargo details and we will reply with the routing, the mode and the cost of moving it."
      />
    </>
  );
}
