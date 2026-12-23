import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './common.css';

/**
 * Single-open accordion. The expanded state is carried by a rotating indicator
 * as well as colour, so state is never signalled by colour alone.
 *
 * @param {Object} props
 * @param {Array<{q: string, a: string}>} props.items
 * @param {number|null} [props.defaultOpen]
 */
export default function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();

  return (
    <div className="accordion" data-component="accordion">
      {items.map((item, index) => {
        const expanded = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div className="accordion__item" key={item.q}>
            <h3>
              <button
                type="button"
                id={buttonId}
                className="accordion__trigger"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
              >
                <span>{item.q}</span>
                <span className="accordion__indicator" aria-hidden="true">
                  <ChevronDown size={20} />
                </span>
              </button>
            </h3>
            {expanded ? (
              <div className="accordion__panel" id={panelId} role="region" aria-labelledby={buttonId}>
                <p>{item.a}</p>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
