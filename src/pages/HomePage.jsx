import { IMAGES } from '../data/images';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/sections/Hero';
import EntryPanel from '../components/sections/EntryPanel';
import CredibilityStrip from '../components/sections/CredibilityStrip';
import ServiceGroups from '../components/sections/ServiceGroups';
import StatsBand from '../components/sections/StatsBand';
import CapabilityList from '../components/sections/CapabilityList';
import Steps from '../components/sections/Steps';
import LaneTable from '../components/sections/LaneTable';
import PortalBanner from '../components/sections/PortalBanner';
import CtaBand from '../components/sections/CtaBand';
import MediaWell from '../components/sections/MediaWell';
import Checklist from '../components/sections/Checklist';
import SectionHead from '../components/common/SectionHead';
import Reveal from '../components/common/Reveal';
import { CREDIBILITY, STATS } from '../data/company';
import { SERVICE_GROUPS, SPECIALIST_SERVICES } from '../data/services';

const WHY_US = [
  {
    title: 'Four offices where your suppliers are',
    body: 'A Shenzhen head office with a Hong Kong branch and representative offices in Shanghai and Ningbo, backed by eight operation warehouses across the main Chinese export clusters.',
  },
  {
    title: 'Licensed, and verified by a third party',
    body: 'Approved by the Ministry of Commerce of the PRC as an international freight forwarding and supply chain service provider. TÜV Rheinland verified, with Alibaba Supplier Assessment and Onsite Check verification behind the storefront.',
  },
  {
    title: 'Built for e-commerce sellers',
    body: 'Tens of thousands of shipments delivered into Amazon warehouses and overseas 3PL hubs for thousands of e-commerce sellers, with the labelling, palletising and replenishment work that keeps a shipment from being refused.',
  },
  {
    title: 'The regulated cargo others decline',
    body: 'New energy vehicles, energy storage products, pure batteries, solar equipment and frozen food, handled to IATA and IMDG standards with the routing chosen for the commodity.',
  },
];

const PROCESS = [
  { title: 'Send the shipment', body: 'Cargo type, weight or volume, the pickup city and the destination address. Add the carton dimensions if you have them.' },
  { title: 'Get a routing and a price', body: 'Your account contact comes back with the recommended mode, the corridor and a quotation for the shipment you described.' },
  { title: 'We collect, clear and consolidate', body: 'We pick up from your supplier, handle the export declaration, and consolidate, label or palletise as the shipment requires.' },
  { title: 'Delivered, with updates', body: 'You receive milestone updates through the main leg and confirmation once the cargo reaches the consignee or the fulfilment centre.' },
];

export default function HomePage() {
  const specialist = SPECIALIST_SERVICES[0];

  return (
    <>
      <Hero
        variant="home"
        eyebrow="International freight forwarding from Shenzhen since 2013"
        title="Freight out of China, from your supplier’s door to your customer’s."
        lede="Five freight modes and three specialist services covering North America, Europe, Australia and the Middle East — with duties handled or left to you, and the regulated cargo that most forwarders decline."
      >
        <EntryPanel />
      </Hero>

      <section className="band band--tight" data-component="credibility">
        <div className="container">
          <CredibilityStrip items={CREDIBILITY} />
        </div>
      </section>

      <section className="band band--muted" data-component="services-overview">
        <div className="container">
          <div className="band-head band-head--split">
            <SectionHead
              eyebrow="Services"
              title="Eight services, grouped by what you are shipping"
              lede="Five freight modes for the way cargo leaves China, and three specialist services for cargo that needs different equipment, documentation or a warehouse at both ends."
            />
            <div className="band-head__actions">
              <Link to="/services" className="btn btn--secondary">
                All services
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ServiceGroups />
        </div>
      </section>

      <section className="band band--feature band--navy on-dark" data-component="stats">
        <div className="container">
          <div className="band-head">
            <SectionHead eyebrow="The record" title="What the past thirteen years add up to" />
          </div>
          <StatsBand items={STATS} />
        </div>
      </section>

      <section className="band" data-component="why-us">
        <div className="container split">
          <Reveal>
            <MediaWell
              src={IMAGES.warehouseConsolidation}
              alt="Forklift lifting a stretch-wrapped pallet of cartons in a consolidation warehouse"
              caption="Consolidation warehouse — illustrative industry photography"
            />
          </Reveal>
          <div>
            <SectionHead eyebrow="Why shippers stay with us" title="A forwarder that already knows your supply chain" />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <CapabilityList items={WHY_US} />
            </div>
          </div>
        </div>
      </section>

      <section className="band band--muted" data-component="process">
        <div className="container">
          <SectionHead
            eyebrow="How it works"
            title="From enquiry to delivery in four steps"
            lede="No account set-up and no minimum volume. Send us the shipment and we will tell you how it moves and what it costs."
          />
          <div style={{ marginTop: 'var(--s-xl)' }}>
            <Steps items={PROCESS} />
          </div>
        </div>
      </section>

      <section className="band band--feature band--navy on-dark" data-component="specialist-spotlight">
        <div className="container split">
          <div>
            <SectionHead
              eyebrow={SERVICE_GROUPS[1].label}
              title="The cargo most forwarders turn away"
              lede={specialist.cardLine}
            />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <Checklist
                items={[
                  'New energy vehicles and energy storage products',
                  'Pure batteries and battery-powered commodities',
                  'Solar energy equipment',
                  'Frozen food with real-time temperature monitoring',
                  'Handled to IATA and IMDG standards, under DDU or DDP',
                ]}
              />
            </div>
            <div className="band-head__actions" style={{ marginTop: 'var(--s-xl)' }}>
              <Link to={`/services/${specialist.slug}`} className="btn btn--secondary">
                Sensitive &amp; regulated cargo
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <Reveal>
            <MediaWell
              src={IMAGES.dgBattery}
              alt="Lithium battery modules, power banks and a folded e-scooter on a steel bench in a packing bay"
              caption="Regulated cargo handling — illustrative industry photography"
            />
          </Reveal>
        </div>
      </section>

      <section className="band" data-component="coverage-preview">
        <div className="container">
          <div className="band-head band-head--split">
            <SectionHead
              eyebrow="Coverage"
              title="Where the cargo goes"
              lede="Destinations grouped by region, served from Shenzhen (CNSZX), Hong Kong (HKHKG), Shanghai (CNSHA) and Ningbo (CNNGB)."
            />
            <div className="band-head__actions">
              <Link to="/network" className="btn btn--secondary">
                Full network
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <LaneTable />
        </div>
      </section>

      <section className="band band--muted" data-component="platform-preview">
        <div className="container">
          <PortalBanner
            title="E-POWER — the seller’s side of the operation"
            copy="E-POWER is our community-based e-commerce logistics collaboration platform, connecting sellers, buyers, operators and carriers. Booking, labelling, payment, tracking and receipt run online, covering FBA, dropshipping and overseas warehouse operations."
          />
        </div>
      </section>

      <CtaBand
        title="Tell us what you are shipping"
        copy="Send the cargo details, the destination and the ready date. You will get a routing and a price from a forwarder who runs the corridor, not a form receipt."
      />
    </>
  );
}
