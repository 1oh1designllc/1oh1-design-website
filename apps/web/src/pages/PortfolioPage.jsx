import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import PortfolioCard from '../components/PortfolioCard.jsx';

const PortfolioPage = () => {
  const projects = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1495224814653-94f36c0a31ea',
      title: 'Meridian Coffee Roasters',
      description: 'Complete brand identity and packaging design for artisan coffee company featuring minimalist typography and earth-tone palette',
      category: 'Branding',
      year: '2025'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1648464685112-80478b6311fc',
      title: 'Coastal Architecture Firm',
      description: 'Visual identity system for modern architecture studio emphasizing clean lines and sophisticated color treatment',
      category: 'Identity',
      year: '2024'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1572177812156-58036aae439c',
      title: 'Elm & Oak Furniture',
      description: 'Brand refresh and marketing collateral for sustainable furniture maker with focus on natural materials and craftsmanship',
      category: 'Branding',
      year: '2024'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1607004010229-6048c57c2ab1',
      title: 'Velocity Tech Conference',
      description: 'Event branding and promotional materials featuring bold geometric patterns and vibrant gradient treatments',
      category: 'Event Design',
      year: '2025'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1690721694936-fd4b6f249126',
      title: 'Aura Wellness Studio',
      description: 'Holistic brand identity for boutique wellness center with calming color palette and organic design elements',
      category: 'Branding',
      year: '2024'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1695634365024-b7513447e4f0',
      title: 'Urban Harvest Market',
      description: 'Visual identity and signage system for local farmers market celebrating community and fresh produce',
      category: 'Identity',
      year: '2025'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Portfolio - 1OH1 Design LLC</title>
        <meta
          name="description"
          content="Explore our portfolio of graphic design projects including brand identities, packaging design, and visual communications."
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
              <h1 className="mb-4 text-foreground">Selected work</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A curated collection of brand identities, visual systems, and design solutions crafted for forward-thinking clients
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