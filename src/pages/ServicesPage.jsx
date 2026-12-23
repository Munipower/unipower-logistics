import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/sections/Hero';
import ServiceGroups from '../components/sections/ServiceGroups';
import CtaBand from '../components/sections/CtaBand';
import Segmented from '../components/common/Segmented';
import SectionHead from '../components/common/SectionHead';
import { FREIGHT_MODES, SERVICES, SPECIALIST_SERVICES } from '../data/services';
import './pages.css';

const FILTERS = [
  { id: 'all', label: 'All services' },
  { id: 'freight', label: 'Freight modes' },
  { id: 'specialist', label: 'Specialist services' },
];

export default function ServicesPage() {
  const [filter, setFilter] = useState('all');
  const groupIds = filter === 'all' ? undefined : [filter];

  const count = filter === 'all' ? SERVICES.length : filter === 'freight' ? FREIGHT_MODES.length : SPECIALIST_SERVICES.length;

  return (
    <>
      <Hero
        eyebrow="Services"
        title="Five freight modes and three specialist services"
        lede="Choose the way the cargo leaves China, or the specialist handling it needs. Every service is booked, documented and delivered by the same forwarder, and every one of them can be combined into a single door-to-door shipment."
        breadcrumb={[]}
        current="Services"
      />

      <section className="band" data-component="services-index">
        <div className="container">
          <div className="band-head band-head--split">
            <SectionHead
              eyebrow="Filter"
              title="Find the service you need"
              lede="Freight modes cover how the cargo travels. Specialist services cover what the cargo is, or where it has to be stored."
            />
            <Segmented options={FILTERS} value={filter} onChange={setFilter} label="Filter services" />
          </div>

          <p className="t-caption" aria-live="polite" style={{ marginBottom: 'var(--s-lg)' }}>
            Showing {count} of {SERVICES.length} services.
          </p>

          <ServiceGroups groupIds={groupIds} showHead={false} />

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
        title="Not sure which service fits?"
        copy="Describe the cargo and the destination. We will recommend the mode, the corridor and the terms, and tell you what it costs."
      />
    </>
  );
}
