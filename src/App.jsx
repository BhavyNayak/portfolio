import React, { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Metrics from './components/Metrics';
import Work from './components/Work';
import Services from './components/Services';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Playground from './components/Playground';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CoinStage from './components/coin/CoinStage';
import Cursor from './components/ui/Cursor';
import ScrollProgress from './components/ui/ScrollProgress';
import Backdrop from './components/ui/Backdrop';
import BookingModal from './components/BookingModal';
import { gsap, ScrollTrigger, initSmoothScroll, scrollToTarget } from './lib/motion';

const Terminal = lazy(() => import('./components/Terminal'));

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Keyboard shortcut for the developer terminal
  useEffect(() => {
    const onKey = (e) => {
      const typing = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((v) => !v);
      } else if (e.key === '`' && !typing) {
        e.preventDefault();
        setTerminalOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Global motion: smooth scroll, reveals, split headings, word-lighting, in-page links
  useEffect(() => {
    initSmoothScroll();

    const ctx = gsap.context(() => {
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
      });

      gsap.utils.toArray('[data-split]').forEach((el) => {
        gsap.to(el.querySelectorAll('.word'), {
          y: 0,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      gsap.utils.toArray('[data-words]').forEach((el) => {
        gsap.to(el.querySelectorAll('.w'), {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true },
        });
      });
    });

    window.__animReady = true;

    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      history.replaceState(null, '', id === '#home' ? location.pathname : id);
      requestAnimationFrame(() => scrollToTarget(id === '#home' ? 0 : target, id === '#home' ? 0 : -20));
    };
    document.addEventListener('click', onClick);

    // Re-measure once fonts settle so pinned / triggered sections line up
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      ctx.revert();
      document.removeEventListener('click', onClick);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Backdrop />
      <ScrollProgress />
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />
      <main id="main">
        <Hero />
        <About />
        <Metrics />
        <Work />
        <Services />
        <Experience />
        <Skills />
        <Certifications />
        <Playground />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <CoinStage />
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <BookingModal />
      {terminalOpen && (
        <Suspense fallback={null}>
          <Terminal isOpen onClose={() => setTerminalOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
