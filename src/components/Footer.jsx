import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, SITE } from '../lib/site';
import { calendlyLinkProps } from '../lib/calendly';
import { scrollToTarget } from '../lib/motion';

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
            <li><a href={SITE.linkedin} target="_blank" rel="noreferrer me" className="link-underline text-paper-dim hover:text-paper">LinkedIn</a></li>
            <li><a href={SITE.github} target="_blank" rel="noreferrer me" className="link-underline text-paper-dim hover:text-paper">GitHub</a></li>
            <li><a href={SITE.contra} target="_blank" rel="noreferrer me" className="link-underline text-paper-dim hover:text-paper">Contra</a></li>
            <li><a href={`mailto:${SITE.email}`} className="link-underline text-paper-dim hover:text-paper">Email</a></li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-16 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-paper-mute">
        <span>© {2026} Bhavy Nayak · bhavynayak.in</span>
        <span>Ahmedabad · <LocalTime /> IST</span>
        <button onClick={() => scrollToTarget(0)} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 transition-colors hover:border-gold hover:text-paper">
          Back to top <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>

      <div
        aria-hidden="true"
        data-text="Bhavy Nayak"
        className="pointer-events-none mt-8 select-none whitespace-nowrap text-center font-display font-bold leading-[0.78] tracking-tightest text-paper/[0.06] text-[18.5vw] after:content-[attr(data-text)]"
      />
    </footer>
  );
}
