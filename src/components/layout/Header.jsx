import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { CONTACT } from '../../data/company';
import { NAV_GROUPS, NAV_LINKS } from '../../data/navigation';
import './layout.css';

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openDrawerGroup, setOpenDrawerGroup] = useState(null);
  const location = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    setDrawerOpen(false);
    setOpenMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!openMenu) return undefined;
    const onClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) setOpenMenu(null);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', onClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [openMenu]);

  const isGroupActive = (group) => location.pathname === '/services' || group.items.some((item) => location.pathname === item.to);

  return (
    <>
      <header className="site-header" data-component="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand" aria-label="Uni Power Logistics — home">
            <span className="brand__mark" aria-hidden="true">
              UP
            </span>
            <span className="brand__text">
              <span className="brand__name">Uni Power Logistics</span>
              <span className="brand__tag">Freight forwarding from China since 2013</span>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Primary" ref={navRef}>
            {NAV_GROUPS.map((group) => (
              <div
                className="site-nav__item"
                key={group.id}
                onMouseEnter={() => setOpenMenu(group.id)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <NavLink
                  to={group.href}
                  className={`site-nav__link${isGroupActive(group) ? ' is-active' : ''}`}
                  aria-expanded={openMenu === group.id}
                  aria-haspopup="true"
                  onClick={() => setOpenMenu(null)}
                >
                  {group.label}
                  <ChevronDown size={14} aria-hidden="true" />
                </NavLink>
                {openMenu === group.id ? (
                  <div className={`nav-panel${group.items.length > 5 ? ' nav-panel--wide' : ''}`}>
                    <div className="nav-panel__grid">
                      <div>
                        <span className="nav-panel__heading">{group.label}</span>
                        {group.items.map((item) => (
                          <Link key={item.to} className="nav-panel__link" to={item.to} onClick={() => setOpenMenu(null)}>
                            {item.label}
                          </Link>
                        ))}
                      </div>
                      <div>
                        <span className="nav-panel__heading">How it works</span>
                        <Link className="nav-panel__link" to={group.href} onClick={() => setOpenMenu(null)}>
                          All services
                          <span>Compare the five freight modes and three specialist services.</span>
                        </Link>
                        <Link className="nav-panel__link" to="/quote" onClick={() => setOpenMenu(null)}>
                          Request a quote
                          <span>Send the cargo details and get a routing and a price.</span>
                        </Link>
                        <Link className="nav-panel__link" to="/network" onClick={() => setOpenMenu(null)}>
                          Network &amp; coverage
                          <span>Destinations, corridors and Chinese origin hubs.</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            ))}

            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <a className="btn btn--primary" href={CONTACT.portal} target="_blank" rel="noreferrer">
              Register
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen ? (
        <>
          <button type="button" className="drawer-scrim" aria-label="Close navigation menu" onClick={() => setDrawerOpen(false)} />
          <div className="drawer" role="dialog" aria-modal="true" aria-label="Site navigation">
            <div className="drawer__head">
              <span className="t-heading-sm">Menu</span>
              <button type="button" className="drawer__close" aria-label="Close navigation menu" onClick={() => setDrawerOpen(false)}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {NAV_GROUPS.map((group) => (
              <div className="drawer__group" key={group.id}>
                <button
                  type="button"
                  className="drawer__item"
                  aria-expanded={openDrawerGroup === group.id}
                  onClick={() => setOpenDrawerGroup(openDrawerGroup === group.id ? null : group.id)}
                >
                  {group.label}
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    style={{ transform: openDrawerGroup === group.id ? 'rotate(180deg)' : 'none' }}
                  />
                </button>
                {openDrawerGroup === group.id ? (
                  <div className="drawer__sub">
                    {group.items.map((item) => (
                      <Link key={item.to} to={item.to} onClick={() => setDrawerOpen(false)}>
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}

            {NAV_LINKS.map((link) => (
              <div className="drawer__group" key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) => `drawer__item${isActive ? ' is-active' : ''}`}
                  onClick={() => setDrawerOpen(false)}
                >
                  {link.label}
                </NavLink>
              </div>
            ))}

            <div className="drawer__group">
              <NavLink
                to="/faq"
                className={({ isActive }) => `drawer__item${isActive ? ' is-active' : ''}`}
                onClick={() => setDrawerOpen(false)}
              >
                FAQ
              </NavLink>
            </div>

            <div className="drawer__actions">
              <Link to="/quote" className="btn btn--primary btn--block" onClick={() => setDrawerOpen(false)}>
                Request a quote
              </Link>
              <a className="btn btn--register btn--block" href={CONTACT.portal} target="_blank" rel="noreferrer">
                {CONTACT.portalLabel}
              </a>
              <a className="btn btn--whatsapp btn--block" href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp {CONTACT.whatsappDisplay}
              </a>
            </div>

            <div className="drawer__contact">
              <a href={`mailto:${CONTACT.email}`}>
                <Mail size={16} aria-hidden="true" /> {CONTACT.email}
              </a>
              <a href={`mailto:${CONTACT.emailAlt}`}>
                <Mail size={16} aria-hidden="true" /> {CONTACT.emailAlt}
              </a>
              <a href={CONTACT.phoneHref}>
                <Phone size={16} aria-hidden="true" /> {CONTACT.phoneDisplay}
              </a>
              <span>Fax {CONTACT.faxDisplay}</span>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
