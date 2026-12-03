# Before/after artwork for the file-fix section

(Moved out of apps/web/public/ so it is not published: anything under public/
is served at the live domain, and these are internal notes.)

Drop the real exports here, then set `before` and `after` in
src/components/FixExamples.jsx to "/work/<filename>".

Expected, one pair per example:
- bleed-before.png      / bleed-after.png
- lowres-before.png     / lowres-after.png
- cmyk-before.png       / cmyk-after.png

Notes
- PNG or JPG, roughly 1600px on the long edge, rendered at the same crop and
  scale for both halves of a pair so the only visible difference is the fix.
- Nothing identifying a client unless written permission is on file.
- The RGB/CMYK pair is a simulation and is labelled as one on the page. Keep it
  that way: a browser cannot show a true CMYK result.
