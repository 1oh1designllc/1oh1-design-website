import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import InkRule from '../components/InkRule.jsx';

/**
 * Catch-all for any address that matches no route.
 *
 * Without this the site answers an unknown URL with a blank white page, and
 * it does so silently: .htaccess rewrites every path to index.html so the
 * server returns 200, React Router finds no match, and nothing renders. A
 * mistyped link, a stale bookmark or an old hash all land the visitor on
 * nothing at all, with no way back.
 */
const NotFoundPage = () => (
  <div className="min-h-screen flex flex-col bg-background">
    <Helmet>
      <title>Page not found — 1OH1 Design</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <Header />
    <main className="flex-1 flex items-center">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-12 md:gap-14 items-center">
        <div>
        <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
          404
        </p>
        <h1 className="mt-4 text-5xl sm:text-6xl font-bold tracking-tight text-foreground">
          That page isn&apos;t here.
        </h1>
        <InkRule className="h-1 mt-8" />
        <p className="mt-8 text-xl text-muted-foreground leading-relaxed">
          The address may be mistyped, or the page may have moved. Here is where most people are headed:
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/fix-my-file"
            className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 font-bold text-lg hover:bg-foreground/85 active:scale-95 transition-all duration-200"
          >
            Fix my file
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 border-2 border-foreground text-foreground px-8 py-4 font-bold text-lg hover:bg-foreground hover:text-background active:scale-95 transition-all duration-200"
          >
            Home
          </Link>
        </div>
        </div>

        {/* Jude's side-eye: the personality shot from 1oh1-brand/photos/
            (jude-404-sideeye.jpg). Black and white, no accent, 2px black border,
            per brand-kit/PHOTOGRAPHY.md. */}
        <figure className="m-0 w-full max-w-xs md:max-w-none justify-self-start md:justify-self-end">
          <img
            src="/work/jude-404.jpg"
            alt="Jude giving the camera a skeptical side-eye"
            width={700}
            height={700}
            className="w-full aspect-square object-cover border-2 border-foreground"
          />
        </figure>
      </div>
    </main>
    <Footer />
  </div>
);

export default NotFoundPage;
