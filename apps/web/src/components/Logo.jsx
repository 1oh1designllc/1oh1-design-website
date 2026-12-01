import React from 'react';

/**
 * 1OH1 Design lockup, drawn inline so it can take its colour from CSS.
 *
 * Paths are exactly as exported from Illustrator — see
 * src/assets/brand/1OH1-lockup-white.svg and 1OH1-lockup-black.svg, which share
 * identical geometry and differ only in fill. Rendering once with
 * fill="currentColor" replaces the old dark:invert / brightness-0 invert filters:
 * the logo simply follows the surrounding text colour.
 *
 * The viewBox is cropped to the artwork bounds rather than the 504x504 export
 * canvas, so Tailwind height utilities (h-8, h-36) size the mark itself.
 */
const Logo = ({ className = '', label = '1OH1 Design LLC', ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="45.9 133.91 411.81 237.66"
    fill="currentColor"
    role="img"
    aria-label={label}
    className={className}
    {...props}
  >
    <path d="M117.45,133.92v176.93h123.77v-176.93H117.45ZM189.18,271.5h-19.68v-98.26h19.68V271.5Z" />
    <polygon points="45.9 135.31 45.9 310.85 97.94 310.85 97.94 133.91 45.9 135.31" />
    <polygon points="405.67 135.31 405.67 310.85 457.71 310.85 457.71 133.91 405.67 135.31" />
    <polygon points="335.17 133.92 335.17 216.86 312.36 216.86 312.36 133.92 260.32 133.92 260.32 310.85 312.36 310.85 312.36 256.18 335.17 256.18 335.17 310.85 387.2 310.85 387.2 133.92 335.17 133.92" />
    <path d="M335.17,324.44h11.1c6.2,0,7.86,1.81,7.86,7.96v30.88c0,6.15-1.66,7.95-7.86,7.95h-11.1V324.44ZM345.55,367.16c3.53,0,3.82-1.14,3.82-4.75v-29.14c0-3.61-.29-4.75-3.82-4.75h-5.63v38.64H345.55Z" />
    <path d="M365.02,344.7h8.29v4.01h-8.29v18.45h9.73v4.07h-14.49v-46.79h14.49v4.08h-9.73V344.7Z" />
    <path d="M392.06,358.8c0-4.41-.87-5.75-6.06-10.16-6.13-5.28-7.28-7.08-7.28-12.9v-3.68c0-6.15,1.66-7.95,7.79-7.95h2.59c6.13,0,7.72,1.8,7.72,7.95v7.96h-4.47v-7.09c0-3.61-.29-4.74-3.75-4.74h-1.37c-3.47,0-3.75,1.13-3.75,4.68v2.8c0,4.35.86,5.75,6.05,10.16,6.13,5.22,7.29,7.09,7.29,12.91v4.87c0,6.15-1.59,7.96-7.72,7.96h-2.59c-6.13,0-7.79-1.81-7.79-7.96v-9.29h4.47v8.43c0,3.61.29,4.74,3.75,4.74h1.37c3.46,0,3.75-1.13,3.75-4.74V358.8Z" />
    <path d="M402.44,324.44h4.76v46.79h-4.76V324.44Z" />
    <path d="M422.77,345.83h9.23v17.78c0,6.15-1.58,7.96-7.78,7.96h-3.1c-6.21,0-7.86-1.81-7.86-7.96v-31.55c0-6.15,1.65-7.95,7.86-7.95h3.1c6.2,0,7.78,1.8,7.78,7.95v8.63h-4.54v-7.76c0-3.61-.21-4.74-3.75-4.74h-1.87c-3.54,0-3.75,1.13-3.75,4.74v29.82c0,3.61.21,4.74,3.75,4.74h1.87c3.54,0,3.75-1.13,3.75-4.74v-12.84h-4.69V345.83Z" />
    <path d="M443.61,340.42c-.72-2.81-1.22-5.42-1.66-7.96.08,2.54.15,5.15.15,8.09v30.68h-4.11v-46.79h6.13l7.28,28.81c.72,2.88,1.23,5.49,1.66,8.03-.07-2.54-.22-5.15-.22-8.09v-28.75h4.19v46.79h-5.34L443.61,340.42Z" />
    <rect x="45.9" y="324.11" width="268.4" height="47.14" />
  </svg>
);

export default Logo;
