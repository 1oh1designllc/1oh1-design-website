import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import PortfolioCard from '../components/PortfolioCard.jsx';

const PortfolioPage = () => {
  // Real work only. The six entries that were here (Meridian Coffee Roasters,
  // Coastal Architecture Firm, Elm & Oak Furniture, Velocity Tech Conference,
  // Aura Wellness Studio, Urban Harvest Market) were invented by the Horizons
  // builder, stock photos and all, and have been removed.
  //
  // `image: null` renders a placeholder. Put artwork in public/work/ and set
  // the path here. Draft copy below — Jude to confirm wording and year.
  const projects = [
    {
      id: 'one-zero-one',
      image: null,
      title: 'ONE ZERO ONE',
      description: 'A boxing-inspired merch label built end to end: the wordmark, the garment graphics, and the storefront it sells from.',
      category: 'Brand and merch',
      year: null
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

            <div className="portfolio-grid">
              {projects.map((project, index) => (
                <PortfolioCard key={project.id} project={project} index={index} />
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