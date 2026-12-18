import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ImageOptimizer from './ImageOptimizer.jsx';
import InkRule from './InkRule.jsx';

/**
 * One project, told with its artwork rather than a link out.
 *
 * Images are transparent WebP, so each sits on a light tile that keeps both
 * black and white garments readable. Source PNGs stay out of the repo; the
 * optimised set lives in public/work/<project>/.
 */
const CaseStudy = ({ project }) => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="flex flex-col gap-10"
  >
    {/* Ink rule instead of a plain divider. Deliberately the only colour on
        this page: the work itself carries colour, and chrome around it would
        compete with the garments. */}
    <InkRule className="h-1" />

    <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
      <header className="flex flex-col gap-4">
        {/* Only for work that is not out yet. Dashed so it reads as a state,
            not one of the role chips below it. */}
        {project.status && (
          <p className="self-start m-0 text-xs font-bold uppercase tracking-widest px-3 py-1.5 border-2 border-dashed border-foreground">
            {project.status}
          </p>
        )}
        <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
          {project.category}
        </p>
        <h2 className="text-3xl md:text-4xl font-black">{project.title}</h2>
        <p className="text-muted-foreground leading-relaxed">{project.description}</p>
        {project.roles && (
          <ul className="flex flex-wrap gap-2 m-0 p-0 list-none">
            {project.roles.map((role) => (
              <li
                key={role}
                className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 border-2 border-foreground"
              >
                {role}
              </li>
            ))}
          </ul>
        )}
        {project.link && (
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold self-start underline decoration-2 underline-offset-4 hover:opacity-70 transition-opacity duration-200"
          >
            {project.link.label}
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        )}
        {!project.link && project.note && (
          <p className="m-0 font-bold text-muted-foreground">{project.note}</p>
        )}
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
        {project.images.map((image) => (
          <figure key={image.src} className="m-0 flex flex-col gap-2">
            <div className="relative aspect-square bg-muted border-2 border-foreground">
              {/* inset child gives ImageOptimizer's h-full wrapper a definite
                  height; without it the tallest image stretches its grid row */}
              <div className="absolute inset-3">
                <ImageOptimizer
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <figcaption className="text-xs text-muted-foreground">{image.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </motion.article>
);

export default CaseStudy;
