import React from 'react';
import { ArrowUp, Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-bg-primary border-t border-border-subtle relative text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Left: Brand & Attribution */}
        <div className="space-y-1">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="font-mono font-bold text-white tracking-tight">BHAVY NAYAK</span>
            <span className="text-text-muted">•</span>
            <span className="text-text-secondary">© 2026 bhavynayak.in</span>
          </div>
          <p className="text-text-muted font-mono text-[11px]">
            Engineered with React, Tailwind CSS v3, and modern web performance standards.
          </p>
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center gap-4 text-text-secondary">
          <a
            href="https://github.com/BhavyNayak"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/bhavynayak"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href="mailto:nayakbhavy132@gmail.com"
            className="hover:text-white transition-colors"
            aria-label="Email Bhavy"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Right: Back to Top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-card border border-border-subtle text-text-muted hover:text-white hover:border-accent-blue/50 transition-colors font-mono"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
