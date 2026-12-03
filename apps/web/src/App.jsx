import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Route, Routes, BrowserRouter, HashRouter } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import PortfolioPage from './pages/PortfolioPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import FixMyFilePage from './pages/FixMyFilePage.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';
import TermsPage from './pages/TermsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// Clean URLs in production, where .htaccess rewrites every path to index.html.
// Preview builds (VITE_PREVIEW=1) are opened from static hosting with no such
// rewrite, so routing has to live in the hash or every page but / returns 404.
const Router = import.meta.env.VITE_PREVIEW ? HashRouter : BrowserRouter;

function App() {
  return (
    // reducedMotion="user" makes every framer-motion animation on the site
    // honour the operating system's "reduce motion" setting. Without it only
    // the two components that call useReducedMotion themselves respected it,
    // and the fifteen or so scroll reveals animated regardless -- which for
    // someone with vestibular sensitivity is not a cosmetic detail. Movement
    // is dropped for those users while opacity fades still run, so nothing
    // disappears, it just stops sliding.
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/fix-my-file" element={<FixMyFilePage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          {/* Anything unmatched. Without this the site renders a blank white
              page for a mistyped address, because .htaccess rewrites every
              path to index.html and the router then matches nothing. */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Router>
    </MotionConfig>
  );
}

export default App;