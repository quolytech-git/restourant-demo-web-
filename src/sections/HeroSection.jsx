import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ASSETS } from '../data/assets';
import './HeroSection.css';

const TITLE_LINES = [
  { text: 'Pizza', italic: false },
  { text: 'Beyond', italic: false },
  { text: 'Ordinary.', italic: true },
];

export default function HeroSection() {
  const stageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    mass: 0.6,
  });

  // Scroll-linked vertical separation of floating ingredients
  const sliceY = useTransform(smoothProgress, [0, 0.72], [0, -520]);
  const sliceRotate = useTransform(smoothProgress, [0, 0.72], [0, -7]);
  const basilSharpY = useTransform(smoothProgress, [0, 0.72], [0, -640]);
  const basilBlurY = useTransform(smoothProgress, [0, 0.72], [0, -390]);
  const tomatoY = useTransform(smoothProgress, [0, 0.72], [0, -470]);
  const dustY = useTransform(smoothProgress, [0, 0.72], [0, -240]);
  const pedestalY = useTransform(smoothProgress, [0, 0.72], [0, 70]);
  const shadowOpacity = useTransform(smoothProgress, [0, 0.35], [0.85, 0]);
  const shadowScale = useTransform(smoothProgress, [0, 0.35], [1, 0.65]);
  const scrollPromptOpacity = useTransform(smoothProgress, [0, 0.14], [1, 0]);

  // Subtle 3D mouse tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 120,
    damping: 26,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 120,
    damping: 26,
  });
  const shiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-24, 24]), {
    stiffness: 120,
    damping: 26,
  });

  useEffect(() => {
    const onPointerMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      mouseX.set(nx);
      mouseY.set(ny);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [mouseX, mouseY]);

  let charCursor = 0;

  return (
    <header ref={stageRef} className="hero-stage">
      <div className="hero-sticky">
        <div className="hero-grid">
          <div className="hero-copy">
            <motion.p
              className="eyebrow hero-eyebrow-desktop"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              (01)&nbsp;&nbsp;FURRË DRURI SHQIPTARE — EST. 1962
            </motion.p>
            <motion.p
              className="eyebrow hero-eyebrow-mobile"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              (01)&nbsp;&nbsp;TIRANA — EST. 1962
            </motion.p>

            <h1 className="h1-hero hero-title" aria-label="Pizza Beyond Ordinary.">
              {TITLE_LINES.map((line) => (
                <span
                  key={line.text}
                  className={`hero-title__line ${line.italic ? 'serif-italic' : ''}`}
                >
                  {line.text.split('').map((ch, idx) => {
                    const order = charCursor++;
                    return (
                      <motion.span
                        key={`${line.text}-${idx}`}
                        className="hero-title__char"
                        initial={{ y: '108%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.9,
                          delay: 0.14 + order * 0.025,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        {ch}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </h1>

            <motion.p
              className="body-copy hero-subcopy"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              Forty-eight hours of dough. Ninety seconds of fire. One oven that
              hasn’t gone cold since 1962.
            </motion.p>
          </div>

          <div className="hero-visual-wrap" aria-hidden="true">
            <motion.div
              className="hero-3d-rig"
              style={{
                rotateX,
                rotateY,
                x: shiftX,
              }}
            >
              {/* Ambient flour & ember specks */}
              <motion.div
                className="hero-layer hero-layer--dust"
                style={{ y: dustY, translateZ: 40 }}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 0.75, scale: 1 }}
                transition={{ duration: 1.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="hero-float-dust">
                  <img src={ASSETS.flourDust} alt="" />
                </div>
              </motion.div>

              {/* Charred stone pedestal */}
              <motion.div
                className="hero-layer hero-layer--pedestal"
                style={{ y: pedestalY, translateZ: -40 }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.3, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <img src={ASSETS.stonePedestal} alt="" />
              </motion.div>

              {/* Radial shadow under slice */}
              <motion.div
                className="hero-layer hero-layer--shadow"
                style={{
                  opacity: shadowOpacity,
                  scale: shadowScale,
                  translateZ: -15,
                }}
              >
                <div className="hero-float-shadow">
                  <img src={ASSETS.sliceShadow} alt="" />
                </div>
              </motion.div>

              {/* Floating pepperoni pizza slice */}
              <motion.div
                className="hero-layer hero-layer--slice"
                style={{ y: sliceY, rotate: sliceRotate, translateZ: 70 }}
                initial={{ opacity: 0, y: 80, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="hero-float-bob">
                  <img src={ASSETS.heroSlice} alt="" />
                </div>
              </motion.div>

              {/* Sharp floating basil leaf */}
              <motion.div
                className="hero-layer hero-layer--basil-sharp"
                style={{ y: basilSharpY, translateZ: 110 }}
                initial={{ opacity: 0, x: -30, y: 50 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 1.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="hero-float-sway">
                  <img src={ASSETS.basilSharp} alt="" />
                </div>
              </motion.div>

              {/* Halved cherry tomato */}
              <motion.div
                className="hero-layer hero-layer--tomato"
                style={{ y: tomatoY, translateZ: 125 }}
                initial={{ opacity: 0, x: 30, y: 40 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 1.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="hero-float-bob--delayed">
                  <img src={ASSETS.cherryTomato} alt="" />
                </div>
              </motion.div>

              {/* Foreground shallow DOF blurred basil */}
              <motion.div
                className="hero-layer hero-layer--basil-blur"
                style={{ y: basilBlurY, translateZ: 155 }}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="hero-float-sway--delayed">
                  <img src={ASSETS.basilBlur} alt="" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="hero-bottom-bar"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span style={{ opacity: scrollPromptOpacity }}>
            — SCROLL TO TASTE
          </motion.span>
          <span className="hero-bottom-bar__center">
            41.3275° N — 19.8187° E
          </span>
          <span className="hero-bottom-bar__right">
            RRUGA MUSTAFA MATOHITI 18, TIRANA
          </span>
        </motion.div>
      </div>
    </header>
  );
}
