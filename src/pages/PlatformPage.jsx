import Hero from '../components/sections/Hero';
import PortalBanner from '../components/sections/PortalBanner';
import CapabilityList from '../components/sections/CapabilityList';
import Checklist from '../components/sections/Checklist';
import CtaBand from '../components/sections/CtaBand';
import SectionHead from '../components/common/SectionHead';
import { CONTACT } from '../data/company';
import './pages.css';

const ROLES = ['Sellers', 'Buyers', 'Operators', 'Logistics carriers'];

const PLATFORM_CAPABILITIES = [
  {
    title: 'FBA, online',
    body: 'Fulfilment by Amazon runs across shipping, air, rail, truck and courier channels, with product testing, labelling and returns handled as value-added services.',
  },
  {
    title: 'Dropshipping, online',
    body: 'Goods can be tracked through every procedure — booking, warehousing, export, sorting, packing, export clearing, couriering, import clearing, tax paying and final distribution.',
  },
  {
    title: 'Overseas warehouse, online',
    body: 'Overseas storage is managed through the same platform, so stock held abroad is part of the same operational picture as the shipment leaving China.',
  },
];

export default function PlatformPage() {
  return (
    <>
      <Hero
        eyebrow="Platform"
        title="E-POWER — the seller’s side of the operation"
        lede="A community-based e-commerce logistics collaboration platform that connects sellers, buyers, operators and logistics carriers in cross-border trade, so a seller can run delivery, booking, labelling, payment, tracking and receipt online rather than by email."
        breadcrumb={[]}
        current="Platform"
      >
        <div className="hero-panel">
          <p className="t-eyebrow hero-panel__eyebrow">Who it connects</p>
          <ul className="tag-list">
            {ROLES.map((role) => (
              <li className="chip-status" key={role}>
                {role}
              </li>
            ))}
          </ul>
          <p className="t-body-sm t-muted" style={{ marginTop: 'var(--s-md)' }}>
            Registration runs on our operations portal at {CONTACT.portal.replace('http://', '')}.
          </p>
        </div>
      </Hero>

      <section className="band" data-component="platform-capabilities">
        <div className="container split">
          <div>
            <SectionHead
              eyebrow="What runs online"
              title="Three operations, one platform"
              lede="Each of these normally needs its own inbox. On E-POWER they share the same order, the same tracking and the same paperwork."
            />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <Checklist
                items={[
                  'Delivery, booking, labelling, payment, tracking and receipt in one flow',
                  'FBA across shipping, air, rail, truck and courier channels',
                  'Dropshipping traced at every procedure from booking to last distribution',
                  'Overseas warehouse storage managed alongside the inbound shipment',
                ]}
              />
            </div>
          </div>
          <div>
            <CapabilityList items={PLATFORM_CAPABILITIES} />
          </div>
        </div>
      </section>

      <section className="band band--muted" data-component="platform-portal">
        <div className="container">
          <PortalBanner
            title="Register on the operations portal"
            copy="Registration is free and runs on our own portal — this website is the front door, the portal is where the shipment is actually managed. If you would rather talk to a person first, WhatsApp or email us instead."
          />
        </div>
      </section>

      <CtaBand
        title="Start on the platform, or start with a conversation"
        copy="Register to manage shipments yourself, or send us the cargo details and let a forwarder do the first one with you."
      />
    </>
  );
}
