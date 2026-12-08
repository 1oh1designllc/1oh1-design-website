# Before/after artwork for the file-fix section

(Moved out of apps/web/public/ so it is not published: anything under public/
is served at the live domain, and these are internal notes.)

Drop the real exports here, then set `before` and `after` in
src/components/FixExamples.jsx to "/work/<filename>".

No pairs are outstanding. All three examples are drawn in the page:

- RGB/CMYK, by the ColorShift component, mirroring the "Why the colors shift"
  segment of tutorial video 01 -- same swatch values, row labels and arrows.
  Flat colour is better served by the colour itself than by a JPEG of it.
- No bleed, by the Bleed component, reusing the strips from the "Why 'just to
  the edge' fails" segment of tutorial video 03.
- Low resolution, by the Resolution component, reusing the pixel grid of the
  "You can't enlarge your way out" segment of tutorial video 02. A screenshot of a pixelated circle
  gets resampled by the browser at whatever width the pane happens to be, which
  softens the very blocks that are the point.

To replace either with photographs instead, delete that example's `render` key
in FixExamples.jsx and drop <id>-before.png / <id>-after.png in here.

Notes
- PNG or JPG, roughly 1600px on the long edge, rendered at the same crop and
  scale for both halves of a pair so the only visible difference is the fix.
- Nothing identifying a client unless written permission is on file.
- Match the treatment used in the tutorial videos, so someone arriving from one
  recognises the same picture. The video source is in the will-it-print-tutorials
  repo; brand/BRAND.md holds the colour and type tokens.
