import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { projectsData } from '../data/projects';
import { SplitHeading } from './ui/Split';
import { calendlyLinkProps } from '../lib/calendly';
import { ACCENTS } from '../lib/site';
import { gsap } from '../lib/motion';

const ProjectModal = lazy(() => import('./ProjectModal'));

/** Lightweight generative artwork per project — pure SVG, no image weight. */
function Art({ index, color }) {
  const variant = index % 3;
  return (
    <svg viewBox="0 0 400 260" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id={`g${index}`} cx="70%" cy="30%" r="80%">
          <stop offset="0%" stopColor={color} stopOpacity="0.55" />
          <stop offset="60%" stopColor={color} stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0a0a0b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#g${index})`} />
      {variant === 0 &&
        Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx="290" cy="90" r={20 + i * 24} fill="none" stroke={color} strokeOpacity={0.5 - i * 0.05} strokeWidth="1" />
        ))}
      {variant === 1 &&
        Array.from({ length: 14 }, (_, i) => (
          <rect key={i} x={40 + i * 24} y={220 - ((i * 37) % 140) - 30} width="12" height={((i * 37) % 140) + 30} rx="3" fill={color} fillOpacity={0.15 + (i % 4) * 0.12} />
        ))}
      {variant === 2 &&
        Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M0 ${40 + i * 18} C 120 ${i * 18}, 260 ${120 + i * 10}, 400 ${30 + i * 16}`} fill="none" stroke={color} strokeOpacity={0.12 + i * 0.03} />
        ))}
    </svg>
  );
}

function ProjectCard({ project, index, onOpen }) {
  const color = ACCENTS[project.badgeColor] || ACCENTS.amber;
  return (
    <article
      data-reveal
      className="work-card group relative flex w-full shrink-0 flex-col overflow-hidden rounded-[28px] border border-line bg-ink-800 transition-colors duration-500 hover:border-paper/20 lg:h-[min(72vh,640px)] lg:w-[min(42vw,560px)]"
      style={{ '--accent': color }}
    >
      <div className="relative h-56 overflow-hidden sm:h-64 lg:h-[46%]">
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-expo group-hover:scale-110">
          <Art index={index} color={color} />
        </div>
        <span className="absolute left-6 top-5 font-mono text-xs text-paper-dim">{String(index + 1).padStart(2, '0')} / {String(projectsData.length).padStart(2, '0')}</span>
        <span className="absolute bottom-5 left-6 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider" style={{ color, borderColor: `${color}55`, background: '#0a0a0bd9' }}>
          {project.badge}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute">
          {project.category} · {project.timeline.split('(')[0].trim()}
        </p>
        <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{project.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-paper-dim">{project.shortDesc}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>
        <button
          onClick={() => onOpen(project)}
          className="mt-auto flex items-center justify-between pt-6 text-sm font-medium after:absolute after:inset-0 after:content-['']"
          aria-label={`Read case study: ${project.title}`}
        >
          <span className="link-underline">Read case study</span>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-90 group-hover:border-transparent group-hover:bg-[var(--accent)] group-hover:text-ink">
            <Plus className="h-4 w-4" />
          </span>
        </button>
      </div>
    </article>
  );
}

export default function Work() {
  const [active, setActive] = useState(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          refreshPriority: 10, // measure first: every trigger below depends on this pin's spacing
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
          },
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="work" className="relative" aria-labelledby="work-title">
      <div className="container-x flex flex-col justify-between gap-8 pb-12 pt-24 sm:pt-32 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow" data-reveal>Selected work</p>
          <SplitHeading id="work-title" as="h2" text="Shipped, sold & running in production." accent={['sold']} className="h-section mt-6 max-w-4xl" />
        </div>
        <div className="flex items-end gap-6">
          <p data-reveal className="max-w-xs text-sm leading-relaxed text-paper-dim">
            Six systems across SaaS, AI agents, document automation and computer vision. Tap any card for the full case study.
          </p>
          <div data-coin-anchor="work" aria-hidden="true" className="pointer-events-none hidden aspect-square w-[9vw] max-w-[130px] shrink-0 lg:block" />
        </div>
      </div>

      <div ref={pinRef} className="relative lg:flex lg:h-screen lg:items-center lg:overflow-hidden">
        <div ref={trackRef} className="container-x flex flex-col gap-6 lg:w-max lg:max-w-none lg:flex-row lg:pr-[8vw]">
          {projectsData.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={setActive} />
          ))}
          <div data-reveal className="work-card flex w-full shrink-0 flex-col justify-between rounded-[28px] bg-gold p-8 text-ink lg:h-[min(72vh,640px)] lg:w-[min(34vw,440px)]">
            <p className="font-mono text-xs uppercase tracking-[0.2em]">Next project</p>
            <div>
              <p className="font-display text-4xl font-semibold leading-[0.95] tracking-tightest sm:text-5xl">Yours could be here.</p>
              <p className="mt-4 text-sm text-ink/70">A 30-minute discovery call to scope your product, AI workflow or backend.</p>
              <a {...calendlyLinkProps} className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-transform hover:scale-105">
                Book a discovery call <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 hidden h-px w-[min(40vw,480px)] -translate-x-1/2 bg-line lg:block" aria-hidden="true">
          <div ref={barRef} className="h-full origin-left bg-gold will-change-transform" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>

      {active && (
        <Suspense fallback={null}>
          <ProjectModal project={active} onClose={() => setActive(null)} />
        </Suspense>
      )}
    </section>
  );
}
