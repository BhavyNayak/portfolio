import React, { useEffect, useRef } from 'react';
import { Layers, Bot, FileSpreadsheet, ScanEye, Cpu, Cloud } from 'lucide-react';
import { servicesData } from '../data/services';
import { SplitHeading } from './ui/Split';
import { gsap, ScrollTrigger } from '../lib/motion';

const ICONS = { Layers, Bot, FileSpreadsheet, ScanEye, Cpu, Cloud };

export default function Services() {
  const ref = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia(ref);
    mm.add('(min-width: 1024px)', () => {
      const cards = gsap.utils.toArray('.svc-card');
      const last = cards[cards.length - 1];
      cards.forEach((card, i) => {
        const offset = 88 + i * 14;
        // Pin every card at its stacking offset until the last card arrives
        ScrollTrigger.create({
          trigger: card,
          start: `top ${offset}px`,
          endTrigger: last,
          end: `top ${88 + (cards.length - 1) * 14}px`,
          pin: true,
          pinSpacing: false,
        });
        const next = cards[i + 1];
        if (!next) return;
        const st = { trigger: next, start: 'top bottom', end: `top ${offset + 14}px`, scrub: true };
        gsap.to(card.querySelector('.svc-inner'), { scale: 0.94, ease: 'none', scrollTrigger: st });
        gsap.to(card.querySelector('.svc-dim'), { opacity: 0.6, ease: 'none', scrollTrigger: { ...st } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="services" ref={ref} className="relative py-28 sm:py-40" aria-labelledby="services-title">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow" data-reveal>Services</p>
            <SplitHeading id="services-title" text="What I can build for you." accent={['you.']} className="h-section mt-6 max-w-4xl" />
          </div>
          <div data-coin-anchor="services" aria-hidden="true" className="pointer-events-none hidden aspect-square w-[13vw] max-w-[190px] shrink-0 lg:block" />
        </div>

        <div className="relative">
          {servicesData.map((s, i) => {
            const Icon = ICONS[s.iconName] || Layers;
            return (
              <article
                key={s.title}
                className="svc-card relative pb-6"
                style={{ zIndex: i + 1 }}
              >
                <div className="svc-inner relative origin-top overflow-hidden rounded-[28px] border border-line bg-ink-800">
                  <div className="svc-dim pointer-events-none absolute inset-0 z-10 bg-ink opacity-0" />
                  <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
                    <div className="flex items-start justify-between lg:col-span-4 lg:flex-col">
                      <span className="font-display text-6xl font-semibold leading-none tracking-tightest text-outline sm:text-8xl">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="grid h-14 w-14 place-items-center rounded-2xl border border-line text-gold">
                        <Icon className="h-6 w-6" />
                      </span>
                    </div>
                    <div className="lg:col-span-8">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">{s.badge}</p>
                      <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{s.title}</h3>
                      <p className="mt-4 max-w-2xl leading-relaxed text-paper-dim">{s.description}</p>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {s.technologies.map((t) => (
                          <li key={t} className="chip">{t}</li>
                        ))}
                      </ul>
                      <p className="mt-6 border-t border-line pt-5 text-sm text-paper-dim">
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute">Deliverables — </span>
                        {s.deliverables}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
