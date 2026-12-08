import React, { useEffect, useRef } from 'react';
import { Server, BrainCircuit, Layout, CloudCog } from 'lucide-react';
import { skillsData } from '../data/skills';
import { SplitHeading } from './ui/Split';
import { gsap, isFinePointer, prefersReducedMotion } from '../lib/motion';

const ICONS = { Server, BrainCircuit, Layout, CloudCog };

const ROW_A = ['Python', 'FastAPI', 'PostgreSQL', 'Django', 'Celery', 'Redis', 'SQLAlchemy', 'Pydantic'];
const ROW_B = ['LangChain', 'OpenAI', 'Claude', 'Gemini', 'RAG', 'YOLOv8', 'React', 'Docker', 'AWS'];

const LEVEL_WIDTH = {
  'Core / Expert': 100, Expert: 95, Production: 88, 'Production (PwC)': 88, Certified: 82, Advanced: 80, Proficient: 68,
};

function Row({ items, className }) {
  return (
    <div className={`skill-row flex w-max ${className}`} aria-hidden="true">
      {[...items, ...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center gap-[3vw] px-[1.5vw] font-display text-[clamp(3rem,9vw,8rem)] font-semibold leading-none tracking-tightest">
          <span className={i % 2 ? 'text-outline' : 'text-paper'}>{t}</span>
          <span className="text-[0.35em] text-gold">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // Rows slide in opposite directions, driven by scroll
      const rows = { trigger: '.skill-rows', start: 'top bottom', end: 'bottom top', scrub: 0.6 };
      gsap.fromTo('.skill-row-a', { xPercent: 0 }, { xPercent: -28, ease: 'none', scrollTrigger: rows });
      gsap.fromTo('.skill-row-b', { xPercent: -28 }, { xPercent: 0, ease: 'none', scrollTrigger: { ...rows } });

      // Cards rise in with a 3D tilt, then their skill lines + level bars cascade
      gsap.utils.toArray('.skill-card').forEach((card, i) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 88%', once: true } });
        tl.from(card, { y: 90, rotateX: -18, opacity: 0, transformPerspective: 1200, transformOrigin: '50% 100%', duration: 1.2, ease: 'expo.out', delay: (i % 2) * 0.12, clearProps: 'transform,opacity' })
          .from(card.querySelectorAll('.skill-item'), { x: -16, opacity: 0, duration: 0.6, stagger: 0.04, ease: 'power3.out' }, '-=0.8')
          .from(card.querySelectorAll('.skill-bar'), { scaleX: 0, duration: 0.9, stagger: 0.04, ease: 'expo.out' }, '<');
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  // Hover: spotlight + gentle 3D tilt (applied to the inner layer, so it never fights GSAP)
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    if (isFinePointer() && !prefersReducedMotion()) {
      el.style.setProperty('--ry', `${((x / r.width) - 0.5) * 6}deg`);
      el.style.setProperty('--rx', `${-((y / r.height) - 0.5) * 6}deg`);
    }
  };
  const onLeave = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <section id="skills" ref={ref} className="relative overflow-x-clip border-t border-line py-28 sm:py-40" aria-labelledby="skills-title">
      <div className="container-x mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="eyebrow" data-reveal>Toolbox</p>
          <SplitHeading id="skills-title" text="The stack behind the work." accent={['stack']} className="h-section mt-6 max-w-4xl" />
        </div>
        <p data-reveal className="max-w-xs text-sm leading-relaxed text-paper-dim">
          40+ tools used in production, from API design and data modelling to LLM agents, vision and cloud delivery.
        </p>
      </div>

      <div className="skill-rows -rotate-2 space-y-3 py-6">
        <Row items={ROW_A} className="skill-row-a" />
        <Row items={ROW_B} className="skill-row-b" />
      </div>

      <div className="container-x mt-16 grid grid-cols-1 gap-4 md:grid-cols-2" style={{ perspective: '1400px' }}>
        {skillsData.map((cat) => {
          const Icon = ICONS[cat.iconName] || Server;
          return (
            <article key={cat.category} className="skill-card" onPointerMove={onMove} onPointerLeave={onLeave}>
              <div
                className="card spotlight group h-full p-6 transition-transform duration-500 ease-expo sm:p-8"
                style={{ transform: 'rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))' }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{cat.category}</h3>
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line text-gold transition-all duration-500 group-hover:rotate-12 group-hover:border-gold/40 group-hover:bg-gold/10">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-paper-dim">{cat.description}</p>
                <ul className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                  {cat.all.map((s) => (
                    <li key={s.name} className="skill-item border-b border-line py-2.5">
                      <div className="flex items-baseline justify-between gap-3 text-sm">
                        <span className={s.highlighted ? 'text-paper' : 'text-paper-dim'}>{s.name}</span>
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-paper-mute">{s.level}</span>
                      </div>
                      <div className="mt-2 h-px w-full bg-line" aria-hidden="true">
                        <div
                          className="skill-bar h-px origin-left bg-gradient-to-r from-gold-deep via-gold to-gold-light"
                          style={{ width: `${LEVEL_WIDTH[s.level] ?? 75}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
