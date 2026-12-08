import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Terminal as TerminalIcon } from 'lucide-react';
import { NAV_LINKS, SITE } from '../lib/site';
import { calendlyLinkProps } from '../lib/calendly';
import { gsap, ScrollTrigger, lockScroll, prefersReducedMotion } from '../lib/motion';
import Magnetic from './ui/Magnetic';

export default function Navbar({ onOpenTerminal }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef(null);
  const menuRef = useRef(null);

  // Hide on scroll down, reveal on scroll up
  useEffect(() => {
    const bar = barRef.current;
    const state = { scrolled: false, hidden: false };
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      // Only act when the state actually flips — not a new tween + React update every frame.
      onUpdate: (self) => {
        const y = self.scroll();
        const isScrolled = y > 40;
        if (isScrolled !== state.scrolled) {
          state.scrolled = isScrolled;
          setScrolled(isScrolled);
        }
        const hide = self.direction === 1 && y > 300;
        if (hide !== state.hidden) {
          state.hidden = hide;
          gsap.to(bar, { yPercent: hide ? -130 : 0, duration: 0.5, ease: 'power3.out', overwrite: true });
        }
      },
    });
    return () => st.kill();
  }, []);

  // Mobile menu animation
  useEffect(() => {
    lockScroll(open);
    const menu = menuRef.current;
    if (!menu || !open || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(menu, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.8, ease: 'expo.out' });
      gsap.fromTo('.m-link', { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out', delay: 0.1 });
    }, menu);
    return () => ctx.revert();
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header ref={barRef} className="fixed inset-x-0 top-0 z-50 pt-3 will-change-transform sm:pt-4">
        {/* Soft fade so content never shows through above the floating nav */}
        <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-ink via-ink/80 to-transparent transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`} />
        <div className="container-x">
          <nav
            aria-label="Primary"
            className={`flex items-center justify-between rounded-full border px-3 py-2 transition-[background-color,border-color] duration-500 sm:px-4 ${
              scrolled ? 'border-line bg-ink-800/90' : 'border-transparent bg-transparent'
            }`}
          >
            <a href="#home" className="group flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-gold-light to-gold-deep font-display text-sm font-extrabold tracking-tight text-ink shadow-[inset_0_1px_0_rgba(255,255,255,.5)] transition-transform duration-500 group-hover:rotate-[360deg]" aria-hidden="true">
                BN
              </span>
              <span className="sr-only font-display text-lg font-semibold tracking-tight sm:not-sr-only">Bhavy Nayak</span>
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="rounded-full px-4 py-2 text-sm text-paper-dim transition-colors hover:bg-paper/5 hover:text-paper"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <button
                onClick={onOpenTerminal}
                className="hidden h-10 items-center gap-2 rounded-full border border-line px-3 font-mono text-[11px] text-paper-dim transition-colors hover:border-gold/50 hover:text-paper md:flex"
                aria-label="Ctrl K — open developer terminal"
              >
                <TerminalIcon className="h-3.5 w-3.5 text-gold" />
                <kbd className="font-mono">Ctrl K</kbd>
              </button>
              <Magnetic className="hidden sm:inline-block">
                <a {...calendlyLinkProps} className="btn-gold !py-2.5 !px-5">
                  <span>Book a call</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Magnetic>
              <button
                onClick={() => setOpen((v) => !v)}
                className="relative grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                <span className={`absolute h-px w-4 bg-paper transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-[4px]'}`} />
                <span className={`absolute h-px w-4 bg-paper transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[4px]'}`} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="fixed inset-0 z-[45] flex flex-col justify-between bg-ink-800 px-6 pb-10 pt-28 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((l, i) => (
              <li key={l.href} className="overflow-hidden">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="m-link flex items-baseline gap-4 font-display text-[13vw] font-semibold leading-[1.05] tracking-tightest"
                >
                  <span className="font-mono text-xs text-gold">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="space-y-4">
            <a {...calendlyLinkProps} onClick={(e) => { setOpen(false); calendlyLinkProps.onClick(e); }} className="btn-gold w-full">
              <span>Book a discovery call</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <div className="flex justify-between font-mono text-xs text-paper-dim">
              <a href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={SITE.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={SITE.contra} target="_blank" rel="noreferrer">Contra</a>
              <a href={`mailto:${SITE.email}`}>Email</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
