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
    }
  ];

  return (
    <>
      <Helmet>
        <title>Work - 1OH1 Design LLC</title>
        <meta
          name="description"
          content="Design and print work from 1OH1 Design LLC, including the ONE ZERO ONE merch label and the Will It Print? file checker."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="mb-4 text-foreground">Work</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Projects I built and shipped myself. For what a file fix looks like, the before and after examples are on the <Link to="/" className="underline decoration-2 underline-offset-4">home page</Link>.
              </p>
            </motion.div>

            <div className="flex flex-col gap-20">
              {projects.map((project) => (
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