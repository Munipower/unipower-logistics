import { Link, useParams } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Hero from '../components/sections/Hero';
import CtaBand from '../components/sections/CtaBand';
import SpecList from '../components/sections/SpecList';
import Checklist from '../components/sections/Checklist';
import Accordion from '../components/common/Accordion';
import SectionHead from '../components/common/SectionHead';
import { CONTACT } from '../data/company';
import { getLane, serviceOfLane } from '../data/lanes';
import NotFoundPage from './NotFoundPage';
import './pages.css';

export default function LaneDetailPage() {
  const { slug } = useParams();
  const lane = getLane(slug);

  if (!lane) return <NotFoundPage />;

  const service = serviceOfLane(lane);
  const related = lane.related.map((item) => getLane(item)).filter(Boolean);

  return (
    <>
      <Hero
        eyebrow={`Trade lane — ${lane.region}`}
        title={lane.title}
        lede={lane.lede}
        breadcrumb={[{ label: 'Trade lanes', to: '/lanes' }]}
        current={lane.title}
      >
        <div className="hero-panel">
          <p className="t-eyebrow hero-panel__eyebrow">Lane at a glance</p>
          <SpecList items={lane.facts.slice(0, 4)} />
        </div>
      </Hero>

      <section className="band" data-component="lane-overview">
        <div className="container split">
          <div>
            <SectionHead eyebrow="The lane" title="How this lane runs" />
            <div className="prose" style={{ marginTop: 'var(--s-lg)' }}>
              {lane.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <Checklist items={lane.included} />
            </div>
          </div>
          <div>
            <SectionHead eyebrow="Details" title="Lane specification" as="h2" />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <SpecList items={lane.facts} />
            </div>
            {service ? (
              <p className="t-body-sm" style={{ marginTop: 'var(--s-lg)' }}>
                This lane is worked by our{' '}
                <Link to={`/services/${service.slug}`}>{service.name}</Link> service.
              </p>
            ) : null}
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
        </div>
      </section>

      <section className="band band--muted" data-component="lane-faq">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Questions we are asked" title={`${lane.title} — FAQ`} />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <Accordion items={lane.faqs} />
            </div>
          </div>
          <div>
            <SectionHead eyebrow="Keep reading" title="Related lanes" as="h2" />
            <div style={{ marginTop: 'var(--s-xl)', display: 'grid', gap: 'var(--s-md)' }}>
              {related.map((item) => (
                <article className="card-service" key={item.slug}>
                  <h3 className="t-heading-sm card-service__title">{item.title}</h3>
                  <p className="card-service__body">{item.lede}</p>
                  <div className="card-service__foot">
                    <span className="chip-status">{item.region}</span>
                    <Link className="link-more" to={`/lanes/${item.slug}`}>
                      Lane detail
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
              <Link className="link-more" to="/lanes">
                All trade lanes
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title={`Tell us what is moving on the ${lane.title.toLowerCase()} lane`}
        copy="Cargo type, weight or volume, pickup city and destination address. We come back with the routing, the terms and the price for this shipment."
      />
    </>
  );
}
