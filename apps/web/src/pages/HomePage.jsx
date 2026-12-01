import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Target, Zap } from 'lucide-react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import ImageOptimizer from '../components/ImageOptimizer.jsx';

const HomePage = () => {
  const principles = [
    {
      icon: Sparkles,
      title: 'Minimalist',
      description: 'Clean, purposeful design that eliminates the unnecessary and amplifies what matters'
    },
    {
      icon: Target,
      title: 'Bold',
      description: 'Confident visual statements that capture attention and communicate with clarity'
    },
    {
      icon: Zap,
      title: 'Timeless',
      description: 'Enduring design solutions that transcend trends and remain relevant for years'
    }
  ];

  return (
    <>
      <Helmet>
        <title>1OH1 Design LLC - Graphic Design Excellence</title>
        <meta
          name="description"
          content="Award-winning graphic design studio specializing in minimalist, bold, and timeless brand identities and visual communications."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <ImageOptimizer
              src="https://images.unsplash.com/photo-1672796026880-edc609812fd7"
              alt="Professional graphic design studio workspace"
              className="w-full h-full object-cover grayscale opacity-90"
            />
            <div className="absolute inset-0 bg-black" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="https://horizons-cdn.hostinger.com/b9b1140d-d373-4fed-a6f8-3fd0a1345a50/49ca39f292b0b84b34c209bdd7f3297d.png" 
                alt="1OH1 Design LLC Logo" 
                className="h-20 md:h-28 lg:h-36 w-auto mx-auto mb-10 object-contain brightness-0 invert"
              />
              <h1 className="text-white mb-6">
                Design that speaks volumes
              </h1>
              <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-3xl mx-auto leading-relaxed">
                We craft visual identities and graphic design solutions that are minimalist, bold, and built to last
              </p>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-200 active:scale-95 transition-all duration-200"
              >
                View Portfolio
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="mb-4">Our design philosophy</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Every project begins with a commitment to three core principles that guide our creative process
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {principles.map((principle, index) => {
                const Icon = principle.icon;
                return (
                  <motion.div
                    key={principle.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-2xl mb-6">
                      <Icon className="w-8 h-8 text-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{principle.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {principle.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-24 bg-foreground text-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm font-bold uppercase tracking-widest text-background/60 mb-4">Free tool</p>
              <h2 className="text-background mb-6">Not sure your file will print?</h2>
              <p className="text-lg text-background/80 mb-10 max-w-2xl mx-auto leading-relaxed">
                I built a free tool that checks it in 10 seconds — bleed, resolution, color, and fonts — right in your browser. Nothing uploads, nothing to install.
              </p>
              <a
                href="https://willitprint.io"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-background text-foreground px-8 py-4 rounded-lg font-bold text-lg hover:bg-background/90 active:scale-95 transition-all duration-200"
              >
                Check my file free
                <ArrowRight className="w-5 h-5" />
              </a>
              <p className="text-sm text-background/60 mt-6">Need it fixed? I'll make it press-ready for $49.</p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-muted">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6">Ready to elevate your brand?</h2>
              <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
                Let's collaborate to create design solutions that resonate with your audience and stand the test of time
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 rounded-lg font-bold text-lg hover:bg-foreground/80 active:scale-95 transition-all duration-200"
              >
                Learn More About Us
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;