import React, { useEffect, useRef } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';
import { lockScroll } from '../lib/motion';
import { ACCENTS } from '../lib/site';

function Block({ title, items, color }) {
  if (!items?.length) return null;
  return (
    <div>
      <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 text-sm leading-relaxed text-paper-dim sm:text-[15px]">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const color = ACCENTS[project.badgeColor] || ACCENTS.amber;

  useEffect(() => {
    const prev = document.activeElement;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    lockScroll(true);
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      lockScroll(false);
      prev?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="pm-title">
      <div className="absolute inset-0 animate-fade-in bg-black/75 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        data-lenis-prevent
        className="relative max-h-[92svh] w-full max-w-3xl animate-slide-up overflow-y-auto overscroll-contain rounded-t-[28px] border border-line bg-ink-800 sm:rounded-[28px]"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-ink-800/95 p-6 backdrop-blur sm:p-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color }}>
              {project.category} · {project.badge}
            </p>
            <h2 id="pm-title" className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
              {project.title}
            </h2>
            <p className="mt-1 font-mono text-xs text-paper-mute">{project.timeline}</p>
          </div>
          <button ref={closeRef} onClick={onClose} aria-label="Close case study" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-colors hover:border-paper/40">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-10 p-6 sm:p-8">
          {project.metrics && (
            <p className="rounded-2xl border border-line bg-ink p-4 font-mono text-xs leading-relaxed sm:text-sm" style={{ color }}>
              {project.metrics}
            </p>
          )}
          <p className="text-base leading-relaxed text-paper-dim sm:text-lg">{project.overview}</p>
          <Block title="What I built" items={project.whatIBuilt} color={color} />
          <Block title="Technical highlights" items={project.technicalHighlights} color={color} />
          <Block title="Takeaways" items={project.keyLearnings} color={color} />
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">Stack</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <li key={t} className="chip">{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line p-6 sm:p-8">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost !py-2.5">
              <GithubIcon className="h-4 w-4" /> <span>GitHub</span>
            </a>
          )}
          {project.liveDemo && (
            <a href={project.liveDemo} target="_blank" rel="noreferrer" className="btn-gold !py-2.5">
              <span>Live demo</span> <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
