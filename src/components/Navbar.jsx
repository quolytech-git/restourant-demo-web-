import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getNapoliStatus } from '../utils/napoliClock';
import PillButton from './PillButton';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'MENU', to: '/menu', match: '/menu' },
  { label: 'STORY', to: '/story', match: '/story' },
  { label: 'JOURNAL', to: '/journal', match: '/journal' },
  { label: 'GALLERY', to: '/gallery', match: '/gallery' },
  { label: 'VISIT', to: '/reserve', match: '/reserve' },
];

export default function Navbar({ onOpenMobileMenu }) {
  const { pathname } = useLocation();
  const [clock, setClock] = useState(() => getNapoliStatus());

  useEffect(() => {
    const id = setInterval(() => {
      setClock(getNapoliStatus());
    }, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar__left">
        <Link to="/" className="navbar__brand" aria-label="Impasto home">
          Impasto°
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.match || pathname.startsWith(`${item.match}/`);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="navbar__right">
        <div
          className="napoli-clock"
          aria-label={`Napoli local time ${clock.time}, ${clock.isOpen ? 'Open' : 'Closed'}`}
        >
          <span className="napoli-clock__top">NAPOLI / {clock.time}</span>
          <span className="napoli-clock__status">
            <span
              className={`napoli-clock__dot ${
                clock.isOpen ? 'napoli-clock__dot--open' : 'napoli-clock__dot--closed'
              }`}
              aria-hidden="true"
            />
            {clock.statusLabel}
          </span>
        </div>

        <PillButton to="/reserve" variant="outline">
          BOOK A TABLE
        </PillButton>
      </div>

      <button
        type="button"
        className="navbar__mobile-toggle"
        onClick={onOpenMobileMenu}
        aria-label="Open navigation menu"
      >
        <span>MENU</span>
        <span className="navbar__hamburger" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>
    </header>
  );
}
