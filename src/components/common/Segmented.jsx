import './common.css';

/**
 * Pill segmented filter. It is a group of toggle buttons rather than a tablist,
 * because it filters a list in place; the change is announced through the live
 * region owned by the calling section.
 *
 * @param {Object} props
 * @param {Array<{id: string, label: string}>} props.options
 * @param {string} props.value
 * @param {(id: string) => void} props.onChange
 * @param {string} props.label
 */
export default function Segmented({ options, value, onChange, label }) {
  return (
    <div className="segmented" role="group" aria-label={label} data-component="segmented-filter">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className="segmented__option"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
