import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import './CustomCursor.css';

export default function CustomCursor() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'interactive' | 'taste' | 'view'

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 450, damping: 38, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 450, damping: 38, mass: 0.4 });

  useEffect(() => {
    setMode('default');
  }, [pathname]);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (!(target instanceof Element)) return;

      const cursorTag = target.closest('[data-cursor]');
      if (cursorTag) {
        const val = cursorTag.getAttribute('data-cursor');
        if (val === 'taste' || val === 'view') {
          setMode(val);
          return;
        }
      }

      if (target.closest('a, button, [role="button"], input, select, textarea')) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [rawX, rawY]);

  const isBadge = mode === 'taste' || mode === 'view';
  const variantClass = isBadge
    ? 'custom-cursor--badge'
    : mode === 'interactive'
      ? 'custom-cursor--interactive'
      : 'custom-cursor--default';

  return (
    <motion.div
      aria-hidden="true"
      className={`custom-cursor ${variantClass}`}
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
        opacity: visible ? 1 : 0,
      }}
    >
      <span className="custom-cursor__dot" />
      <span className="custom-cursor__label">
        {mode === 'taste' ? 'TASTE' : mode === 'view' ? 'VIEW' : ''}
      </span>
    </motion.div>
  );
}
