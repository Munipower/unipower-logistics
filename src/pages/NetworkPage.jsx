import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/sections/Hero';
import LaneTable from '../components/sections/LaneTable';
import MarketBars from '../components/sections/MarketBars';
import SpecList from '../components/sections/SpecList';
import CtaBand from '../components/sections/CtaBand';
import SectionHead from '../components/common/SectionHead';
import Reveal from '../components/common/Reveal';
import { COMPANY, ORIGIN_HUBS, STATS } from '../data/company';
import { CORRIDOR_NOTE, CORRIDORS, CROSSINGS, DESTINATIONS_NOT_SHOWN, MARKET_DISTRIBUTION } from '../data/network';
import './pages.css';

export default function NetworkPage() {
  return (
    <>
      <Hero
        eyebrow="Network & coverage"
        title="Where the cargo goes, and who handles it in China"
        lede="Destinations grouped by region, four offices and eight operation warehouses in China, and a rail service running three fixed corridors into 26 European countries."
        breadcrumb={[]}
        current="Network"
        meta={STATS.slice(0, 3)}
      />

      <section className="band" data-component="network-lanes">
        <div className="container">
          <div className="band-head band-head--split">
            <SectionHead
              eyebrow="Destinations"
              title="Door-to-door markets by region"
              lede="Served from Shenzhen (CNSZX), Hong Kong (HKHKG), Shanghai (CNSHA) and Ningbo (CNNGB). Modes shown are the ones we publish for that region."
            />
            <div className="band-head__actions">
              <Link to="/quote" className="btn btn--primary">
                Quote a lane
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <LaneTable />
        </div>
      </section>

      <section className="band band--muted" data-component="network-origins">
        <div className="container split">
          <div>
            <SectionHead
              eyebrow="In China"
              title="Eight operation warehouses and four offices"
              lede="The Chinese operation warehouses sit in the export clusters your suppliers are most likely to be in, so consolidation happens close to the factory rather than at the port."
            />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <SpecList
                items={[
                  { label: 'Operation warehouses', value: ORIGIN_HUBS.join(', ') },
                  { label: 'Head office', value: COMPANY.hqAddress.lines.join(', ') },
                  { label: 'Branch office', value: 'Hong Kong SAR' },
                  { label: 'Representative offices', value: 'Shanghai and Ningbo' },
                  { label: 'Nearest ports', value: 'Shenzhen Port and Hong Kong Port' },
                ]}
              />
            </div>
          </div>

          <div>
            <SectionHead eyebrow="China–Europe rail" title="Three fixed corridors, two crossings" as="h2" />
            <div style={{ marginTop: 'var(--s-xl)' }}>
              <SpecList
                items={[
                  { label: 'Corridors', value: CORRIDORS.join(', ') },
                  { label: 'Border crossings', value: CROSSINGS.join(' and ') },
                  { label: 'European coverage', value: '26 countries' },
                  { label: 'Rail hubs', value: 'Germany, Poland, France, the Netherlands and Spain' },
                  { label: 'Transit time', value: '15–22 days' },
                ]}
              />
            </div>
            <p className="t-body-sm t-muted" style={{ marginTop: 'var(--s-lg)' }}>
              {CORRIDOR_NOTE}
            </p>
          </div>
        </div>
      </section>

      <section className="band band--navy on-dark" data-component="market-distribution">
        <div className="container split">
          <div>
            <SectionHead
              eyebrow="Market distribution"
              title="Where our buyers are"
              lede="The share of buyers by region, as published on our Alibaba.com storefront."
            />
          </div>
          <Reveal>
            <MarketBars items={MARKET_DISTRIBUTION} />
          </Reveal>
        </div>
      </section>

      <section className="band" data-component="destinations-list">
        <div className="container">
          <SectionHead
            eyebrow="Also served"
            title="Destination countries we name"
            lede="Where a market is not shown in the region tables above, ask us anyway — the network usually reaches further than the list."
          />
          <ul className="tag-list" style={{ marginTop: 'var(--s-xl)' }}>
            {DESTINATIONS_NOT_SHOWN.map((country) => (
              <li className="chip-status" key={country}>
                {country}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Is your lane on the list?"
        copy="Send us the origin city and the destination address. We will confirm the corridor, the crossing, the mode and the price for the shipment you actually have."
      />
    </>
  );
}
