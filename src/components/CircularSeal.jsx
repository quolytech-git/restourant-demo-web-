import { useId } from 'react';
import { motion } from 'framer-motion';

export default function CircularSeal({ rotate, size = 148 }) {
  const pathId = useId();
  const radius = 83.6;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      style={{
        width: size,
        height: size,
        position: 'relative',
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        style={{ rotate, overflow: 'visible' }}
      >
        <defs>
          <path
            id={pathId}
            d="M100,100 m-83.6,0 a83.6,83.6 0 1,1 167.2,0 a83.6,83.6 0 1,1 -167.2,0"
          />
        </defs>
        <text
          fill="#F4E9DA"
          fontFamily="var(--font-sans)"
          fontWeight="500"
          fontSize="13"
          letterSpacing="2"
        >
          <textPath
            href={`#${pathId}`}
            textLength={circumference}
            lengthAdjust="spacing"
          >
            IMPASTO · DAL 1962 · NAPOLI · FUOCO ·&nbsp;
          </textPath>
        </text>
        <circle cx="100" cy="100" r="5" fill="#E2AE78" />
      </motion.svg>
    </div>
  );
}
