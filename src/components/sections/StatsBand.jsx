import Reveal from '../common/Reveal';
import './sections.css';

/**
 * Statistics on the navy plane, set in tabular figures so a column of numbers
 * reads as a measured instrument.
 *
 * @param {Object} props
 * @param {Array<{value: string, label: string}>} props.items
 */
export default function StatsBand({ items }) {
  return (
    <div className="stats" data-component="stats-band">
      {items.map((item, index) => (
        <Reveal key={item.label} className={`stats__item${index === 0 ? ' stats__item--lead' : ''}`} delay={index * 100}>
          <p className="t-data-lg">{item.value}</p>
          <p className="stats__label">{item.label}</p>
        </Reveal>
      ))}
    </div>
  );
}
