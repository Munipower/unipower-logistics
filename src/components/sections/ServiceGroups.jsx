import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../common/Reveal';
import { SERVICES, SERVICE_GROUPS } from '../../data/services';
import './sections.css';

/**
 * Services presented as labelled groups rather than one flat grid, so a buyer
 * chooses between five freight modes and three specialist services separately.
 *
 * @param {Object} props
 * @param {string[]} [props.groupIds] Limit to these group ids.
 * @param {boolean} [props.showHead]
 */
export default function ServiceGroups({ groupIds, showHead = true }) {
  const groups = SERVICE_GROUPS.filter((group) => !groupIds || groupIds.includes(group.id));

  return (
    <div data-component="service-groups">
      {groups.map((group) => {
        const services = SERVICES.filter((service) => service.group === group.id);
        const isSpecialist = group.id === 'specialist';
        return (
          <section className="service-group" key={group.id}>
            {showHead ? (
              <div className="service-group__head">
                <p className="t-eyebrow">{group.label}</p>
                <span className="service-group__count">{services.length} services</span>
              </div>
            ) : null}
            <p className="t-body-sm t-muted" style={{ marginBottom: 'var(--s-lg)' }}>
              {group.lede}
            </p>
            <div className="grid-3">
              {services.map((service, index) => (
                <Reveal key={service.slug} delay={index * 100}>
                  <article className={`card-service${isSpecialist ? ' card-service--navy' : ''}`}>
                    <h3 className="t-heading-sm card-service__title">{service.name}</h3>
                    <p className="card-service__body">{service.cardLine}</p>
                    <div className="card-service__foot">
                      <span className="chip-status">{service.chips[0]}</span>
                      <Link className="link-more" to={`/services/${service.slug}`}>
                        Service detail
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
