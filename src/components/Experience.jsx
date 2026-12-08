import React, { useEffect, useRef } from 'react';
import { experienceData } from '../data/experience';
import { SplitHeading } from './ui/Split';
import { gsap } from '../lib/motion';

export default function Experience() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.xp-line',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.xp-list', start: 'top 70%', end: 'bottom 70%', scrub: true } }
      );
      gsap.utils.toArray('.xp-dot').forEach((dot) => {
        gsap.fromTo(dot, { scale: 0.4, backgroundColor: '#2a2a2e' }, {
          scale: 1,
          backgroundColor: '#e8b64c',
          duration: 0.4,
          scrollTrigger: { trigger: dot, start: 'top 70%', toggleActions: 'play none none reverse' },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={ref} className="relative border-t border-line py-28 sm:py-40" aria-labelledby="xp-title">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow" data-reveal>Experience</p>
            <SplitHeading id="xp-title" text="Where I've shipped." className="h-section mt-6" />
            <p data-reveal className="mt-6 max-w-sm text-paper-dim">
              Enterprise AI backends, ERP systems and independent products, all used by real teams and paying customers.
            </p>
          </div>
        </div>

        <ol className="xp-list relative lg:col-span-8">
          <span className="absolute bottom-0 left-[7px] top-2 w-px bg-line" aria-hidden="true" />
          <span className="xp-line absolute bottom-0 left-[7px] top-2 w-px origin-top bg-gold will-change-transform" aria-hidden="true" />
          {experienceData.map((job) => (
            <li key={job.company} className="relative pb-16 pl-10 last:pb-0 sm:pl-14">
              <span className="xp-dot absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-4 border-ink bg-gold" aria-hidden="true" />
              <div data-reveal>
                <p className="font-mono text-xs text-gold">
                  {job.period} <span className="text-paper-mute">· {job.duration} · {job.type}</span>
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{job.role}</h3>
                <p className="mt-1 text-paper-dim">
                  {job.url ? (
                    <a href={job.url} target="_blank" rel="noopener" className="link-underline text-paper hover:text-gold">{job.company}</a>
                  ) : (
                    job.company
                  )}{' '}<span className="text-paper-mute">— {job.location}</span>
                </p>
                <p className="mt-5 leading-relaxed text-paper">{job.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {job.highlights.map((h, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-paper-dim">
                      <span className="mt-[9px] h-px w-3 shrink-0 bg-gold" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {job.skills.map((s) => (
                    <li key={s} className="chip">{s}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
