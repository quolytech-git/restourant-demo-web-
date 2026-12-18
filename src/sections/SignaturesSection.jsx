import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { MENU_ITEMS, SIGNATURE_SLUGS } from '../data/menuData';
import PillButton from '../components/PillButton';
import './SignaturesSection.css';

const SIGNATURE_ITEMS = SIGNATURE_SLUGS.map((slug) =>
  MENU_ITEMS.find((item) => item.slug === slug)
).filter(Boolean);

export default function SignaturesSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [maxShift, setMaxShift] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      if (window.innerWidth <= 809) {
        setMaxShift(0);
        return;
      }
      const overflow = trackRef.current.scrollWidth - window.innerWidth;
      setMaxShift(Math.max(0, overflow));
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.45,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxShift]);

  return (
    <section
      ref={sectionRef}
      className="signatures-section"
      aria-label="Signature pizzas"
    >
      <div className="signatures-sticky">
        <motion.div ref={trackRef} className="signatures-track" style={{ x }}>
          <div className="signatures-intro-panel">
            <p className="eyebrow">(04)&nbsp;&nbsp;SIGNATURES</p>
            <h2 className="signatures-intro-panel__title">
              Four pizzas we’d <span className="serif-italic">defend</span> in
              court.
            </h2>
            <p className="body-copy signatures-intro-panel__copy">
              Baked at 485° for ninety seconds. Made from dough that rested for
              two days.
            </p>
            <div>
              <PillButton to="/menu" variant="solid">
                SEE THE FULL MENU
              </PillButton>
            </div>
          </div>

          {SIGNATURE_ITEMS.map((dish) => (
            <Link
              key={dish.slug}
              to={`/menu/${dish.slug}`}
              className="signatures-card"
              data-cursor="taste"
            >
              <div className="signatures-card__top">
                <span className="signatures-card__num">{dish.number}</span>
                <span className="signatures-card__price">{dish.price}</span>
              </div>

              <div className="signatures-card__media">
                <img
                  src={dish.topDownImage}
                  alt={dish.name}
                  loading="lazy"
                />
              </div>

              <div className="signatures-card__bottom">
                <h3 className="h3-card">{dish.name}</h3>
                <p className="body-copy">{dish.tagline}</p>
              </div>
            </Link>
          ))}

          <div className="signatures-end-panel">
            <h2 className="h2-display">
              Sixteen more
              <br />
              <span className="serif-italic">waiting.</span>
            </h2>
            <PillButton to="/menu" variant="solid">
              OPEN THE MENU
            </PillButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
