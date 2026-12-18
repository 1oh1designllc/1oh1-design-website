import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, User, Printer, MessageSquare, Check } from 'lucide-react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Logo from '../components/Logo.jsx';
import FixExamples from '../components/FixExamples.jsx';
import TutorialVideos from '../components/TutorialVideos.jsx';

const HomePage = () => {
  const principles = [
    {
      icon: User,
      tone: 'bg-ink-c',
      title: 'You deal with me',
      description: 'No account manager and no handoff. The person who looks at your file is the person who fixes it.'
    },
    {
      icon: Printer,
      tone: 'bg-ink-m',
      title: 'Built for the press',
      description: 'Bleed, trim, crop marks, CMYK, imposition. The production details that decide whether a job comes back right.'
    },
    {
      icon: MessageSquare,
      tone: 'bg-ink-y',
      title: 'Explained in plain English',
      description: 'Every fix comes back with a short note on what was wrong, so the same problem does not follow you to the next job.'
    }
  ];

  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://1oh1designllc.com/" />
        <title>1OH1 Design LLC - Print-Ready Graphic Design</title>
        <meta
          name="description"
          content="Print and graphic design by Jude at 1OH1 Design LLC. A free browser-based print check, a flat $49 file fix, and custom design work."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <section className="relative overflow-hidden py-28 md:py-36">
          <div className="absolute inset-0 bg-black" />

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-12 md:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-start gap-8 max-w-3xl"
            >
              <Logo className="h-24 md:h-32 w-auto text-white" />
              <h1 className="text-white">
                Files that print right the first time
              </h1>
              <div className="text-xl md:text-2xl text-white/80 leading-relaxed">
                <p>Send me artwork that didn&apos;t pass, or a project from scratch.</p>
                <p>Either way it comes back press-ready.</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://willitprint.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 font-bold text-lg hover:bg-white/85 active:scale-95 transition-all duration-200"
                >
                  Check your file free
                  <ArrowRight className="w-5 h-5" />
                </a>
                <Link
                  to="/fix-my-file"
                  className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 font-bold text-lg hover:bg-white hover:text-black active:scale-95 transition-all duration-200"
                >
                  Send my file
                </Link>
              </div>
            </motion.div>

            {/* Black and white with a cyan sky, per 1oh1-brand/brand-kit/PHOTOGRAPHY.md
                (source: 1oh1-brand/photos/jude-hero-wall.jpg). The brand's 2px
                black border is drawn in white here because the hero is black. */}
            <motion.figure
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="m-0 w-full max-w-sm md:max-w-none justify-self-start md:justify-self-end"
            >
              <img
                src="/work/jude-hero.jpg"
                alt="Jude, founder of 1OH1 Design LLC, leaning on a stone wall"
                width={900}
                height={1350}
                fetchPriority="high"
                className="w-full aspect-[4/5] md:aspect-[2/3] object-cover object-[50%_70%] md:object-center border-2 border-white"
              />
            </motion.figure>
          </div>
        </section>

        <section className="py-24 bg-background">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mb-16"
            >
              <h2 className="mb-4">How I work</h2>
              <p className="text-lg text-muted-foreground">
                One designer, twenty years of print production, and no mystery about what you are getting back
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {principles.map((principle, index) => {
                const Icon = principle.icon;
                return (
                  <motion.div
                    key={principle.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-card p-8 border-2 border-foreground"
                  >
                    {/* Ink fill with a black icon: 8.3:1, 4.95:1 and 17.95:1.
                        The heading below carries the meaning, so the colour is
                        decoration, not a signal. */}
                    <div className={`inline-flex items-center justify-center w-12 h-12 border-2 border-foreground mb-4 ${principle.tone}`}>
                      <Icon className="w-6 h-6 text-black" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{principle.title}</h3>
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
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-2xl mx-auto"
            >
              <p className="text-sm font-bold uppercase tracking-widest text-background/60 mb-4">
                A 1OH1 Design product
              </p>
              <h2 className="text-background mb-6">Will It Print?</h2>
              <p className="text-lg text-background/80 mb-12 leading-relaxed">
                I built a tool that checks your file in 10 seconds — bleed, resolution, color, and fonts — right in your browser. Nothing uploads, nothing to install.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto"
            >
              {[
                {
                  name: 'Free',
                  price: '$0',
                  cadence: 'to start',
                  points: ['About 3 checks a month', 'Every check the tool runs', 'No account juggling'],
                  cta: 'Check your file free',
                  highlight: false
                },
                {
                  name: 'Pro',
                  price: '$9',
                  cadence: 'per month',
                  points: ['Unlimited checks', 'Everything in Free', 'For anyone sending files weekly'],
                  cta: 'Get Pro',
                  highlight: true
                }
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={`flex flex-col gap-5 p-8 border-2 ${plan.highlight
                      ? 'border-background bg-background text-foreground'
                      : 'border-background/40'
                    }`}
                >
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest mb-3">{plan.name}</p>
                    <p className="flex items-baseline gap-2">
                      <span className="text-5xl font-black tabular-nums">{plan.price}</span>
                      <span className={plan.highlight ? 'text-muted-foreground' : 'text-background/60'}>
                        {plan.cadence}
                      </span>
                    </p>
                  </div>
                  <ul className="flex flex-col gap-3 flex-1 m-0 p-0 list-none">
                    {plan.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-left">
                        <Check className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://willitprint.io"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-6 py-4 font-bold border-2 transition-all duration-200 active:scale-95 ${plan.highlight
                        ? 'bg-foreground text-background border-foreground hover:bg-foreground/85'
                        : 'bg-background text-foreground border-background hover:bg-background/85'
                      }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              ))}
            </motion.div>

            <p className="text-sm text-background/60 mt-10 text-center">
              Rather hand it over? A flat $49 and I&apos;ll make it press-ready for you.
            </p>
          </div>
        </section>

        <FixExamples />

        {/* Renders nothing until a video is published — see src/data/videos.js */}
        <TutorialVideos />

        <section className="py-24 bg-muted">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h2 className="mb-6">Need a file fixed?</h2>
              <p className="text-lg text-muted-foreground mb-10">
                A flat $49: bleed, crop marks, RGB to CMYK, resizing, and a press-ready PDF back, usually within 48 hours, with a short note on what was wrong. If I cannot make your file print-ready for the size and printer specs you gave me, you don&apos;t pay. Need the design work too? Basic design starts at $75, custom projects at $200, and logo work at $450.
              </p>
              <Link
                to="/fix-my-file"
                className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 font-bold text-lg hover:bg-foreground/85 active:scale-95 transition-all duration-200"
              >
                Send my file
                <ArrowRight className="w-5 h-5" />
              </Link>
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