import Reveal from '../common/Reveal';
import './sections.css';

/**
 * Numbered process steps. The step index is the single accent marker in this
 * section.
 *
 * @param {Object} props
 * @param {Array<{title: string, body: string}>} props.items
 */
export default function Steps({ items }) {
  return (
    <ol className="steps" data-component="steps">
      {items.map((item, index) => (
        <Reveal as="li" key={item.title} className="step" delay={index * 100}>
          <p className="t-data-lg step__index">{String(index + 1).padStart(2, '0')}</p>
          <h3 className="t-heading-sm step__title">{item.title}</h3>
          <p className="step__body">{item.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}
