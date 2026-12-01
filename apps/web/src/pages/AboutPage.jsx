import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Scissors, Palette, Image, Type } from 'lucide-react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

// UNCONFIRMED: the homepage says twenty years, 10+ is on record elsewhere.
// Both places read from this, so settling it is a one-line change.
const YEARS_IN_PRINT = 20;

const AboutPage = () => {
  // What actually sinks a print job. Jude's stated expertise is print
  // production and finishing, so these are the real checks rather than the
  // "creative excellence / collaborative spirit" cards Horizons generated.
  const checks = [
    {
      icon: Scissors,
      title: 'Bleed and trim',
      description:
        'Art has to run past the cut line, and the cut has to land where the printer expects. Get it wrong and every piece in the run carries a white sliver down one edge.'
    },
    {
      icon: Palette,
      title: 'Color',
      description:
        'Screens emit light, ink sits on paper. RGB files come back duller than they looked, and heavy blacks need the right build or they go muddy and slow to dry.'
    },
    {
      icon: Image,
      title: 'Resolution',
      description:
        'A logo pulled off a website has no detail to enlarge. Scaling it up cannot invent edges, so it gets redrawn rather than stretched.'
    },
    {
      icon: Type,
      title: 'Fonts and transparency',
      description:
        'Unembedded fonts get substituted somewhere between your machine and the press. Live transparency and effects can flatten in ways nobody intended.'
    }
  ];

  // Jude's real sequence, matching docs/PRICING.md. The old Discovery /
  // Strategy / Design / Refinement steps described an agency that does not
  // exist here.
  const steps = [
    { number: '01', title: 'You send the file', description: 'Through the form, with the size, quantity and printer specs if you have them.' },
    { number: '02', title: 'I look and quote', description: 'I open it, find what is wrong, and email you back what it is and what it costs.' },
    { number: '03', title: 'You approve', description: 'Reply yes and I send a Stripe link. Nothing starts before you have seen the price.' },
    { number: '04', title: 'You get it back', description: 'A press-ready PDF, plus a short note in plain English on what was wrong, so it does not happen again.' }
  ];

  return (
    <>
      <Helmet>
        <title>About - 1OH1 Design LLC</title>
        <meta
          name="description"
          content="Jude runs 1OH1 Design LLC, a one-person print and graphic design studio in Connecticut, and built the Will It Print? file checker."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <section className="py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6"
            >
              <h1 className="text-foreground">Hi, I&apos;m Jude</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                I run 1OH1 Design LLC, a one-person print and graphic design studio in Connecticut. No team, no account managers. If you send a file, I am the one who opens it.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I have spent {YEARS_IN_PRINT} years around print production: bleeds, crop marks, imposition, and the thousand small decisions that sit between a design looking right on a screen and a job coming back right from a press. Most design work stops at the first of those. The second is where the money gets wasted.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                That is why I built <a href="https://willitprint.io" target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline decoration-2 underline-offset-4 hover:opacity-70 transition-opacity duration-200">Will It Print?</a> — a free checker that catches the common problems in your browser before a printer catches them on your invoice. I also design and run <Link to="/portfolio" className="font-semibold text-foreground underline decoration-2 underline-offset-4 hover:opacity-70 transition-opacity duration-200">ONE ZERO ONE</Link>, my own clothing label, which keeps me honest: I am sending my own files to production every month.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mb-16"
            >
              <h2 className="mb-4 text-foreground">Where jobs go wrong</h2>
              <p className="text-lg text-muted-foreground">
                Four things account for most of the files that come back from a printer looking nothing like the proof.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {checks.map((check, index) => {
                const Icon = check.icon;
                return (
                  <motion.div
                    key={check.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-card p-8 border-2 border-foreground"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-muted mb-4">
                      <Icon className="w-6 h-6 text-foreground" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{check.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{check.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mb-16"
            >
              <h2 className="mb-4 text-foreground">How a job runs</h2>
              <p className="text-lg text-muted-foreground">
                Four steps, no surprises, and you see the price before anything starts.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col gap-3 border-t-2 border-foreground pt-5"
                >
                  <div className="text-5xl font-black tabular-nums">{step.number}</div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-muted-foreground mt-12 max-w-2xl"
            >
              Your files are deleted 30 days after the job is finished. If I cannot make a file print-ready for the size and printer specs you gave me, you don&apos;t pay.
            </motion.p>
          </div>
        </section>

        <section className="py-24 bg-muted">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6 text-foreground">Send me a file</h2>
              <p className="text-lg text-muted-foreground mb-8">
                A flat $49 and I&apos;ll make it press-ready. Starting something bigger? Tell me what you are printing and I&apos;ll quote it.
              </p>
              <a
                href="mailto:info@1oh1designllc.com"
                className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 font-bold text-lg hover:bg-foreground/80 active:scale-95 transition-all duration-200"
              >
                info@1oh1designllc.com
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default AboutPage;
