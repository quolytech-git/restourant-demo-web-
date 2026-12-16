import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ASSETS } from '../data/assets';
import PillButton from '../components/PillButton';
import './RoomSection.css';

export default function RoomSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const portalWidth = useTransform(scrollYProgress, [0, 0.72], ['32vw', '100vw']);
  const portalHeight = useTransform(scrollYProgress, [0, 0.72], ['68vh', '100vh']);
  const portalRadius = useTransform(
    scrollYProgress,
    [0, 0.68],
    ['500px 500px 0px 0px', '0px 0px 0px 0px']
  );
  const imgScale = useTransform(scrollYProgress, [0, 0.75], [1.14, 1]);

  const leftWordX = useTransform(scrollYProgress, [0, 0.65], [0, -280]);
  const rightWordX = useTransform(scrollYProgress, [0, 0.65], [0, 280]);
  const splitOpacity = useTransform(scrollYProgress, [0.15, 0.58], [1, 0]);
  const bottomOpacity = useTransform(scrollYProgress, [0.45, 0.8], [0, 1]);
  const bottomY = useTransform(scrollYProgress, [0.45, 0.8], [28, 0]);

  return (
    <section ref={sectionRef} className="room-section" aria-label="The room">
      <div className="room-sticky">
        <motion.div
          className="room-portal"
          style={{
            width: portalWidth,
            height: portalHeight,
            borderRadius: portalRadius,
          }}
        >
          <motion.img
            src={ASSETS.roomDining}
            alt="Candlelit long dining table inside Impasto"
            className="room-portal__img"
            style={{ scale: imgScale }}
            loading="lazy"
          />
          <div className="room-portal__scrim" />
        </motion.div>

        <motion.div
          className="room-split-headline"
          style={{ opacity: splitOpacity }}
          aria-hidden="true"
        >
          <motion.span
            className="room-split-headline__word"
            style={{ x: leftWordX }}
          >
            More than
          </motion.span>
          <motion.span
            className="room-split-headline__word serif-italic"
            style={{ x: rightWordX }}
          >
            just pizza.
          </motion.span>
        </motion.div>

        <motion.div
          className="room-overlay-bottom"
          style={{ opacity: bottomOpacity, y: bottomY }}
        >
          <div className="room-overlay-bottom__copy">
            <p className="eyebrow">(05)&nbsp;&nbsp;THE ROOM</p>
            <p className="room-overlay-bottom__text">
              Sixty covers, one long table and a dome that glows until the last
              guest leaves.
            </p>
          </div>

          <PillButton to="/gallery" variant="outline">
            STEP INSIDE
          </PillButton>
        </motion.div>
      </div>
    </section>
  );
}
