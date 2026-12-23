import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DESTINATION_NOTE, LANE_REGIONS } from '../../data/network';
import { ArrowRight } from 'lucide-react';
import './sections.css';

/**
 * Region-tabbed destination data. Below 640px each row becomes a stacked record
 * rather than a horizontally scrolling table, so the page never exceeds the
 * viewport width.
 *
 * @param {Object} props
 * @param {string} [props.initialRegion]
 */
export default function LaneTable({ initialRegion }) {
  const [active, setActive] = useState(
    initialRegion && LANE_REGIONS.some((region) => region.id === initialRegion) ? initialRegion : LANE_REGIONS[0].id
  );
  const region = LANE_REGIONS.find((item) => item.id === active) ?? LANE_REGIONS[0];

  return (
    <div data-component="lane-table">
      <div className="region-tabs" role="tablist" aria-label="Destination regions">
        {LANE_REGIONS.map((item) => (
          <button
            key={item.id}
            id={`region-tab-${item.id}`}
            type="button"
            role="tab"
            className="region-tab"
            aria-selected={item.id === active}
            aria-controls="region-panel"
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div id="region-panel" role="tabpanel" aria-labelledby={`region-tab-${region.id}`}>
        <div className="lane-table-wrap">
          <table className="lane-table">
            <caption className="visually-hidden">Destinations we serve in {region.label}</caption>
            <thead>
              <tr>
                <th scope="col">Destination</th>
                <th scope="col">Modes</th>
                <th scope="col">Transit</th>
                <th scope="col">
                  <span className="visually-hidden">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {region.lanes.map((lane) => (
                <tr key={lane.code}>
                  <td>
                    <span className="lane-route">
                      <span className="lane-port">{lane.destination}</span>
                      <span className="chip-lane">{lane.code}</span>
                    </span>
                  </td>
                  <td>
                    <span style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s-half)' }}>
                      {lane.modes.map((mode) => (
                        <span className="chip-status" key={mode}>
                          {mode}
                        </span>
                      ))}
                    </span>
                  </td>
                  <td className="t-data">{lane.transit}</td>
                  <td>
                    <Link className="link-more" to="/quote" aria-label={`Request a quote to ${lane.destination}`}>
                      Quote
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="lane-records">
          {region.lanes.map((lane) => (
            <li className="record" key={lane.code}>
              <span className="record__head">
                <span className="lane-port">{lane.destination}</span>
                <span className="chip-lane">{lane.code}</span>
              </span>
              <span className="record__pairs">
                <span>
                  <span className="record__label">Modes</span>
                  <span className="record__value">{lane.modes.join(' · ')}</span>
                </span>
                <span>
                  <span className="record__label">Transit</span>
                  <span className="record__value">{lane.transit}</span>
                </span>
              </span>
              <Link className="link-more" to="/quote">
                Request a quote
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <p className="t-caption" style={{ marginTop: 'var(--s-lg)' }}>
        {DESTINATION_NOTE}
      </p>
    </div>
  );
}
