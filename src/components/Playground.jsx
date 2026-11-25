import React, { useEffect, useState } from 'react';
import { ArrowUpRight, MousePointer2 } from 'lucide-react';
import { calendlyLinkProps } from '../lib/calendly';

const LINES = {
  heads: ['Heads. We build it.', 'Heads — ship it this sprint.', 'Heads. Backend first, then the magic.'],
  tails: ['Tails. We still build it.', 'Tails — the AI agent does the boring part.', 'Tails. Fast, reliable, done.'],
};

export default function Playground() {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const onResult = (e) => setResult(e.detail);
    window.addEventListener('coin:result', onResult);
    return () => window.removeEventListener('coin:result', onResult);
  }, []);

  const line = result ? LINES[result.face][result.flips % LINES[result.face].length] : null;

  return (
    <section id="playground" className="relative overflow-hidden border-t border-line py-24 sm:py-32" aria-labelledby="play-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(232,182,76,0.12),transparent_55%)]" aria-hidden="true" />
      <div className="container-x relative flex flex-col items-center text-center">
        <p className="eyebrow" data-reveal>Playground</p>
        <h2 id="play-title" className="h-section mt-6" data-reveal>
          Flip for it<span className="text-gold">.</span>
        </h2>
        <p data-reveal className="mt-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-paper-dim">
          <MousePointer2 className="h-3.5 w-3.5 text-gold" /> Drag to spin · Tap to flip
        </p>

        <div data-coin-anchor="play" aria-hidden="true" className="pointer-events-none my-10 aspect-square w-[68vw] max-w-[320px]" />

        <div className="min-h-[7rem]" aria-live="polite">
          {result ? (
            <div key={result.flips} className="animate-slide-up">
              <p className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{line}</p>
              <p className="mt-2 font-mono text-xs text-paper-mute">
                {result.flips} {result.flips === 1 ? 'flip' : 'flips'} · it was {result.face}
              </p>
            </div>
          ) : (
            <p className="mx-auto max-w-md text-paper-dim">
              The coin has followed you all the way down. Heads or tails, the answer is the same: let's build something good.
            </p>
          )}
        </div>

        <a {...calendlyLinkProps} className="btn-gold mt-6">
          <span>Book a discovery call</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
