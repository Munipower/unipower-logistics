import { Check } from 'lucide-react';
import './sections.css';

/**
 * @param {Object} props
 * @param {string[]} props.items
 */
export default function Checklist({ items }) {
  return (
    <ul className="checklist" data-component="checklist">
      {items.map((item) => (
        <li key={item}>
          <Check size={18} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
