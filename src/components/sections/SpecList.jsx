import './sections.css';

/**
 * Label/value specification block. It reflows to a single column below 640px and
 * renders an explicit em dash for a value that does not apply.
 *
 * @param {Object} props
 * @param {Array<{label: string, value: string}>} props.items
 */
export default function SpecList({ items }) {
  return (
    <dl className="spec-list" data-component="spec-list">
      {items.map((item) => (
        <div className="spec-list__row" key={item.label}>
          <dt className="spec-list__label">{item.label}</dt>
          <dd className="spec-list__value">{item.value?.trim() ? item.value : <span aria-label="Not applicable">—</span>}</dd>
        </div>
      ))}
    </dl>
  );
}
