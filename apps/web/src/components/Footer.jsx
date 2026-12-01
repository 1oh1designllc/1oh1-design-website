import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Dribbble } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Dribbble, href: 'https://dribbble.com', label: 'Dribbble' }
  ];

  return (
    <footer className="bg-background text-foreground border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Link to="/" className="mb-4 hover:opacity-80 transition-opacity duration-200">
              <img 
                src="https://horizons-cdn.hostinger.com/b9b1140d-d373-4fed-a6f8-3fd0a1345a50/49ca39f292b0b84b34c209bdd7f3297d.png" 
                alt="1OH1 Design LLC" 
                className="h-8 md:h-10 w-auto object-contain dark:invert"
              />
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
              to="/portfolio"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Portfolio
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              About
            </Link>
          </div>

          <div className="flex justify-center md:justify-end gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg transition-all duration-200"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm font-medium">
            <a
              href="mailto:hello@1oh1design.com"
              className="text-muted-foreground hover:text-foreground hover:underline transition-all duration-200"
            >
              hello@1oh1design.com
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
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;