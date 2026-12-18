import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Scissors, Palette, Image, Type } from 'lucide-react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

// Confirmed by Jude: 20+ years in printing and copy, starting at FedEx Kinko's.
const YEARS_IN_PRINT = 20;

// Portrait of Jude. Null renders a placeholder slot. Black and white with one
// yellow accent, per 1oh1-brand/brand-kit/PHOTOGRAPHY.md (source file in
// 1oh1-brand/photos/jude-about-coffee.jpg).
const PORTRAIT = '/work/jude-about.jpg';

const AboutPage = () => {
  // What actually sinks a print job. Jude's stated expertise is print
  // production and finishing, so these are the real checks rather than the
  // "creative excellence / collaborative spirit" cards Horizons generated.
  const checks = [
    {
      icon: Scissors,
      tone: 'bg-ink-c',
      title: 'Bleed and trim',
      description:
        'Art has to run past the cut line, and the cut has to land where the printer expects. Get it wrong and every piece in the run carries a white sliver down one edge.'
    },
    {
      icon: Palette,
      tone: 'bg-ink-m',
      title: 'Color',
      description:
        'Screens emit light, ink sits on paper. RGB files come back duller than they looked, and heavy blacks need the right build or they go muddy and slow to dry.'
    },
    {
      icon: Image,
      tone: 'bg-ink-y',
      title: 'Resolution',
      description:
        'A logo pulled off a website has no detail to enlarge. Scaling it up cannot invent edges, so it gets redrawn rather than stretched.'
    },
    {
      icon: Type,
      tone: 'bg-ink-k',
      title: 'Fonts and transparency',
      description:
        'Unembedded fonts get substituted somewhere between your machine and the press. Live transparency and effects can flatten in ways nobody intended.'
    }
  ];

  // Jude's real sequence, matching docs/PRICING.md. The old Discovery /
  // Strategy / Design / Refinement steps described an agency that does not
  // exist here.
  // Decorative rule above each step, cycling the four plates. Conveys nothing
  // on its own, so no contrast threshold applies.
  const stepRules = ['border-ink-c', 'border-ink-m', 'border-ink-y', 'border-ink-k'];

  const steps = [
    { number: '01', title: 'You send the file', description: 'Through the form, with the size, quantity and printer specs if you have them.' },
    { number: '02', title: 'I look and quote', description: 'I open it, find what is wrong, and email you back what it is and what it costs.' },
    { number: '03', title: 'You approve', description: 'Reply yes and I send a Stripe link. Nothing starts before you have seen the price.' },
    { number: '04', title: 'You get it back', description: 'A press-ready PDF, plus a short note in plain English on what was wrong, so it does not happen again.' }
  ];

  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://1oh1designllc.com/about" />
        <title>About - 1OH1 Design LLC</title>
        <meta
          name="description"
          content="Jude runs 1OH1 Design LLC, a one-person print and graphic design studio, and built the Will It Print? file checker."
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
              className="grid grid-cols-1 lg:grid-cols-[1.8fr_1fr] gap-10 lg:gap-14 items-start"
            >
              <div className="flex flex-col gap-6">
                <h1 className="text-foreground">Hi, I&apos;m Jude</h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  I run 1OH1 Design LLC, a one-person print and graphic design studio. No team, no account managers. If you send a file, I am the one who opens it.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I started in print behind the counter at FedEx Kinko&apos;s, and I have spent more than {YEARS_IN_PRINT} years in printing and copy since: walk-up jobs, rush orders, and whatever a customer happened to walk in with. You stop counting the files after a while. You also start spotting the ones that are going to be trouble before you open them.
                </p>
              </div>

              <figure className="m-0">
                {PORTRAIT ? (
                  <img
                    src={PORTRAIT}
                    alt="Jude, founder of 1OH1 Design LLC, having coffee at a cafe"
                    width={900}
                    height={1125}
                    className="w-full aspect-[4/5] object-cover border-2 border-foreground"
                  />
                ) : (
                  <div className="w-full aspect-[4/5] border-2 border-dashed border-muted-foreground/40 bg-muted flex flex-col items-center justify-center gap-2 text-center px-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                      Portrait
                    </span>
                    <span className="text-xs text-muted-foreground/70">Placeholder</span>
                  </div>
                )}
              </figure>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-foreground text-background">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6 max-w-3xl"
            >
              <p className="text-sm font-bold uppercase tracking-widest text-background/60">
                The job that stuck with me
              </p>
              <p className="text-2xl md:text-3xl font-bold leading-snug text-background">
                A customer brought in a flyer they had built in Word.
              </p>
              <p className="text-lg text-background/80 leading-relaxed">
                Word is made for text and reports, not artwork, but people use what they have and the design was fine. Four thousand copies, running on our four-color press.
              </p>
              <p className="text-lg text-background/80 leading-relaxed">
                The file was RGB. Commercial presses print CMYK, and the two do not match: colors that glow on a screen come out flatter on paper. I knew that. I did not say anything.
              </p>
              <p className="text-lg text-background/80 leading-relaxed">
                They found out at the counter, looking at four thousand flyers whose colors were not the colors they had approved. I got lucky. The design still worked, and we made it right. But I watched someone&apos;s face drop over something one sentence from me would have prevented.
              </p>
              <p className="text-lg text-background/80 leading-relaxed">
                That is the whole reason <a href="https://willitprint.io" target="_blank" rel="noopener noreferrer" className="font-semibold text-background underline decoration-2 underline-offset-4 hover:opacity-70 transition-opacity duration-200">Will It Print?</a> exists. It asks the question I should have asked, before the press does. These days I am putting that knowledge into tools for the people who need it most: designers starting out, print shops, and anyone sending artwork to a press for the first time. I also design and run <Link to="/portfolio" className="font-semibold text-background underline decoration-2 underline-offset-4 hover:opacity-70 transition-opacity duration-200">ONE ZERO ONE</Link>, my own clothing label, which keeps me honest. I am sending my own files to production every month.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-muted">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
                    <div className={`inline-flex items-center justify-center w-12 h-12 border-2 border-foreground mb-4 ${check.tone}`}>
                      <Icon className={`w-6 h-6 ${check.tone === 'bg-ink-k' ? 'text-white' : 'text-black'}`} aria-hidden="true" />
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
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
                  className={`flex flex-col gap-3 border-t-4 pt-5 ${stepRules[index % stepRules.length]}`}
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
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h2 className="mb-6 text-foreground">Send me a file</h2>
              <p className="text-lg text-muted-foreground mb-8">
                A flat $49 and I&apos;ll make it press-ready. Starting something bigger? Tell me what you are printing and I&apos;ll quote it.
              </p>
              <Link
                to="/fix-my-file"
                className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 font-bold text-lg hover:bg-foreground/80 active:scale-95 transition-all duration-200"
              >
                Send my file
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

export default AboutPage;
