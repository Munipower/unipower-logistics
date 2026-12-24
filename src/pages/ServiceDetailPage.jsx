import { Link, useParams } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Hero from '../components/sections/Hero';
import CtaBand from '../components/sections/CtaBand';
import MediaWell from '../components/sections/MediaWell';
import Schematic from '../components/sections/Schematic';
import SpecList from '../components/sections/SpecList';
import Checklist from '../components/sections/Checklist';
import Accordion from '../components/common/Accordion';
import SectionHead from '../components/common/SectionHead';
import { CONTACT } from '../data/company';
import { getService } from '../data/services';
import { lanesForService } from '../data/lanes';
import NotFoundPage from './NotFoundPage';
import './pages.css';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <NotFoundPage />;

  const groupLabel = service.group === 'freight' ? 'Freight modes' : 'Specialist services';

  return (
    <>
      <Hero
        eyebrow={groupLabel}
        title={service.name}
        lede={service.lede}
        breadcrumb={[{ label: 'Services', to: '/services' }]}
        current={service.name}
      >
        <div className="hero-panel">
          <p className="t-eyebrow hero-panel__eyebrow">Key specifications</p>
          <SpecList items={service.specs.slice(0, 4)} />
        </div>
      </Hero>

      <section className="band" data-component="service-capability">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Scope of service" title="What is included" />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <Checklist items={service.capabilities} />
            </div>
          </div>
          <div>
            <SectionHead eyebrow="Details" title="How this service is specified" as="h2" />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <SpecList items={service.specs} />
            </div>
          </div>
        </div>
      </section>

      <section className="band band--muted" data-component="service-visual">
        <div className="container">
          <SectionHead eyebrow="At a glance" title={service.media.kind === 'image' ? 'The operation' : 'How the routing is put together'} />
          <div style={{ marginTop: 'var(--s-xl)' }}>
            {service.media.kind === 'image' ? (
              <MediaWell src={service.media.src} alt={service.media.alt} caption={service.media.caption} />
            ) : (
              <Schematic id={service.media.id} title={service.name} caption={service.media.caption} />
            )}
          </div>
        </div>
      </section>

      <section className="band" data-component="service-requirements">
        <div className="container split">
          <div>
            <SectionHead
              eyebrow="Before we quote"
              title="What we need from you"
              lede="The more of this you can give us, the more accurate the quotation — and the fewer rounds of questions before the cargo moves."
            />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <Checklist items={service.requirements} />
            </div>
            <div className="band-head__actions" style={{ marginTop: 'var(--s-xl)' }}>
              <Link to="/quote" className="btn btn--primary">
                Request a quote
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a className="btn btn--whatsapp" href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle size={18} aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </div>
          </div>

          <div>
            <SectionHead eyebrow="Questions we are asked" title={`${service.name} — FAQ`} as="h2" />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <Accordion items={service.faqs} />
            </div>
          </div>
        </div>
      </section>

      {lanesForService(service.slug).length ? (
        <section className="band" data-component="service-lanes">
          <div className="container">
            <SectionHead
              eyebrow="Trade lanes"
              title={`${service.name} by destination`}
              lede="The destinations this service is most often quoted for, with the ports, hubs and terms that apply to each."
            />
            <div className="grid-3" style={{ marginTop: 'var(--s-xl)' }}>
              {lanesForService(service.slug).map((lane) => (
                <article className="card-service" key={lane.slug}>
                  <h3 className="t-heading-sm card-service__title">{lane.title}</h3>
                  <p className="card-service__body">{lane.lede}</p>
                  <div className="card-service__foot">
                    <span className="chip-status">{lane.region}</span>
                    <Link className="link-more" to={`/lanes/${lane.slug}`}>
                      Lane detail
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <Link className="link-more" to="/lanes">
                All trade lanes
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        title={`Ready to price a ${service.name.toLowerCase()} shipment?`}
        copy="Send the cargo details and the destination, and we will come back with the routing, the terms and the price."
      />
    </>
  );
}
