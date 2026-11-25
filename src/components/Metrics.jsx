import React, { useEffect, useRef } from 'react';
import { gsap } from '../lib/motion';

const METRICS = [
  { value: 1.5, decimals: 1, suffix: '+', label: 'Years in production', sub: 'FastAPI · Django · PostgreSQL · AWS' },
  { value: 8, decimals: 0, suffix: '+', label: 'Systems shipped', sub: 'Full-stack apps & AI agents' },
  { value: 1, decimals: 0, suffix: '', label: 'Product sold', sub: 'Fitness365 → commercial gym' },
  { value: 7, decimals: 0, suffix: '', label: 'Certifications', sub: 'IBM · AWS · JHU · UPenn' },
];

export default function Metrics() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-count]').forEach((el) => {
        const end = parseFloat(el.dataset.count);
        const decimals = parseInt(el.dataset.decimals, 10);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onStart: () => { el.textContent = (0).toFixed(decimals); },
          onUpdate: () => { el.textContent = obj.v.toFixed(decimals); },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} aria-label="Highlights" className="border-y border-line">
      <div className="container-x grid grid-cols-2 lg:grid-cols-4">
        {METRICS.map((m, i) => (
          <div
            key={m.label}
            data-reveal
            className={`py-10 sm:py-14 ${i % 2 ? 'border-l border-line pl-5 sm:pl-8' : 'pr-5 sm:pr-8'} ${i > 1 ? 'border-t border-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:pl-8' : ''}`}
          >
            <p className="font-display text-[clamp(3rem,7vw,6rem)] font-semibold leading-none tracking-tightest">
              <span data-count={m.value} data-decimals={m.decimals}>{m.value.toFixed(m.decimals)}</span>
              <span className="text-gold">{m.suffix}</span>
            </p>
            <p className="mt-4 text-sm font-medium sm:text-base">{m.label}</p>
            <p className="mt-1 font-mono text-[11px] text-paper-mute">{m.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
