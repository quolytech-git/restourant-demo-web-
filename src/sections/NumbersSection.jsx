import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { ASSETS } from '../data/assets';
import { FORNO_METRICS } from '../data/storyData';
import './NumbersSection.css';

function AnimatedCounter({ target }) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: '0px 0px -30px 0px',
    amount: 'some',
  });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref} style={{ display: 'inline-block', minWidth: '1ch' }}>
      {value}
    </span>
  );
}

export default function NumbersSection() {
  return (
    <section className="numbers-section" aria-label="Forno in numbers">
      <div className="numbers-grid">
        <div className="numbers-visual">
          <div className="numbers-frame">
            <div className="numbers-ring-outer" aria-hidden="true" />
            <div className="numbers-ring-inner" aria-hidden="true" />
            <div className="numbers-arch">
              <img
                src={ASSETS.clayJar}
                alt="Poçi i Beratit clay olive oil jar since 1962"
                loading="lazy"
              />
            </div>
          </div>
          <p className="numbers-caption">
            Fig. 01 — Poçi i Beratit, the clay jar that has held our olive oil
            since 1962
          </p>
        </div>

        <div className="numbers-content">
          <p className="eyebrow">(06)&nbsp;&nbsp;IN NUMBERS</p>
          <h2 className="h2-display">
            Numbers that <span className="serif-italic">taste</span> like
            something.
          </h2>

          <div className="numbers-metrics">
            {FORNO_METRICS.map((metric) => (
              <div key={metric.caption} className="numbers-metric">
                <div className="numbers-metric__value">
                  <AnimatedCounter target={metric.target} />
                  <span
                    className={`numbers-metric__unit ${
                      metric.unitItalic ? 'numbers-metric__unit--italic' : ''
                    }`}
                  >
                    {metric.unit}
                  </span>
                </div>
                <p className="body-copy">{metric.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
