import { useRef } from 'react';
import { useScroll, useTransform } from 'framer-motion';
import ScrollRevealQuote from '../components/ScrollRevealQuote';
import CircularSeal from '../components/CircularSeal';
import './ManifestoSection.css';

const MANIFESTO_SEGMENTS = [
  { text: 'We believe a pizza should be eaten within' },
  { text: 'ninety seconds', italic: true },
  { text: 'of leaving the fire, at a table crowded with people you' },
  { text: 'love,', italic: true },
  { text: 'in a room that smells of oak smoke and' },
  { text: 'patience.', italic: true },
  { text: 'Everything else is just bread.' },
];

export default function ManifestoSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const sealRotate = useTransform(scrollYProgress, [0, 1], [0, 220]);

  return (
    <section
      ref={sectionRef}
      className="manifesto"
      aria-label="Manifesto"
    >
      <div className="manifesto__header">
        <p className="eyebrow">(02)&nbsp;&nbsp;MANIFESTO</p>
        <p className="eyebrow-muted">READ SLOWLY</p>
      </div>

      <ScrollRevealQuote
        segments={MANIFESTO_SEGMENTS}
        className="manifesto__quote"
      />

      <div className="manifesto__footer">
        <div className="manifesto__attribution">
          <span className="manifesto__author">Gennaro Esposito</span>
          <span className="eyebrow-muted">THIRD-GENERATION PIZZAIOLO</span>
        </div>

        <div className="manifesto__seal">
          <CircularSeal rotate={sealRotate} size={146} />
        </div>
      </div>
    </section>
  );
}
