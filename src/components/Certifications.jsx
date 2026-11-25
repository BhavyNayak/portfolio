import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { certificationsData } from '../data/certifications';
import { SplitHeading } from './ui/Split';

export default function Certifications() {
  return (
    <section id="certifications" className="relative border-t border-line py-28 sm:py-40" aria-labelledby="cert-title">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow" data-reveal>Credentials</p>
            <SplitHeading id="cert-title" text="Verified learning." className="h-section mt-6" />
          </div>
          <p data-reveal className="max-w-xs text-sm text-paper-dim">IBM, AWS, Johns Hopkins and UPenn: the foundations behind the production work.</p>
        </div>

        <ul className="border-t border-line">
          {certificationsData.map((c) => (
            <li key={c.id} data-reveal>
              <a
                href={c.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative grid grid-cols-12 items-center gap-4 overflow-hidden border-b border-line py-6 sm:py-8"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-expo group-hover:scale-y-100" aria-hidden="true" />
                <span className="relative col-span-12 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute transition-colors group-hover:text-ink/70 sm:col-span-3">
                  {c.issuer}
                </span>
                <span className="relative col-span-10 font-display text-xl font-semibold tracking-tight transition-all duration-500 group-hover:translate-x-2 group-hover:text-ink sm:col-span-6 sm:text-2xl">
                  {c.title}
                </span>
                <span className="relative col-span-2 flex items-center justify-end gap-4 sm:col-span-3">
                  <span className="hidden font-mono text-xs text-paper-dim transition-colors group-hover:text-ink sm:inline">{c.issueDate}</span>
                  <ArrowUpRight className="h-5 w-5 text-gold transition-all duration-500 group-hover:rotate-45 group-hover:text-ink" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
