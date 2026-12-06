import React from 'react';
import { motion } from 'framer-motion';

/**
 * Before/after proof for the file-fix offer.
 *
 * Each example points at the artwork it expects in public/work/. Until a file
 * is actually there the pane falls back to a labelled placeholder, so adding
 * the real thing is purely an upload -- drop the correctly named file in and
 * the page picks it up on the next deploy, with no code change.
 *
 * Filenames are fixed by that contract and are listed in docs/WORK-ASSETS.md.
 * Renaming one here means renaming the file too, or the pane silently falls
 * back to the placeholder.
 *
 * Keep `note` filled on any example whose image is a simulation rather than a
 * straight render of the file, so the page never implies more than it shows.
 */
const examples = [
  {
    id: 'bleed',
    problem: 'No bleed',
    tier: 'Fix my file · $49',
    before: '/work/bleed-before.png',
    after: '/work/bleed-after.png',
    beforeCaption: 'Art stops at the trim line',
    afterCaption: 'Art extended 1/8 in past trim, crop marks added',
    explanation:
      'Cutting is never exact to the millimetre. Without bleed, a blade landing a hair outside the trim leaves a white sliver down the edge of every piece in the run.',
    note: null
  },
  {
    id: 'lowres',
    problem: 'Low-resolution logo',
    tier: 'Design work · from $75',
    before: '/work/lowres-before.png',
    after: '/work/lowres-after.png',
    beforeCaption: '72 dpi web logo enlarged to print size',
    afterCaption: 'Redrawn as clean vector, sharp at any size',
    explanation:
      'A logo pulled off a website has no detail to enlarge. Scaling it up cannot invent edges, so it has to be redrawn rather than adjusted.',
    note: null
  },
  {
    id: 'cmyk',
    problem: 'RGB artwork',
    tier: 'Fix my file · $49',
    before: '/work/cmyk-before.png',
    after: '/work/cmyk-after.png',
    beforeCaption: 'RGB on screen',
    afterCaption: 'Converted to CMYK, closer to what the press gives you',
    explanation:
      'Screens light pixels up; ink sits on paper. The brightest screen colors have no ink equivalent, so an untouched RGB file comes back duller than it looked.',
    note: 'Shown as a simulation. You are reading this on an RGB screen, so no image can show a true CMYK result.'
  }
];

const Placeholder = ({ kind }) => (
  <div className="relative w-full aspect-[4/3] border-2 border-dashed border-muted-foreground/40 bg-muted flex flex-col items-center justify-center gap-2 text-center px-4">
    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
      {kind} image
    </span>
    <span className="text-xs text-muted-foreground/70">Placeholder</span>
  </div>
);

// Falls back to the placeholder if the file is not there yet, so artwork can
// be added by dropping correctly named files into public/work/ with no code
// change. A missing image shows the placeholder rather than a broken-image
// icon, which means a half-finished upload never looks like a bug on a live
// page someone is being asked to pay from.
const Pane = ({ kind, src, alt, caption, accent }) => {
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => setFailed(false), [src]);
  const showImage = src && !failed;

  return (
    <figure className="m-0 flex flex-col gap-3">
      <figcaption className="flex items-center gap-2">
        <span className={`inline-block w-3 h-3 border-2 border-foreground ${accent}`} aria-hidden="true" />
        <span className="text-xs font-bold uppercase tracking-widest">{kind}</span>
      </figcaption>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="w-full aspect-[4/3] object-contain border-2 border-foreground bg-white"
        />
      ) : (
        <Placeholder kind={kind} />
      )}
      <p className="text-sm text-muted-foreground leading-snug">{caption}</p>
    </figure>
  );
};

const FixExamples = () => (
  <section className="py-24 bg-background">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mb-16"
      >
        <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">
          What a fix looks like
        </p>
        <h2 className="mb-4">Three files that would not have printed</h2>
        <p className="text-lg text-muted-foreground">
          These are the problems that come up most often, and what each one looks like once it is sorted.
        </p>
      </motion.div>

      <div className="flex flex-col gap-16">
        {examples.map((example, index) => (
          <motion.article
            key={example.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 lg:gap-12 border-t-2 border-foreground pt-8"
          >
            <header className="flex flex-col gap-3">
              <h3 className="text-2xl font-bold">{example.problem}</h3>
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                {example.tier}
              </p>
              <p className="text-muted-foreground leading-relaxed">{example.explanation}</p>
              {example.note && (
                <p className="text-sm text-muted-foreground/80 italic leading-snug">{example.note}</p>
              )}
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Pane
                kind="Before"
                src={example.before}
                alt={`${example.problem}: ${example.beforeCaption}`}
                caption={example.beforeCaption}
                accent="bg-ink-m"
              />
              <Pane
                kind="After"
                src={example.after}
                alt={`${example.problem} resolved: ${example.afterCaption}`}
                caption={example.afterCaption}
                accent="bg-ink-c"
              />
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default FixExamples;
