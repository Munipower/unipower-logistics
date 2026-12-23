import { IMAGES } from '../data/images';
import Hero from '../components/sections/Hero';
import SpecList from '../components/sections/SpecList';
import CredibilityStrip from '../components/sections/CredibilityStrip';
import MediaWell from '../components/sections/MediaWell';
import CtaBand from '../components/sections/CtaBand';
import SectionHead from '../components/common/SectionHead';
import Reveal from '../components/common/Reveal';
import { COMPANY, COMPANY_FACTS, CREDENTIALS, CREDIBILITY, OFFICES, PHILOSOPHY } from '../data/company';
import './pages.css';

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="About us"
        title="A Shenzhen forwarder that has been shipping since 2013"
        lede={`${COMPANY.legalName} is an international freight forwarding and supply chain service provider ${COMPANY.licence.toLowerCase()}, focused on ${COMPANY.focusMarkets}.`}
        breadcrumb={[]}
        current="About"
        meta={[
          { value: COMPANY.founded, label: 'Founded in Shenzhen' },
          { value: COMPANY.registeredCapital, label: 'Registered capital' },
          { value: 'TÜV Rheinland', label: 'Third-party verified' },
        ]}
      />

      <section className="band band--tight" data-component="about-credibility">
        <div className="container">
          <CredibilityStrip items={CREDIBILITY} />
        </div>
      </section>

      <section className="band" data-component="about-story">
        <div className="container split">
          <div>
            <SectionHead
              eyebrow="Our story"
              title="Built alongside the sellers who learned to ship direct"
              lede="We were founded in March 2013 with a registered capital of RMB 5 million, and we grew up with the Chinese exporters who stopped selling through trading companies and started shipping straight to their overseas customers."
            />
            <p className="t-body t-muted" style={{ marginTop: 'var(--s-lg)' }}>
              Over the past ten years we have delivered tens of thousands of shipments into Amazon warehouses and overseas 3PL hubs
              for thousands of e-commerce sellers. In 2023 we added a dedicated service for sensitive and regulated cargo — new
              energy vehicles, energy storage products, pure batteries, solar energy equipment and frozen food — which is the point
              at which a forwarder stops being interchangeable, because that is the cargo most likely to be turned away.
            </p>
            <p className="t-body t-muted" style={{ marginTop: 'var(--s-md)' }}>
              Our business scope covers domestic and international freight forwarding, supply chain management, logistics project
              planning and design, customs clearance, warehousing and distribution, and door-to-door delivery. There is no account
              set-up and no minimum volume: a first trial order and a full container programme go through the same team.
            </p>
          </div>
          <Reveal>
            <MediaWell
              src={IMAGES.intermodalTrucking}
              alt="Container semi-trailer backed into a warehouse loading dock at dawn with the dock door open"
              caption="Door-to-door delivery — illustrative industry photography"
            />
          </Reveal>
        </div>
      </section>

      <section className="band band--muted" data-component="about-philosophy">
        <div className="container">
          <SectionHead
            eyebrow="How we work"
            title="Four words we are held to"
            lede="This is the company’s own philosophy, stated in its own words."
          />
          <div className="grid-4" style={{ marginTop: 'var(--s-xl)' }}>
            {PHILOSOPHY.map((item, index) => (
              <Reveal key={item.word} delay={index * 100}>
                <div className="surface" style={{ padding: 'var(--s-lg)', height: '100%' }}>
                  <h3 className="t-heading-sm">{item.word}</h3>
                  <p className="t-body-sm t-muted" style={{ marginTop: 'var(--s-xs)' }}>
                    {item.gloss}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band" data-component="about-credentials">
        <div className="container split">
          <div>
            <SectionHead
              eyebrow="Company details"
              title="Licences, verification and where we are"
              lede="The details a buyer usually asks for before placing a first order."
            />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <SpecList items={COMPANY_FACTS} />
            </div>
          </div>
          <div>
            <SectionHead eyebrow="Verification" title="What a third party has checked" as="h2" />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <SpecList items={CREDENTIALS} />
            </div>
          </div>
        </div>
      </section>

      <section className="band band--muted" data-component="about-offices">
        <div className="container">
          <SectionHead
            eyebrow="Offices"
            title="Four places your suppliers are, and we are too"
            lede="A Shenzhen head office with a Hong Kong branch and representative offices in Shanghai and Ningbo."
          />
          <div className="office-grid" style={{ marginTop: 'var(--s-xl)' }}>
            {OFFICES.map((office) => (
              <article className="office-card" key={office.city}>
                <h3 className="t-heading-sm">{office.city}</h3>
                <p className="office-card__role">{office.role}</p>
                <ul className="office-card__lines">
                  {office.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Work with us on the next shipment"
        copy="Send the cargo details and the destination. You will deal with the same contact from the first email to the proof of delivery."
      />
    </>
  );
}
