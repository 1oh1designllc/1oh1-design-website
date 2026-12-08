import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CHANNEL_URL, SERIES_TITLE, publishedVideos } from '../data/videos.js';

/**
 * The tutorial series, shown only once there is something to watch.
 *
 * Renders null while no video is published, so the section cannot sit on a live
 * page promising videos that are not there yet. Publishing is a two-field edit
 * in src/data/videos.js -- see the note at the top of that file.
 *
 * Embeds use youtube-nocookie and load lazily: the series is below the fold on
 * every page it appears on, and a page that sells file-prep should not be slow.
 */
const TutorialVideos = () => {
  const live = publishedVideos();
  if (live.length === 0) return null;

  return (
    <section className="py-24 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">
            Free tutorials
          </p>
          <h2 className="mb-4">{SERIES_TITLE}</h2>
          <p className="text-lg text-muted-foreground">
            The terms that come up when a file goes to press, explained one at a time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {live.map((video, index) => (
            <motion.article
              key={video.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="flex flex-col gap-4"
            >
              <div className="relative w-full aspect-video border-2 border-foreground bg-muted">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                  title={`${video.number} — ${video.title}`}
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                  N&ordm; {video.number}
                </p>
                <h3 className="text-2xl font-bold">{video.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{video.blurb}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-12 px-6 py-4 font-bold border-2 border-foreground bg-background text-foreground hover:bg-foreground hover:text-background active:scale-95 transition-all duration-200"
        >
          Every tutorial on YouTube
          <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};

export default TutorialVideos;
