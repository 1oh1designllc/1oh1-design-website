import React from 'react';

/**
 * The four plates as a rule: cyan, magenta, yellow, black, left to right, the
 * order a press lays them down.
 *
 * Used wherever a plain divider would otherwise sit — the top of the footer,
 * above a case study, under a page title. It is decoration and carries no
 * meaning, so it is aria-hidden and has no contrast threshold to meet.
 *
 * Height comes from className so each use can set its own weight.
 */
const InkRule = ({ className = 'h-1' }) => (
  <div className={`flex w-full ${className}`} aria-hidden="true">
    <span className="flex-1 bg-ink-c" />
    <span className="flex-1 bg-ink-m" />
    <span className="flex-1 bg-ink-y" />
    <span className="flex-1 bg-ink-k" />
  </div>
);

export default InkRule;
