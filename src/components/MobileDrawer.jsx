import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { getNapoliStatus } from '../utils/napoliClock';
import PillButton from './PillButton';
import './MobileDrawer.css';

const DRAWER_LINKS = [
  { label: 'Menu', to: '/menu' },
  { label: 'Story', to: '/story' },
  { label: 'Journal', to: '/journal' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Visit', to: '/reserve' },
];

export default function MobileDrawer({ open, onClose }) {
  const { pathname } = useLocation();
  const [clock, setClock] = useState(() => getNapoliStatus());

  useEffect(() => {
    if (!open) return;
    setClock(getNapoliStatus());

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mobile-drawer__header">
            <Link to="/" className="mobile-drawer__brand" onClick={onClose}>
              Impasto°
            </Link>
            <button
              type="button"
              className="mobile-drawer__close"
              onClick={onClose}
              aria-label="Close navigation menu"
            >
              <span>CLOSE</span>
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <nav className="mobile-drawer__nav" aria-label="Mobile navigation links">
            {DRAWER_LINKS.map((item, idx) => {
              const isActive =
                pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.06 + idx * 0.045,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className={`mobile-drawer__link ${
                      isActive ? 'mobile-drawer__link--active' : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <div className="mobile-drawer__footer">
            <div className="mobile-drawer__clock">
              <span>NAPOLI / {clock.time}</span>
              <span className="mobile-drawer__status">
                <span
                  className={`napoli-clock__dot ${
                    clock.isOpen
                      ? 'napoli-clock__dot--open'
                      : 'napoli-clock__dot--closed'
                  }`}
                  aria-hidden="true"
                />
                {clock.statusLabel}
              </span>
            </div>

            <PillButton to="/reserve" variant="outline" onClick={onClose}>
              BOOK A TABLE
            </PillButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
