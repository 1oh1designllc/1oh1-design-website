import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Logo from './Logo.jsx';

/**
 * The lockup as four ink plates drifting out of register and back.
 *
 * Same idea as the Fix my file headline, but looping, and tuned down hard: in
 * a sticky header the mark is on screen the whole time someone is reading, so
 * the cycle spends nearly all of itself at rest.
 *
 * Tuning, all here. MOTION and CYCLE are independent on purpose — the
 * keyframe times are derived from them, so changing CYCLE lengthens the pause
 * without altering how fast the plates actually travel:
 *   CYCLE  — the whole loop. Raise it for a rarer slip, lower it for a busier
 *            one. At 16s it goes by roughly four times a minute.
 *   MOTION — how long one slip-and-settle takes. Independent of the pause.
 *   SPREAD — how far the plates slip, in px. Sized for a 32-40px tall mark;
 *            much more and a logo this small just reads as blurred.
 *
 * mix-blend-multiply is how real overprinted inks behave, and it only works
 * on a light background. The header sits on bg-background, which is white,
 * and the site never sets the dark class. On a dark surface these plates
 * would vanish into it and would need screen blending instead.
 */
const CYCLE = 16;
const MOTION = 2.4;
const SPREAD = 2.5;

// Plates move through the opening MOTION seconds, then hold registered for
// the rest of the loop.
const MOTION_END = MOTION / CYCLE;
const KEYFRAME_TIMES = [0, MOTION_END / 2, MOTION_END, 1];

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
            animate={{ x: [0, plate.x, 0, 0], y: [0, plate.y, 0, 0] }}
            transition={{
              duration: CYCLE,
              times: KEYFRAME_TIMES,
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
