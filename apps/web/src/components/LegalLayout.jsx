import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import InkRule from './InkRule.jsx';

/**
 * Shared shell for the Privacy Policy and Terms of Use.
 *
 * The site has no typography plugin, so the prose helpers below carry the
 * styling. Keep both pages in plain English: it matches how Jude writes to
 * customers, and a policy nobody can read protects nobody.
 */
export const Section = ({ heading, children }) => (
  <section className="flex flex-col gap-3">
    <h2 className="text-xl md:text-2xl font-bold text-foreground">{heading}</h2>
    {children}
  </section>
);

export const P = ({ children }) => (
  <p className="text-muted-foreground leading-relaxed">{children}</p>
);

export const List = ({ children }) => (
  <ul className="flex flex-col gap-2 pl-5 list-disc marker:text-foreground text-muted-foreground leading-relaxed">
    {children}
  </ul>
);

const LegalLayout = ({ title, description, path, lastUpdated, children }) => (
  <>
    <Helmet>
      <title>{title} - 1OH1 Design LLC</title>
      <link rel="canonical" href={`https://1oh1designllc.com${path}`} />
      <meta name="description" content={description} />
    </Helmet>

    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-10 max-w-3xl"
          >
            <header className="flex flex-col gap-3">
              <h1 className="text-foreground">{title}</h1>
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                Last updated {lastUpdated}
              </p>
              {/* The only colour on a legal page. These are read end to end,
                  so anything louder would get in the way. */}
              <InkRule className="h-1 mt-3" />
            </header>

            {children}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  </>
);

export default LegalLayout;
