/**
 * "Print Terms Designers Don't Learn" — the tutorial series.
 *
 * The roster below is the full eight, written in the tutorials repo
 * (1oh1designllc/will-it-print-tutorials, one folder per video). They appear on
 * the site one at a time, as they go up on YouTube.
 *
 * TO PUBLISH ONE: fill in its `youtubeId` and set `published: true`. Nothing
 * else. An entry with no id never renders, so a half-finished edit cannot put a
 * dead embed on a live page, and the section hides itself entirely while the
 * published list is empty.
 *
 * Keep `number` and `title` matching the video's own title card, so someone
 * arriving from YouTube recognises where they landed.
 */
export const CHANNEL_URL = 'https://www.youtube.com/@1OH1Design';

export const SERIES_TITLE = "Print Terms Designers Don't Learn";

export const videos = [
  {
    number: '01',
    title: 'RGB vs CMYK',
    blurb: 'Why the colors on your screen are not the colors that come off the press, and what to do about it.',
    youtubeId: null,
    published: false
  },
  {
    number: '02',
    title: '300 DPI',
    blurb: 'What resolution actually measures, why 72 is fine on a monitor and not on paper, and why enlarging never helps.',
    youtubeId: null,
    published: false
  },
  {
    number: '03',
    title: 'Bleed',
    blurb: 'Trim, bleed and safe zone in one picture, and why art that stops at the cut line is a gamble.',
    youtubeId: null,
    published: false
  },
  {
    number: '04',
    title: 'Raster vs vector',
    blurb: 'Which one you have, how to tell at a glance, and the gotcha that catches people out.',
    youtubeId: null,
    published: false
  },
  {
    number: '05',
    title: 'Embedding fonts',
    blurb: 'Embed or outline, what each one costs you, and which to send.',
    youtubeId: null,
    published: false
  },
  {
    number: '06',
    title: 'Rich black',
    blurb: 'Plain black against rich black, the recipe, ink limits, and why text is the exception.',
    youtubeId: null,
    published: false
  },
  {
    number: '07',
    title: 'Crop marks and safe zone',
    blurb: 'The three lines on every print file, what each one is for, and how to set them up.',
    youtubeId: null,
    published: false
  },
  {
    number: '08',
    title: 'The print-ready PDF',
    blurb: 'The whole checklist in one export, from Adobe and from Canva or Word.',
    youtubeId: null,
    published: false
  }
];

export const publishedVideos = () => videos.filter((v) => v.published && v.youtubeId);
