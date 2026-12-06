import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import InkRule from './InkRule.jsx';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Social icons removed: the Horizons export pointed them at instagram.com,
  // linkedin.com and dribbble.com, i.e. the sites' own home pages, not Jude's
  // profiles. Restore once the real URLs are known.

  return (
    <footer className="bg-background text-foreground">
      <InkRule className="h-2" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Link to="/" className="mb-4 hover:opacity-80 transition-opacity duration-200">
              <Logo className="h-8 md:h-10 w-auto" />
            </Link>
            <p className="text-sm text-muted-foreground">
              © {currentYear} All rights reserved
            </p>
          </div>

          <div className="flex justify-center gap-6">
            <Link
              to="/"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Home
            </Link>
            <Link
              to="/fix-my-file"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Fix my file
            </Link>
            <Link
              to="/portfolio"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Work
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              About
            </Link>
          </div>

          {/* Real destinations only. The Horizons export linked Instagram,
              LinkedIn and Dribbble at those sites' own home pages rather than
              any 1OH1 profile, which is worse than having no icons at all, so
              they came out. Add one back only when the account exists. */}
          <div className="flex justify-center md:justify-end gap-4">
            <a
              href="https://willitprint.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Will It Print?
            </a>
            <a
              href="https://www.youtube.com/@1OH1Design"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              YouTube
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm font-medium">
            <a
              href="mailto:info@1oh1designllc.com"
              className="text-muted-foreground hover:text-foreground hover:underline transition-all duration-200"
            >
              info@1oh1designllc.com
            </a>
          </p>
          <div className="flex justify-center gap-4 mt-4 text-xs">
            <Link
              to="/privacy"
              className="text-muted-foreground hover:text-foreground hover:underline transition-all duration-200"
            >
              Privacy Policy
            </Link>
            <span className="text-muted-foreground">·</span>
            <Link
              to="/terms"
              className="text-muted-foreground hover:text-foreground hover:underline transition-all duration-200"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;