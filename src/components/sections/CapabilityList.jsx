import { Check } from 'lucide-react';
import Reveal from '../common/Reveal';
import './sections.css';

/**
 * @param {Object} props
 * @param {Array<{title: string, body: string}>} props.items
 */
export default function CapabilityList({ items }) {
  return (
    <div className="capability" data-component="capability-list">
      {items.map((item, index) => (
        <Reveal key={item.title} className="capability__item" delay={index * 100}>
          <span className="capability__mark" aria-hidden="true">
            <Check size={16} />
          </span>
          <div>
            <h3 className="t-heading-sm capability__title">{item.title}</h3>
            <p className="capability__body">{item.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
