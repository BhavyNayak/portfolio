import React, { useEffect, useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SplitChars } from './ui/Split';
import Magnetic from './ui/Magnetic';
import { calendlyLinkProps } from '../lib/calendly';
import { gsap } from '../lib/motion';

const STACK = [
  'Python', 'FastAPI', 'React', 'PostgreSQL', 'LangChain', 'OpenAI', 'Claude API', 'Django',
  'Docker', 'AWS', 'Celery', 'Redis', 'FAISS · RAG', 'YOLOv8', 'MediaPipe', 'Tailwind CSS',
];

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.hero-line-1', {
        xPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-line-2', {
        xPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] flex-col overflow-x-clip pt-24 sm:pt-28">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[5%] h-[60vw] max-h-[720px] w-[60vw] max-w-[720px] rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(232,182,76,0.13), transparent 72%)' }}
      />

      <div className="container-x relative flex flex-1 flex-col">
        <div data-hero-fade style={{ '--i': 0 }} className="flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow">Python Full-Stack &amp; AI Engineer</p>
          <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-paper-dim">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for projects &amp; full-time roles
          </p>
        </div>

        <div className="relative flex flex-1 flex-col justify-center py-8 lg:py-4">
          <h1 className="hero-name relative font-display font-bold leading-[0.9] tracking-tightest text-[clamp(5rem,25vw,10rem)] lg:text-[clamp(8rem,16.5vw,16rem)]">
            <span className="hero-line-1 block will-change-transform">
              <SplitChars text="Bhavy" />
            </span>{' '}
            <span className="hero-line-2 block text-right will-change-transform lg:pr-[3vw]">
              <SplitChars text="Nayak" offset={5} />
              <span className="split-line"><span className="char text-gold" style={{ '--i': 10 }}>.</span></span>
            </span>
            {/* Desktop coin anchor: vertically centred on the first line, in the space beside "Bhavy" */}
            <span
              data-coin-anchor="hero"
              aria-hidden="true"
              className="pointer-events-none absolute right-[2%] hidden aspect-square w-[min(14vw,13rem)] lg:block"
              style={{ top: 'calc((clamp(8rem, 16.5vw, 16rem) * 0.9 - min(14vw, 13rem)) / 2)' }}
            />
          </h1>

          {/* Coin anchors (desktop / mobile) */}
          <div
            data-coin-anchor="hero"
            aria-hidden="true"
            className="pointer-events-none mx-auto mt-6 aspect-square w-[52vw] max-w-[240px] lg:hidden"
          />
        </div>

        <div className="grid grid-cols-1 items-end gap-8 pb-10 md:grid-cols-12">
          <p data-hero-fade style={{ '--i': 1 }} className="max-w-md text-base leading-relaxed text-paper-dim md:col-span-5 sm:text-lg">
            I build <span className="text-paper">production backends</span>, <span className="text-paper">autonomous AI agents</span> and
            fast web platforms — from enterprise FastAPI systems to <span className="text-paper">Fitness365</span>, a product I took from idea to sold.
          </p>
          <div data-hero-fade style={{ '--i': 2 }} className="flex flex-wrap items-center gap-3 md:col-span-4">
            <Magnetic>
              <a {...calendlyLinkProps} className="btn-gold">
                <span>Book a discovery call</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
            <a href="#work" className="btn-ghost">
              <span>See my work</span>
            </a>
          </div>
          <div data-hero-fade style={{ '--i': 3 }} className="hidden items-center justify-end gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute md:col-span-3 md:flex">
            <span>Scroll</span>
            <ArrowDownRight className="h-4 w-4 animate-bounce text-gold" />
          </div>
        </div>
      </div>

      {/* Tech marquee */}
      <div data-hero-fade style={{ '--i': 4 }} className="marquee-wrap relative border-y border-line py-5" aria-label="Core technologies">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
        <div className="overflow-hidden">
          <ul className="marquee" style={{ '--marquee-speed': '45s' }}>
            {[...STACK, ...STACK].map((t, i) => (
              <li key={i} aria-hidden={i >= STACK.length ? 'true' : undefined} className="flex items-center gap-8 pr-8 font-display text-2xl font-medium tracking-tight text-paper-dim sm:text-3xl">
                {t}
                <span className="text-gold">✦</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
