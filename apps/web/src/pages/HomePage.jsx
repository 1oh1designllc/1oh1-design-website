import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowRight, User, Printer, MessageSquare } from 'lucide-react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import ImageOptimizer from '../components/ImageOptimizer.jsx';
import Logo from '../components/Logo.jsx';
import FixExamples from '../components/FixExamples.jsx';

const HomePage = () => {
  const principles = [
    {
      icon: User,
      title: 'You deal with me',
      description: 'No account manager and no handoff. The person who looks at your file is the person who fixes it.'
    },
    {
      icon: Printer,
      title: 'Built for the press',
      description: 'Bleed, trim, crop marks, CMYK, imposition. The production details that decide whether a job comes back right.'
    },
    {
      icon: MessageSquare,
      title: 'Explained in plain English',
      description: 'Every fix comes back with a short note on what was wrong, so the same problem does not follow you to the next job.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>1OH1 Design LLC - Print-Ready Graphic Design</title>
        <meta
          name="description"
          content="Print and graphic design by Jude at 1OH1 Design LLC. A free browser-based print check, a flat $49 file fix, and custom design work."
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
              <Logo className="h-20 md:h-28 lg:h-36 w-auto mx-auto mb-10 text-white" />
              <h1 className="text-white mb-6">
                Files that print right the first time
              </h1>
              <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-3xl mx-auto leading-relaxed">
                I&apos;m Jude, a print and graphic designer in Connecticut. Send me artwork that didn&apos;t pass, or a project from scratch. Either way it comes back press-ready.
              </p>
              <a
                href="https://willitprint.io"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-200 active:scale-95 transition-all duration-200"
              >
                Check your file free
                <ArrowRight className="w-5 h-5" />
              </a>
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
              <h2 className="mb-4">How I work</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                One designer, twenty years of print production, and no mystery about what you are getting back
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
              <p className="text-sm text-background/60 mt-6">Need it fixed? A flat $49 and I&apos;ll make it press-ready.</p>
            </motion.div>
          </div>
        </section>

        <FixExamples />

        <section className="py-24 bg-muted">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6">Need a file fixed?</h2>
              <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
                A flat $49: bleed, crop marks, RGB to CMYK, resizing, and a press-ready PDF back with a short note on what was wrong. If I cannot make your file print-ready for the size and printer specs you gave me, you don&apos;t pay. Need the design work too? Basic design starts at $75, custom projects at $200, and logo work at $450.
              </p>
              <a
                href="mailto:info@1oh1designllc.com?subject=File%20fix"
                className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 rounded-lg font-bold text-lg hover:bg-foreground/80 active:scale-95 transition-all duration-200"
              >
                Send my file
                <ArrowRight className="w-5 h-5" />
              </a>
              <p className="text-sm text-muted-foreground mt-6">
                Or email <span className="font-semibold">info@1oh1designllc.com</span> directly.
              </p>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;