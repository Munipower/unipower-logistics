import Reveal from '../common/Reveal';
import './sections.css';

/**
 * Post-hero credibility strip. There are no client logos or named testimonials
 * to show, so trust is carried by verified facts instead.
 *
 * @param {Object} props
 * @param {Array<{value: string, label: string, lead?: boolean}>} props.items
 */
export default function CredibilityStrip({ items }) {
  return (
    <div className="credibility" data-component="credibility-strip">
      {items.map((item, index) => (
        <Reveal key={item.label} className={`credibility__item${item.lead ? ' credibility__item--lead' : ''}`} delay={index * 100}>
          <p className="t-heading-sm credibility__value">{item.value}</p>
          <p className="credibility__label">{item.label}</p>
        </Reveal>
      ))}
    </div>
  );
}
