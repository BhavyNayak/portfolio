import React, { useEffect, useRef, useState } from 'react';
import { X, Clock, Video, BadgeCheck, ArrowUpRight, CalendarCheck2, Mail } from 'lucide-react';
import { CALENDLY_EMBED_URL, loadCalendly } from '../lib/calendly';
import { lockScroll } from '../lib/motion';
import { SITE } from '../lib/site';

const AGENDA = [
  'Your goals and the problem worth solving',
  'Scope, stack and architecture options',
  'Timeline, budget and how we would work',
  'Clear next steps — no obligation',
];

function Skeleton() {
  return (
    <div className="absolute inset-0 grid place-items-center p-6" aria-hidden="true">
      <div className="w-full max-w-md animate-pulse space-y-5">
        <div className="mx-auto h-4 w-40 rounded-full bg-paper/10" />
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }, (_, i) => (
            <div key={i} className={`aspect-square rounded-full ${i % 6 === 2 ? 'bg-gold/25' : 'bg-paper/[0.06]'}`} />
          ))}
        </div>
        <div className="mx-auto h-3 w-56 rounded-full bg-paper/10" />
      </div>
    </div>
  );
}

/**
 * Branded booking dialog. Calendly's inline widget is mounted inside our own dark
 * modal (instead of Calendly's white popup) and only loads when the modal opens.
 */
export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('loading'); // loading | ready | booked | error
  const [frameHeight, setFrameHeight] = useState(null);
  const frameRef = useRef(null);
  const closeRef = useRef(null);

  // Open via window event fired by every "Book a call" button
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener('booking:open', onOpen);
    return () => window.removeEventListener('booking:open', onOpen);
  }, []);

  // Lifecycle while open: scroll lock, keyboard, widget mount, Calendly events
  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement;
    lockScroll(true);
    setStatus('loading');
    setFrameHeight(null);
    closeRef.current?.focus();

    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onMessage = (e) => {
      if (e.origin !== 'https://calendly.com' || typeof e.data?.event !== 'string') return;
      if (e.data.event === 'calendly.event_type_viewed' || e.data.event === 'calendly.date_and_time_selected') {
        setStatus((s) => (s === 'booked' ? s : 'ready'));
      }
      if (e.data.event === 'calendly.event_scheduled') setStatus('booked');
      // Size the iframe to Calendly's card so its white page background never shows
      if (e.data.event === 'calendly.page_height') {
        const h = parseInt(e.data.payload?.height, 10);
        if (h > 200) setFrameHeight(h);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('message', onMessage);

    let cancelled = false;
    const fallbackTimer = setTimeout(() => setStatus((s) => (s === 'loading' ? 'ready' : s)), 6000);
    loadCalendly()
      .then(() => {
        if (cancelled || !frameRef.current) return;
        frameRef.current.innerHTML = '';
        window.Calendly.initInlineWidget({ url: CALENDLY_EMBED_URL, parentElement: frameRef.current });
      })
      .catch(() => !cancelled && setStatus('error'));

    return () => {
      cancelled = true;
      clearTimeout(fallbackTimer);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('message', onMessage);
      lockScroll(false);
      prevFocus?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[85] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="booking-title">
      <div className="absolute inset-0 animate-fade-in bg-black/70 backdrop-blur-md" onClick={() => setOpen(false)} aria-hidden="true" />

      <div className="relative flex h-[94svh] w-full max-w-6xl animate-slide-up flex-col overflow-hidden rounded-t-[28px] border border-line bg-ink-800 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)] sm:h-[min(88svh,780px)] sm:rounded-[28px] lg:flex-row">
        {/* Gold hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden="true" />

        {/* Details panel */}
        <aside className="relative shrink-0 border-b border-line p-5 sm:p-8 lg:w-[360px] lg:border-b-0 lg:border-r">
          <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-deep font-display text-base font-extrabold text-ink shadow-[inset_0_1px_0_rgba(255,255,255,.5),0_8px_24px_-6px_rgba(232,182,76,.5)]" aria-hidden="true">
                BN
              </span>
              <div>
                <p className="text-sm text-paper-dim">{SITE.name}</p>
                <h2 id="booking-title" className="font-display text-lg font-semibold leading-tight tracking-tight sm:text-xl">
                  Project Discovery &amp; Consultation Call
                </h2>
              </div>
            </div>
            <button ref={closeRef} onClick={() => setOpen(false)} aria-label="Close booking" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-colors hover:border-paper/40 lg:hidden">
              <X className="h-4 w-4" />
            </button>
          </div>

          <ul className="relative mt-5 flex flex-wrap gap-2 font-mono text-[11px] text-paper-dim">
            <li className="chip gap-1.5"><Clock className="h-3.5 w-3.5 text-gold" /> 30 min</li>
            <li className="chip gap-1.5"><Video className="h-3.5 w-3.5 text-gold" /> Video call</li>
            <li className="chip gap-1.5"><BadgeCheck className="h-3.5 w-3.5 text-gold" /> Free</li>
          </ul>

          <div className="relative mt-8 hidden lg:block">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">What we'll cover</p>
            <ol className="mt-4 space-y-3">
              {AGENDA.map((a, i) => (
                <li key={a} className="flex gap-3 text-sm leading-relaxed text-paper-dim">
                  <span className="font-mono text-xs text-gold">0{i + 1}</span>
                  {a}
                </li>
              ))}
            </ol>
          </div>

          <div className="relative mt-10 hidden border-t border-line pt-6 text-sm text-paper-dim lg:block">
            <p>Prefer email?</p>
            <a href={`mailto:${SITE.email}`} className="link-underline mt-1 inline-flex items-center gap-2 text-paper">
              <Mail className="h-4 w-4 text-gold" /> {SITE.email}
            </a>
            <p className="mt-6 font-mono text-[11px] text-paper-mute">Times are shown in your local time zone.</p>
          </div>
        </aside>

        {/* Calendar */}
        <div className="relative min-h-0 flex-1">
          <button onClick={() => setOpen(false)} aria-label="Close booking" className="absolute right-4 top-4 z-10 hidden h-10 w-10 place-items-center rounded-full border border-line bg-ink-800/80 backdrop-blur transition-colors hover:border-paper/40 lg:grid">
            <X className="h-4 w-4" />
          </button>

          {status === 'booked' && (
            <div className="absolute inset-x-4 top-4 z-10 flex animate-slide-up items-center gap-3 rounded-2xl border border-gold/40 bg-ink/90 p-4 backdrop-blur lg:right-20" role="status">
              <CalendarCheck2 className="h-5 w-5 shrink-0 text-gold" />
              <p className="text-sm"><strong className="font-medium">You're booked.</strong> <span className="text-paper-dim">A calendar invite is on its way. Talk soon!</span></p>
            </div>
          )}

          {status === 'loading' && <Skeleton />}

          {status === 'error' ? (
            <div className="grid h-full place-items-center p-8 text-center">
              <div>
                <p className="font-display text-2xl font-semibold">The calendar couldn't load here.</p>
                <p className="mt-2 text-paper-dim">It may be blocked by an extension. You can book directly on Calendly instead.</p>
                <a href={SITE.calendly} target="_blank" rel="noopener" className="btn-gold mt-6">
                  <span>Open Calendly</span> <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ) : (
            <div data-lenis-prevent className="h-full overflow-y-auto overscroll-contain">
              <div
                ref={frameRef}
                className={`mx-auto w-full max-w-[660px] overflow-hidden transition-opacity duration-500 [&_iframe]:block [&_iframe]:!h-[var(--fh)] [&_iframe]:w-full ${status === 'loading' ? 'opacity-0' : 'opacity-100'}`}
                // Crop 3px so Calendly's white page edge under its card never peeks out
                style={{ height: frameHeight ? `${frameHeight - 3}px` : '100%', '--fh': frameHeight ? `${frameHeight}px` : '100%' }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
