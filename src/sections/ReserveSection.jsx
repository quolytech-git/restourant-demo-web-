import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ASSETS } from '../data/assets';
import PillButton from '../components/PillButton';
import './ReserveSection.css';

const MARQUEE_PHRASE = 'Prenota  ·  Reserve  ·  Réserver  ·  Reservar  ·  ';

export default function ReserveSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const pizzaY = useTransform(scrollYProgress, [0, 1], [36, -48]);
  const basilY = useTransform(scrollYProgress, [0, 1], [54, -68]);
  const tomatoY = useTransform(scrollYProgress, [0, 1], [42, -56]);

  return (
    <section
      ref={sectionRef}
      className="reserve-cta"
      aria-label="Reserve a table"
    >
      <div className="reserve-cta__header">
        <p className="eyebrow">(08)&nbsp;&nbsp;TONIGHT AT IMPASTO</p>
        <h2 className="h2-display">
          Your table
          <br />
          <span className="serif-italic">is waiting.</span>
        </h2>
        <PillButton to="/reserve" variant="solid">
          RESERVE A TABLE
        </PillButton>
        <p className="reserve-cta__walkins">Walk-ins welcome until 22:00</p>
      </div>

      <div className="reserve-cta__stage" aria-hidden="true">
        <div className="reserve-marquee">
          <div className="reserve-marquee__track">
            <span className="reserve-marquee__item">{MARQUEE_PHRASE}</span>
            <span className="reserve-marquee__item">{MARQUEE_PHRASE}</span>
            <span className="reserve-marquee__item">{MARQUEE_PHRASE}</span>
            <span className="reserve-marquee__item">{MARQUEE_PHRASE}</span>
          </div>
        </div>

        <div className="reserve-pizza-rig">
          <div className="reserve-layer reserve-layer--dust">
            <img src={ASSETS.flourDust} alt="" loading="lazy" />
          </div>

          <div className="reserve-layer reserve-layer--pedestal">
            <img src={ASSETS.stonePedestal} alt="" loading="lazy" />
          </div>

          <div className="reserve-layer reserve-layer--shadow hero-float-shadow">
            <img src={ASSETS.sliceShadow} alt="" loading="lazy" />
          </div>

          <motion.div
            className="reserve-layer reserve-layer--pizza"
            style={{ y: pizzaY }}
          >
            <div className="hero-float-bob">
              <img src={ASSETS.wholePizza} alt="" loading="lazy" />
            </div>
          </motion.div>

          <motion.div
            className="reserve-layer reserve-layer--basil-left"
            style={{ y: basilY }}
          >
            <div className="hero-float-sway">
              <img src={ASSETS.basilSharp} alt="" loading="lazy" />
            </div>
          </motion.div>

          <motion.div
            className="reserve-layer reserve-layer--tomato"
            style={{ y: tomatoY }}
          >
            <div className="hero-float-bob">
              <img src={ASSETS.cherryTomato} alt="" loading="lazy" />
            </div>
          </motion.div>

          <motion.div
            className="reserve-layer reserve-layer--basil-right"
            style={{ y: basilY }}
          >
            <div className="hero-float-sway">
              <img src={ASSETS.basilBlur} alt="" loading="lazy" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
