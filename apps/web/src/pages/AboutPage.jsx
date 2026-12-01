import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Lightbulb, Users, Award, Compass } from 'lucide-react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

const AboutPage = () => {
  const values = [
    {
      icon: Lightbulb,
      title: 'Creative excellence',
      description: 'We push boundaries while maintaining clarity and purpose in every design decision'
    },
    {
      icon: Users,
      title: 'Collaborative spirit',
      description: 'Your vision combined with our expertise creates solutions that truly resonate'
    },
    {
      icon: Award,
      title: 'Quality obsession',
      description: 'Every pixel, every color, every detail receives meticulous attention and care'
    },
    {
      icon: Compass,
      title: 'Strategic thinking',
      description: 'Design that looks beautiful and drives measurable business results'
    }
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Discovery',
      description: 'We dive deep into your brand, audience, and goals to understand what makes you unique'
    },
    {
      number: '02',
      title: 'Strategy',
      description: 'Develop a clear creative direction aligned with your business objectives'
    },
    {
      number: '03',
      title: 'Design',
      description: 'Craft visual solutions that are both beautiful and functionally effective'
    },
    {
      number: '04',
      title: 'Refinement',
      description: 'Iterate and polish until every element achieves perfection'
    }
  ];

  return (
    <>
      <Helmet>
        <title>About - 1OH1 Design LLC</title>
        <meta
          name="description"
          content="Learn about 1OH1 Design LLC, our design philosophy, team, and approach to creating minimalist, bold, and timeless graphic design."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <section className="py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="mb-6 text-foreground">About 1OH1 Design</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                We are a boutique graphic design studio dedicated to creating visual identities that stand out in a crowded marketplace. Founded on the belief that great design should be minimalist, bold, and timeless, we partner with brands that value quality and authenticity.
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
              className="text-center mb-16"
            >
              <h2 className="mb-4 text-foreground">Our philosophy</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Design is more than aesthetics. It's a strategic tool that communicates values, builds trust, and creates lasting impressions. We believe in stripping away the unnecessary to reveal what truly matters.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-card p-8 rounded-2xl border border-border shadow-sm"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-muted rounded-xl mb-4">
                      <Icon className="w-6 h-6 text-foreground" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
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
              className="text-center mb-16"
            >
              <h2 className="mb-4 text-foreground">Our process</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A proven approach that transforms ideas into impactful visual solutions
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group p-6 rounded-2xl hover:bg-muted transition-colors duration-300"
                >
                  <div className="text-6xl font-black text-muted-foreground/30 mb-4 transition-colors duration-300 group-hover:text-foreground">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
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
              <h2 className="mb-6 text-foreground">Let's create something remarkable</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Whether you're launching a new brand or refreshing an existing one, we're here to help you make a lasting impression.
              </p>
              <a
                href="mailto:hello@1oh1design.com"
                className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 rounded-lg font-bold text-lg hover:bg-foreground/80 active:scale-95 transition-all duration-200"
              >
                Get in touch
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