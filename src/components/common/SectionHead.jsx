import './common.css';

/**
 * The eyebrow → heading → lede pattern that opens every section. The eyebrow is
 * how the page's structure is announced before any heading is read.
 *
 * @param {Object} props
 * @param {string} [props.eyebrow]
 * @param {string} props.title
 * @param {string} [props.lede]
 * @param {'heading-lg'|'heading-md'|'heading-sm'} [props.level]
 * @param {'left'|'center'} [props.align]
 * @param {string} [props.id]
 * @param {'h2'|'h3'} [props.as]
 */
export default function SectionHead({ eyebrow, title, lede, level = 'heading-lg', align = 'left', id, as: Tag = 'h2' }) {
  return (
    <div className={`section-head${align === 'center' ? ' section-head--center' : ''}`} data-component="section-head">
      {eyebrow ? <p className="t-eyebrow">{eyebrow}</p> : null}
      <Tag className={`t-${level} section-head__title`} id={id}>
        {title}
      </Tag>
      {lede ? <p className={`t-${level === 'heading-sm' ? 'body-sm' : 'body-lg'} section-head__lede`}>{lede}</p> : null}
    </div>
  );
}
