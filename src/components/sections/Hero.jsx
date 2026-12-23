import Breadcrumb from '../common/Breadcrumb';
import './sections.css';

/**
 * Navy instrument plane. The home route passes the entry panel as children; the
 * route variant adds a breadcrumb and a smaller headline.
 *
 * @param {Object} props
 * @param {string} [props.eyebrow]
 * @param {string} props.title
 * @param {string} [props.lede]
 * @param {Array<{label: string, to: string}>} [props.breadcrumb]
 * @param {string} [props.current]
 * @param {Array<{value: string, label: string}>} [props.meta]
 * @param {'home'|'route'} [props.variant]
 * @param {import('react').ReactNode} [props.children]
 */
export default function Hero({ eyebrow, title, lede, breadcrumb, current, meta, variant = 'route', children }) {
  const hasSide = Boolean(children);
  const isHome = variant === 'home';

  return (
    <section className={`hero${isHome ? '' : ' hero--route'} on-dark`} data-component="page-hero">
      <div className={`container hero__grid${hasSide ? ' hero__grid--split' : ''}`}>
        <div>
          {breadcrumb ? <Breadcrumb items={breadcrumb} current={current} /> : null}
          {eyebrow ? <p className="t-eyebrow">{eyebrow}</p> : null}
          <h1 className={`${isHome ? 't-display' : 't-display-sm'} hero__title`}>{title}</h1>
          {lede ? <p className={`t-${isHome ? 'body-lg' : 'body'} hero__lede`}>{lede}</p> : null}

          {meta && meta.length ? (
            <div className="hero__meta">
              {meta.map((item) => (
                <div className="hero__meta-item" key={item.label}>
                  <span className="hero__meta-value">{item.value}</span>
                  <span className="hero__meta-label">{item.label}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {hasSide ? <div>{children}</div> : null}
      </div>
    </section>
  );
}
