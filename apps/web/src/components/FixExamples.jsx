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
    // Drawn in SVG by Bleed. To use photographs of a real job instead, delete
    // the `render` key and drop the two files named in docs/WORK-ASSETS.md
    // into public/work/.
    render: 'bleed',
    before: null,
    after: null,
    beforeCaption: null,
    afterCaption: null,
    explanation:
      'Cutting is never exact to the millimetre. Without bleed, a blade landing a hair outside the trim leaves a white sliver down the edge of every piece in the run.',
    note: 'Drawn at an exaggerated scale. A real drift is a fraction of a millimetre — enough to see on the finished piece, too small to draw.'
  },
  {
    id: 'lowres',
    problem: 'Low-resolution logo',
    tier: 'Design work · from $75',
    // Drawn in CSS/SVG by Resolution rather than loaded as artwork. To go back
    // to photographs instead, delete the `render` key and drop the two files
    // named in docs/WORK-ASSETS.md into public/work/.
    render: 'resolution',
    before: null,
    after: null,
    beforeCaption: null,
    afterCaption: null,
    explanation:
      'A logo pulled off a website has no detail to enlarge. Upscaling guesses at pixels rather than adding any, so the edges stay soft however big you make it. It has to be redrawn rather than adjusted.',
    note: 'Drawn at an exaggerated scale so the blocks are visible on screen. A real 72 dpi logo at print size looks softer and blurrier than this rather than squarer.'
  },
  {
    id: 'cmyk',
    problem: 'RGB artwork',
    tier: 'Fix my file · $49',
    // Drawn in CSS by ColorShift rather than loaded as artwork, so no
    // before/after files are needed for this one.
    render: 'colorShift',
    before: null,
    after: null,
    beforeCaption: null,
    afterCaption: null,
    explanation:
      'Screens light pixels up; ink sits on paper. The brightest screen colors have no ink equivalent, so an untouched RGB file comes back duller than it looked.',
    note: 'Shown as a simulation. You are reading this on an RGB screen, so nothing here can show a true CMYK result \u2014 the lower row is how far each colour has to move, not the exact ink.'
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

// Mirrors the "Why the colors shift" segment of tutorial video 01, down to the
// swatch values, the row labels and the arrows between them: someone who
// watches the video and clicks through should recognise the same picture.
// Kept in CSS rather than an image on purpose -- these are flat colours, so a
// screenshot would add a JPEG of a colour instead of the colour itself, and
// the honesty note below applies either way.
//
// Pairs are the start and end of the animation in that segment's script.
// If the video is re-cut, re-read them from
// will-it-print-tutorials/video-01-rgb-cmyk/segments/03-shift.html.
const SWATCHES = [
  { name: 'electric blue', screen: '#0a5cff', print: '#4a6fa5' },
  { name: 'neon green', screen: '#19ff5a', print: '#57ad6e' },
  { name: 'hot pink', screen: '#ff2bbb', print: '#c45f98' }
];

const SwatchRow = ({ label, sub, tone, showNames }) => (
  <div className="flex flex-col gap-3">
    <div className="flex flex-col">
      <span className="text-lg font-black tracking-tight text-foreground">{label}</span>
      <span className="text-sm font-bold text-muted-foreground">{sub}</span>
    </div>
    <div className="grid grid-cols-3 gap-3">
      {SWATCHES.map((s) => (
        <div key={s.name} className="flex flex-col gap-2">
          <div
            className="w-full aspect-[5/3] border-2 border-foreground"
            style={{ backgroundColor: s[tone] }}
            role="img"
            aria-label={`${s.name}, ${tone === 'screen' ? 'as it looks on screen' : 'as it prints'}`}
          />
          {showNames && (
            <span className="text-xs font-bold text-muted-foreground text-center">{s.name}</span>
          )}
        </div>
      ))}
    </div>
  </div>
);

const ColorShift = () => (
  <div className="flex flex-col gap-5">
    <SwatchRow label="On screen" sub="RGB · vivid" tone="screen" />
    <div className="grid grid-cols-3 gap-3" aria-hidden="true">
      {SWATCHES.map((s) => (
        <span key={s.name} className="text-center text-2xl font-black text-muted-foreground/60">
          ↓
        </span>
      ))}
    </div>
    <SwatchRow label="In print" sub="CMYK · what ink can hit" tone="print" showNames />
  </div>
);

// Mirrors tutorial video 02: the same magenta circle, the same pixel grid, the
// same pairing of a blocky version against a smooth one, so someone who watches
// the resolution video and clicks through recognises the picture.
//
// The grid is the one from the "You can't enlarge your way out" segment
// (05-enlarge.html), not the coarser one in 02-screen-vs-press.html. Both are
// in the video; this one is rounder, so the two panes read as the same circle
// at two resolutions rather than as two different shapes, and it is the segment
// about enlarging, which is what the Before caption describes. If the video is
// re-cut, re-read the formula from that segment's inline script.
//
// Kept in SVG rather than an image because a screenshot of a pixelated circle
// gets resampled by the browser at whatever width the pane happens to be, which
// softens the very blocks that are the point.
const PIXEL_CELL = 48;
const PIXEL_SPAN = 7;
const PIXEL_MID = (PIXEL_SPAN - 1) / 2;
const PIXEL_RADIUS = 3.3;

const PIXELS = Array.from({ length: PIXEL_SPAN }, (_, row) =>
  Array.from({ length: PIXEL_SPAN }, (_, col) => ({ row, col }))
)
  .flat()
  .filter(({ row, col }) => Math.hypot(col - PIXEL_MID, row - PIXEL_MID) <= PIXEL_RADIUS);

const SMOOTH_CIRCLE =
  'M170 40 C245 40 300 95 300 170 C300 245 245 300 170 300 C95 300 40 245 40 170 C40 95 95 40 170 40 Z';

// Same chrome as Pane -- accent chip, labelled kind, bordered 4:3 stage,
// caption underneath -- so this row lines up with the image-backed rows above
// it instead of looking like a different section.
const DrawnPane = ({ kind, accent, caption, label, surface = 'bg-white', children }) => (
  <figure className="m-0 flex flex-col gap-3">
    <figcaption className="flex items-center gap-2">
      <span className={`inline-block w-3 h-3 border-2 border-foreground ${accent}`} aria-hidden="true" />
      <span className="text-xs font-bold uppercase tracking-widest">{kind}</span>
    </figcaption>
    <div
      className={`w-full aspect-[4/3] border-2 border-foreground ${surface} flex items-center justify-center p-6`}
      role="img"
      aria-label={label}
    >
      {children}
    </div>
    <p className="text-sm text-muted-foreground leading-snug">{caption}</p>
  </figure>
);

const Resolution = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    <DrawnPane
      kind="Before"
      accent="bg-ink-m"
      caption="72 dpi web logo enlarged to print size"
      label="A circle made of large visible square pixels, with stepped edges"
    >
      <svg
        viewBox="0 0 340 340"
        shapeRendering="crispEdges"
        className="h-full w-auto max-w-full text-ink-m"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="currentColor" transform="translate(2 2)">
          {PIXELS.map(({ row, col }) => (
            <rect
              key={`${row}-${col}`}
              x={col * PIXEL_CELL}
              y={row * PIXEL_CELL}
              width={PIXEL_CELL}
              height={PIXEL_CELL}
            />
          ))}
        </g>
      </svg>
    </DrawnPane>
    <DrawnPane
      kind="After"
      accent="bg-ink-c"
      caption="Redrawn as clean vector, sharp at any size"
      label="The same circle with a smooth continuous edge"
    >
      <svg
        viewBox="0 0 340 340"
        className="h-full w-auto max-w-full text-ink-m"
        aria-hidden="true"
        focusable="false"
      >
        <path d={SMOOTH_CIRCLE} fill="currentColor" />
      </svg>
    </DrawnPane>
  </div>
);

// Mirrors the "Why 'just to the edge' fails" segment of tutorial video 03:
// the same pair of strips, the same dashed trim line, the same drifting blade
// in the same place on both sides, so the only difference between the panes is
// how far the artwork runs. The before/after inks happen to match the chips the
// section already uses -- magenta for before, cyan for after.
//
// The blade red is content colour, not a brand token: it marks the cut that went
// wrong, and brand/BRAND.md in the tutorials repo explains why teaching colours
// are not synced to the palette. Re-read the geometry from that segment if the
// video is re-cut.
const BLADE = '#D43A2F';

const BleedStrip = ({ artWidth, artFill, label, labelX, labelFill, driftLabel, cropMarks }) => (
  <svg viewBox="0 0 620 250" className="h-full w-full" aria-hidden="true" focusable="false">
    <rect x="40" y="55" width={artWidth} height="140" fill={artFill} />
    {artWidth < 400 && (
      <rect x="370" y="55" width="70" height="140" fill="#fff" stroke="#E0E0DB" strokeWidth="1" />
    )}
    <line x1="370" y1="40" x2="370" y2="210" stroke="currentColor" strokeWidth="3" strokeDasharray="10 7" />
    {cropMarks && (
      <g stroke="currentColor" strokeWidth="3">
        <line x1="370" y1="12" x2="370" y2="42" />
        <line x1="370" y1="208" x2="370" y2="238" />
      </g>
    )}
    <line x1="440" y1="30" x2="440" y2="220" stroke={BLADE} strokeWidth="4" />
    {/* with crop marks drawn at the trim, the label moves aside so the tick
        does not run through it */}
    <text
      x={cropMarks ? 358 : 370}
      y="30"
      textAnchor={cropMarks ? 'end' : 'middle'}
      fontWeight="700"
      fontSize="19"
      fill="currentColor"
    >
      trim
    </text>
    <text x="455" y="30" fontWeight="800" fontSize="19" fill={BLADE}>{driftLabel}</text>
    <text x={labelX} y={artWidth < 400 ? 235 : 128} textAnchor="middle" fontWeight="800" fontSize="20" fill={labelFill}>
      {label}
    </text>
  </svg>
);

const Bleed = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    <DrawnPane
      kind="Before"
      accent="bg-ink-m"
      surface="bg-muted"
      caption="Art stops at the trim line"
      label="Artwork ending at the trim line, with the blade landing outside it and leaving bare paper"
    >
      <BleedStrip
        artWidth={330}
        artFill="#EC008C"
        label="white sliver"
        labelX={405}
        labelFill="#B9791C"
        driftLabel="cut drifts out"
      />
    </DrawnPane>
    <DrawnPane
      kind="After"
      accent="bg-ink-c"
      surface="bg-muted"
      caption="Art extended 1/8 in past trim, crop marks added"
      label="The same artwork running past the trim line, so the same drifting blade still cuts through ink"
    >
      <BleedStrip
        artWidth={490}
        artFill="#00AEEF"
        label="bleed"
        labelX={500}
        labelFill="#fff"
        driftLabel="same drift"
        cropMarks
      />
    </DrawnPane>
  </div>
);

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

            {example.render === 'colorShift' ? (
              <ColorShift />
            ) : example.render === 'resolution' ? (
              <Resolution />
            ) : example.render === 'bleed' ? (
              <Bleed />
            ) : (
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
            )}
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default FixExamples;
