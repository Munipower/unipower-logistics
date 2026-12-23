import { AlertCircle } from 'lucide-react';

/**
 * Floating-label field. The label is always present and programmatically
 * associated — placeholder text is never the only label.
 *
 * @param {Object} props
 * @param {string} props.id
 * @param {string} props.label
 * @param {string} [props.value]
 * @param {(value: string) => void} [props.onChange]
 * @param {() => void} [props.onBlur]
 * @param {'text'|'email'|'tel'|'date'|'textarea'|'select'} [props.type]
 * @param {Array<{value: string, label: string}>} [props.options]
 * @param {boolean} [props.required]
 * @param {boolean} [props.optional]
 * @param {string} [props.error]
 * @param {string} [props.help]
 * @param {string} [props.autoComplete]
 * @param {boolean} [props.full]
 */
export default function FormField({
  id,
  label,
  value = '',
  onChange,
  onBlur,
  type = 'text',
  options,
  required = false,
  optional = false,
  error,
  help,
  autoComplete,
  full = false,
}) {
  const filled = String(value).length > 0;
  const describedBy = [error ? `${id}-error` : null, help ? `${id}-help` : null].filter(Boolean).join(' ') || undefined;

  const shared = {
    id,
    name: id,
    value,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    className: 'field__control',
    onChange: (event) => onChange?.(event.target.value),
    onBlur,
  };

  return (
    <div
      className={`field${filled ? ' field--filled' : ''}${error ? ' field--error' : ''}${
        type === 'date' ? ' field--date' : ''
      }${full ? ' form-grid__full' : ''}`}
    >
      {type === 'textarea' ? (
        <textarea {...shared} rows={5} />
      ) : type === 'select' ? (
        <select {...shared}>
          <option value="" />
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} />
      )}

      <label className="field__label" htmlFor={id}>
        {label}
        {optional ? ' (optional)' : ''}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>

      {error ? (
        <p className="field__message field__message--error" id={`${id}-error`}>
          <AlertCircle size={14} aria-hidden="true" />
          {error}
        </p>
      ) : help ? (
        <p className="field__message field__message--help" id={`${id}-help`}>
          {help}
        </p>
      ) : null}
    </div>
  );
}
