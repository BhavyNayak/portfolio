import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, SITE } from '../lib/site';
import { calendlyLinkProps } from '../lib/calendly';
import { gsap, scrollToTarget } from '../lib/motion';

function LocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{time || '—'}</span>;
}

export default function Footer() {
  const markRef = useRef(null);

  useEffect(() => {
    const svg = markRef.current;
    if (!svg) return;
    const ctx = gsap.context(() => {
      const st = { trigger: svg.parentElement, start: 'top bottom', end: 'bottom bottom', scrub: 1 };
      gsap.fromTo(svg, { yPercent: 55, opacity: 0.2 }, { yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: st });
      gsap.fromTo(svg.querySelector('.fm-sheen'), { attr: { x: -400 } }, { attr: { x: 1000 }, ease: 'none', scrollTrigger: { ...st } });
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <div className="container-x grid grid-cols-2 gap-10 md:grid-cols-4">
        <div className="col-span-2">
          <p className="font-display text-2xl font-semibold tracking-tight">Have an idea? Let's talk.</p>
          <a {...calendlyLinkProps} className="link-underline mt-3 inline-block text-gold">Book a discovery call →</a>
        </div>
        <nav aria-label="Footer">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute">Sitemap</p>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}><a href={l.href} className="link-underline text-paper-dim hover:text-paper">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute">Elsewhere</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={SITE.companyUrl} target="_blank" rel="noopener" className="link-underline text-paper-dim hover:text-paper">{SITE.company}</a></li>
            <li><a href={SITE.linkedin} target="_blank" rel="noreferrer me" className="link-underline text-paper-dim hover:text-paper">LinkedIn</a></li>
            <li><a href={SITE.github} target="_blank" rel="noreferrer me" className="link-underline text-paper-dim hover:text-paper">GitHub</a></li>
            <li><a href={SITE.contra} target="_blank" rel="noreferrer me" className="link-underline text-paper-dim hover:text-paper">Contra</a></li>
            <li><a href={`mailto:${SITE.email}`} className="link-underline text-paper-dim hover:text-paper">Email</a></li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-16 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-paper-mute">
        <span>© {2026} Bhavy Nayak · Founder, <a href={SITE.companyUrl} target="_blank" rel="noopener" className="link-underline hover:text-paper">{SITE.company}</a></span>
        <span>Ahmedabad · <LocalTime /> IST</span>
        <button onClick={() => scrollToTarget(0)} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 transition-colors hover:border-gold hover:text-paper">
          Back to top <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Giant wordmark: SVG with textLength so it always fits the width exactly (never clipped) */}
      <div className="container-x mt-12 overflow-hidden pb-2" aria-hidden="true">
        <svg ref={markRef} viewBox="0 0 1000 232" className="footer-mark block h-auto w-full select-none" role="presentation">
          <defs>
            <linearGradient id="fm-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#efebe3" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#efebe3" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="fm-sheen" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#e8b64c" stopOpacity="0" />
              <stop offset="50%" stopColor="#e8b64c" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#e8b64c" stopOpacity="0" />
            </linearGradient>
            <clipPath id="fm-clip">
              <text x="0" y="176" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="214" fontWeight="700" fontFamily="'Bricolage Grotesque Variable', system-ui, sans-serif" letterSpacing="-6">
                Bhavy Nayak
              </text>
            </clipPath>
          </defs>
          <text x="0" y="176" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="214" fontWeight="700" fontFamily="'Bricolage Grotesque Variable', system-ui, sans-serif" letterSpacing="-6" fill="url(#fm-grad)">
            Bhavy Nayak
          </text>
          <g clipPath="url(#fm-clip)">
            <rect className="fm-sheen" x="-400" y="0" width="400" height="232" fill="url(#fm-sheen)" />
          </g>
        </svg>
      </div>
    </footer>
  );
}
