import React from 'react';
import { Route, Routes, BrowserRouter, HashRouter } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import PortfolioPage from './pages/PortfolioPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import FixMyFilePage from './pages/FixMyFilePage.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';
import TermsPage from './pages/TermsPage.jsx';
import OverflowProbe from './components/OverflowProbe.jsx';

// Clean URLs in production, where .htaccess rewrites every path to index.html.
// Preview builds (VITE_PREVIEW=1) are opened from static hosting with no such
// rewrite, so routing has to live in the hash or every page but / returns 404.
const Router = import.meta.env.VITE_PREVIEW ? HashRouter : BrowserRouter;

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/fix-my-file" element={<FixMyFilePage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Routes>
      {import.meta.env.VITE_PREVIEW ? <OverflowProbe /> : null}
    </Router>
  );
}

export default App;