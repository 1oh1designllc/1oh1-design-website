import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Logo from './Logo.jsx';

/**
 * The lockup as four ink plates drifting out of register and back.
 *
 * Same idea as the Fix my file headline, but looping, and tuned down hard: in
 * a sticky header the logo is on screen the whole time someone is reading, so
 * the cycle spends most of itself at rest. `CYCLE` is the full loop in
 * seconds and the plates only move through the first 40% of it — at the
 * default that is about 2.4s of motion and 3.6s holding still, registered.
 *
 * Tuning, both here:
 *   CYCLE  — longer is calmer. 10 makes it a slow heartbeat; 3 is restless.
 *   SPREAD — how far the plates slip, in px. Sized for a 32-40px tall mark;
 *            much more and a logo this small just reads as blurred.
 *
 * mix-blend-multiply is how real overprinted inks behave, and it only works
 * on a light background. Both the header and the footer sit on bg-background,
 * which is white, and the site never sets the dark class. On a dark surface
 * these plates would disappear into it and would need screen blending instead.
 */
const CYCLE = 6;
const SPREAD = 2.5;

const PLATES = [
  { color: '#00AEEF', x: -SPREAD, y: -SPREAD * 0.4 },
  { color: '#EC008C', x: SPREAD * 0.9, y: -SPREAD * 0.55 },
  { color: '#FFF200', x: -SPREAD * 0.35, y: SPREAD * 0.65 }
];

const AnimatedLogo = ({ className = '', label = '1OH1 Design LLC' }) => {
  const reduceMotion = useReducedMotion();

  return (
    <span className={`relative inline-block ${className}`}>
      {!reduceMotion &&
        PLATES.map((plate) => (
          <motion.span
            key={plate.color}
            aria-hidden="true"
            className="absolute inset-0 mix-blend-multiply pointer-events-none"
            style={{ color: plate.color }}
            animate={{ x: [0, plate.x, 0], y: [0, plate.y, 0] }}
            transition={{
              duration: CYCLE,
              times: [0, 0.2, 0.4],
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            <Logo className="h-full w-auto" />
          </motion.span>
        ))}
      <Logo className="relative h-full w-auto" label={label} />
    </span>
  );
};

export default AnimatedLogo;
