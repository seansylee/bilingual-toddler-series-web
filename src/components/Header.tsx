import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { MenuIcon } from './Icons';
import { SocialLinks } from './SocialLinks';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/#books', label: 'Our Books' },
  { to: '/about', label: 'About the Author' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''} ${open ? 'header--open' : ''}`}>
      <div className="container header__inner">
        <Logo onClick={close} />
        <button
          className="header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <MenuIcon open={open} />
        </button>
        <nav id="site-nav" className="nav" aria-label="Main">
          <ul className="nav__links">
            {links.map((l) => (
              <li key={l.label}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  onClick={close}
                  className={({ isActive }) => {
                    // "/#books" and "/" share a pathname; highlight by hash instead.
                    const active = l.to.includes('#') ? pathname === '/' && hash === '#books' : isActive && !(l.to === '/' && hash === '#books');
                    return `nav__link ${active ? 'is-active' : ''}`;
                  }}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <SocialLinks className="nav__social" />
        </nav>
      </div>
    </header>
  );
}
