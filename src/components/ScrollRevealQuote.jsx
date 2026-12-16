import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function RevealWord({ word, italic, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const blur = useTransform(progress, range, [6, 0]);
  const filter = useTransform(blur, (v) => `blur(${v.toFixed(2)}px)`);

  return (
    <motion.span
      style={{
        opacity,
        filter,
        display: 'inline-block',
        willChange: 'opacity, filter',
      }}
      className={italic ? 'serif-italic' : undefined}
    >
      {word}
    </motion.span>
  );
}

/**
 * Renders a display quote whose words sharpen sequentially on scroll.
 * segments: Array<{ text: string, italic?: boolean }>
 */
export default function ScrollRevealQuote({ segments, className = '' }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.82', 'end 0.45'],
  });

  // Flatten segments into individual word tokens while preserving spacing
  const tokens = [];
  segments.forEach((seg) => {
    const words = seg.text.trim().split(/\s+/);
    words.forEach((w) => {
      tokens.push({ word: w, italic: Boolean(seg.italic) });
    });
  });

  const total = tokens.length;

  return (
    <p ref={containerRef} className={className}>
      {tokens.map((token, idx) => {
        const start = idx / total;
        const end = Math.min(1, start + 1.8 / total);
        return (
          <span key={`${token.word}-${idx}`}>
            <RevealWord
              word={token.word}
              italic={token.italic}
              progress={scrollYProgress}
              range={[start, end]}
            />
            {idx < total - 1 ? ' ' : ''}
          </span>
        );
      })}
    </p>
  );
}
