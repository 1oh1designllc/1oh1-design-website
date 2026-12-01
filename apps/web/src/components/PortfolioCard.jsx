import React from 'react';
import { motion } from 'framer-motion';
import ImageOptimizer from './ImageOptimizer.jsx';

const PortfolioCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="bg-card rounded-2xl overflow-hidden border border-transparent hover:border-border transition-all duration-300">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {project.image ? (
            <>
              <ImageOptimizer
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </>
          ) : (
            <div className="w-full h-full border-2 border-dashed border-muted-foreground/40 flex flex-col items-center justify-center gap-2 text-center px-4">
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Project image
              </span>
              <span className="text-xs text-muted-foreground/70">Placeholder</span>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <span className="px-2 py-1 bg-muted rounded-md">{project.category}</span>
            {project.year && <span>{project.year}</span>}
          </div>

          <h3 className="text-xl font-bold mb-2 text-foreground group-hover:underline decoration-2 underline-offset-4 transition-all duration-200">
            {project.title}
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioCard;