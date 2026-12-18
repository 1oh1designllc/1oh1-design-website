import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import CaseStudy from '../components/CaseStudy.jsx';
import { asset } from '../lib/asset.js';

const PortfolioPage = () => {
  // Real work only. The six entries that were here (Meridian Coffee Roasters,
  // Coastal Architecture Firm, Elm & Oak Furniture, Velocity Tech Conference,
  // Aura Wellness Studio, Urban Harvest Market) were invented by the Horizons
  // builder, stock photos and all, and have been removed.
  //
  // Copy below is a draft for Jude to confirm. Artwork is in public/work/ozo/,
  // resized and converted to WebP from his source PNGs.
  const projects = [
    {
      // Client work. Project inMOTION agreed to its use in Jude's portfolio.
      // The website tile is the first mockup of the site refresh Jude is
      // designing for them; swap it for the finished home page when it ships.
      id: 'project-inmotion',
      title: 'PROJECT inMOTION',
      category: 'Brand identity · client',
      description:
        'A vector logo for Project inMOTION in New York City, delivered in full-color, one-color and stand-alone versions. I also designed a refresh of their website; the first mockup is shown here.',
      roles: ['Logo', 'Icon', 'Wordmark', 'Website refresh'],
      link: { href: 'https://projectinmotionnyc.com', label: 'projectinmotionnyc.com' },
      images: [
        {
          src: asset('/work/inmotion/logo-full.webp'),
          alt: 'Project inMOTION logo: a navy figure mid-stride inside a teal brushstroke ring, with the name set around it',
          caption: 'Full logo'
        },
        {
          src: asset('/work/inmotion/icon.webp'),
          alt: 'The navy figure inside the teal brushstroke ring, without the name',
          caption: 'Icon'
        },
        {
          src: asset('/work/inmotion/wordmark-stacked.webp'),
          alt: 'PROJECT IN MOTION stacked in navy capitals, with teal arrows on the letter I',
          caption: 'Stacked wordmark'
        },
        {
          src: asset('/work/inmotion/logo-one-color.webp'),
          alt: 'The full logo in black only',
          caption: 'One-color version'
        },
        {
          src: asset('/work/inmotion/palette.webp'),
          alt: 'Two brand colors: navy #1F2F63 and teal #35B89A',
          caption: 'Brand colors'
        },
        {
          src: asset('/work/inmotion/site-refresh-home.webp'),
          alt: 'Mockup of the refreshed Project inMOTION home page, with the headline Healing happens in motion over photos of the studio',
          caption: 'Website refresh, home page mockup'
        }
      ]
    },
    {
      id: 'one-zero-one',
      title: 'ONE ZERO ONE',
      category: 'Brand and merch',
      description:
        'A training-minded clothing label I run myself. I drew the wordmark and the monogram, designed the garment graphics, and set up the store they sell from.',
      roles: ['Wordmark', 'Monogram', 'Garment graphics', 'Storefront'],
      link: { href: 'https://onezeroone.store', label: 'onezeroone.store' },
      images: [
        {
          src: asset('/work/ozo/wordmark.webp'),
          alt: 'ONE ZERO ONE wordmark, three stacked lines in a squared sans',
          caption: 'Wordmark'
        },
        {
          src: asset('/work/ozo/monogram.webp'),
          alt: 'The 101 monogram drawn as four heavy vertical bars',
          caption: 'Monogram'
        },
        {
          src: asset('/work/ozo/tee-me-vs-me.webp'),
          alt: 'Black t-shirt printed with ME VS ME in white, split by red bars',
          caption: 'ME VS ME tee'
        },
        {
          src: asset('/work/ozo/sweatshirt-practice.webp'),
          alt: 'White heavyweight sweatshirt printed with PRACTICE repeated in red',
          caption: 'PRACTICE sweatshirt'
        },
        {
          src: asset('/work/ozo/hoodie-monogram.webp'),
          alt: 'Black hoodie with the 101 monogram printed large in white',
          caption: 'Monogram hoodie'
        },
        {
          src: asset('/work/ozo/hoodie-detail.webp'),
          alt: 'Close view of a black hoodie hood with the wordmark on the shoulder',
          caption: 'Shoulder detail'
        }
      ]
    },
    {
      // A self-directed concept piece, not delivered client work. The copy says
      // so plainly, in the first line of the description and in the category
      // label, because a portfolio that implies a client who has not signed off
      // is the one claim here that could actually cost Jude something.
      //
      // The two logo tiles are the founder's raster drafts, captioned as drafts.
      // They are the starting point the concept works from, not output. When a
      // vector rebuild exists, those tiles gain their "after" and the wording
      // about the rebuild can change.
      id: 'my-plantyhood',
      title: 'MY PLANTYHOOD',
      category: 'Brand identity · concept',
      description:
        'A self-directed concept for a New Jersey plant and botanical-art business. Starting from the founder’s own draft logos, I set the colors and type, and designed the print and social pieces a small plant business actually hands out.',
      roles: ['Brand system', 'Print collateral', 'Brand kit', 'Concept work'],
      link: null,
      images: [
        {
          src: asset('/work/plantyhood/character-mark.webp'),
          alt: 'Character mark: the founder holding a smiling potted plant inside a green ring with the business name arched above',
          caption: 'Character mark — founder’s draft'
        },
        {
          src: asset('/work/plantyhood/product-mark.webp'),
          alt: 'Product mark: three smiling terracotta pots inside a green ring with the business name arched above',
          caption: 'Product mark — founder’s draft'
        },
        {
          src: asset('/work/plantyhood/palette.webp'),
          alt: 'Nine-swatch palette: creams, three greens, terracotta, mustard and two browns, each labelled with its hex value',
          caption: 'Palette'
        },
        {
          src: asset('/work/plantyhood/care-card.webp'),
          alt: 'Plant care card, 2 by 3.5 inches, front and back: plant name and logo on cream, care instructions on green',
          caption: 'Plant care card'
        },
        {
          src: asset('/work/plantyhood/business-card.webp'),
          alt: 'Business card on cream with the product mark, and three round sticker designs below it',
          caption: 'Business card and stickers'
        },
        {
          src: asset('/work/plantyhood/brand-kit.webp'),
          alt: 'Three pages from the brand kit: the cover, the type specimen and the color bar',
          caption: 'Brand identity kit'
        }
      ]
    },
    {
      // In development: Jude's boxing app for coaches (formerly OZO PADS), not
      // released yet. Tiles come from his PAD WRK logo files, his July welcome
      // screen and the Dec 17 brand kit. The colors and the session screen are
      // still proposals from that kit; swap them for final screens at launch,
      // then drop `status`/`note` and add the store link.
      id: 'pad-wrk',
      title: 'PAD WRK',
      category: 'App design · personal project',
      status: 'In development',
      description:
        "A boxing app I'm designing and building for the coach holding the pads. It calls combos, runs rounds and keeps time from one screen, with a fighter roster and session plans. It isn't out yet; shown here are the brand kit, the research behind it and where the screens are headed.",
      roles: ['App design', 'UI', 'Brand kit', 'Market research'],
      link: null,
      note: 'Not released yet',
      images: [
        {
          src: asset('/work/pad-wrk/wordmark.webp'),
          alt: 'PAD WRK wordmark, stacked in a squared sans',
          caption: 'Wordmark'
        },
        {
          src: asset('/work/pad-wrk/glove-icon.webp'),
          alt: 'Line-drawn boxing glove icon',
          caption: 'Glove icon'
        },
        {
          src: asset('/work/pad-wrk/welcome-screen.webp'),
          alt: "The app's welcome screen in the current build, listing combinations, hands-free sessions, fighter roster and session logs",
          caption: 'Welcome screen, current build'
        },
        {
          src: asset('/work/pad-wrk/session-screen-proposed.webp'),
          alt: 'Proposed live session screen with a large round timer and red combo chips',
          caption: 'Session screen, proposed'
        },
        {
          src: asset('/work/pad-wrk/colors-type.webp'),
          alt: 'Black, white and Corner Red #E10600 with a Barlow Condensed type sample',
          caption: 'Colors and type, proposed'
        },
        {
          src: asset('/work/pad-wrk/app-review.webp'),
          alt: 'Cover of the app review: built for the person holding the pads, 7 similar apps studied, 8 changes ranked',
          caption: 'App review and research'
        }
      ]
    },
    {
      // DRAFT — not on the live page until it has artwork. To finish it:
      // capture the six screens listed below from willitprint.io, save them to
      // public/work/will-it-print/ as WebP, fill `images`, and delete `draft`.
      //
      // Copy deliberately leads on the print judgement rather than the build.
      // A prospect does not care that it is a React app; they care that the
      // person who made it knew which checks to run.
      draft: true,
      id: 'will-it-print',
      title: 'WILL IT PRINT?',
      category: 'Product · free tool',
      description:
        'A free preflight checker I built and run at willitprint.io. It opens artwork in the browser, checks it against what a press actually needs — bleed, resolution, color mode, fonts, trim — and says in plain English what would go wrong and why. Nothing is uploaded; the file never leaves the machine it is checked on.',
      roles: ['Product design', 'Preflight logic', 'Plain-English reporting', 'Built and maintained'],
      link: { href: 'https://willitprint.io', label: 'willitprint.io' },
      images: [
        // Suggested six, in this order:
        //   1. the drop zone / empty state        — 'Start screen'
        //   2. a passing report                    — 'A file that will print'
        //   3. a failing report with the reasons   — 'A file that will not'
        //   4. one check explained in detail       — 'Why it failed'
        //   5. the size and printer spec picker    — 'Checking against real specs'
        //   6. the hand-off to Fix my file         — 'When it needs a person'
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://1oh1designllc.com/portfolio" />
        <title>Work - 1OH1 Design LLC</title>
        <meta
          name="description"
          content="Design and print work from 1OH1 Design LLC, including the Project inMOTION logo and site refresh, the ONE ZERO ONE merch label and the PAD WRK boxing app in development."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <section className="py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mb-16"
            >
              <h1 className="mb-4 text-foreground">Work</h1>
              <p className="text-lg text-muted-foreground">
                Projects I built and shipped myself, plus one I'm building now. For what a file fix looks like, the before and after examples are on the <Link to="/" className="underline decoration-2 underline-offset-4">home page</Link>.
              </p>
            </motion.div>

            {/* draft: true keeps an entry in the repo but off the live page.
                A project block with no artwork reads as unfinished, so the
                flag comes off in the same commit that adds its tiles. */}
            <div className="flex flex-col gap-20">
              {projects
                .filter((project) => !project.draft)
                .map((project) => (
                  <CaseStudy key={project.id} project={project} />
                ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default PortfolioPage;