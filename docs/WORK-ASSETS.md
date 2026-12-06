# Before/after artwork for the file-fix section

(Moved out of apps/web/public/ so it is not published: anything under public/
is served at the live domain, and these are internal notes.)

Drop the real exports here, then set `before` and `after` in
src/components/FixExamples.jsx to "/work/<filename>".

Expected, one pair per example:
- bleed-before.png      / bleed-after.png
- lowres-before.png     / lowres-after.png

The RGB/CMYK example needs no artwork. It is drawn in CSS by the ColorShift
component, mirroring the "Why the colors shift" segment of tutorial video 01 --
same swatch values, row labels and arrows. Flat colour is better served by the
colour itself than by a JPEG of it.

Notes
- PNG or JPG, roughly 1600px on the long edge, rendered at the same crop and
  scale for both halves of a pair so the only visible difference is the fix.
- Nothing identifying a client unless written permission is on file.
- Match the treatment used in the tutorial videos, so someone arriving from one
  recognises the same picture. The video source is in the will-it-print-tutorials
  repo; brand/BRAND.md holds the colour and type tokens.
