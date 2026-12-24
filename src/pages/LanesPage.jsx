import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/sections/Hero';
import CtaBand from '../components/sections/CtaBand';
import SectionHead from '../components/common/SectionHead';
import { LANES, LANE_REGIONS } from '../data/lanes';
import './pages.css';

export default function LanesPage() {
  return (
    <>
      <Hero
        eyebrow="Trade lanes"
        title="Trade lanes from China, by destination and mode"
        lede="The routes we are asked about most, with the mode, the ports or hubs and the terms that apply. Every lane is quoted per shipment — send the cargo details and we confirm the routing, the transit window and the price."
        breadcrumb={[]}
        current="Trade lanes"
      />

      <section className="band" data-component="lanes-index">
        <div className="container">
          {LANE_REGIONS.map((region) => {
            const lanes = LANES.filter((lane) => lane.region === region);
            return (
              <section className="service-group" key={region}>
                <div className="service-group__head">
                  <p className="t-eyebrow">{region}</p>
                  <span className="service-group__count">
                    {lanes.length} {lanes.length === 1 ? 'lane' : 'lanes'}
                  </span>
                </div>
                <div className="grid-3">
                  {lanes.map((lane) => (
                    <article className="card-service" key={lane.slug}>
                      <h2 className="t-heading-sm card-service__title">{lane.title}</h2>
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
              </section>
            );
          })}

          <div className="services-index__actions">
            <Link to="/quote" className="btn btn--primary">
              Request a quote
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/network" className="btn btn--secondary">
              Network &amp; coverage
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Destination not listed?"
        copy="Our coverage runs beyond these lanes. Send the pickup city and the delivery address and we will confirm the routing for it."
      />
    </>
  );
}
