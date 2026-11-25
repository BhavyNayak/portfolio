import React from 'react';
import { Server, BrainCircuit, Layout, CloudCog } from 'lucide-react';
import { skillsData } from '../data/skills';
import { SplitHeading } from './ui/Split';

const ICONS = { Server, BrainCircuit, Layout, CloudCog };

const ROW_A = ['Python', 'FastAPI', 'PostgreSQL', 'Django', 'Celery', 'Redis', 'SQLAlchemy', 'Pydantic'];
const ROW_B = ['LangChain', 'OpenAI', 'Claude', 'Gemini', 'RAG', 'YOLOv8', 'React', 'Docker', 'AWS'];

function Row({ items, reverse, speed }) {
  return (
    <div className="marquee-wrap overflow-hidden py-2" aria-hidden="true">
      <div className={`marquee ${reverse ? 'reverse' : ''}`} style={{ '--marquee-speed': speed }}>
        {[...items, ...items].map((t, i) => (
          <span key={i} className={`px-5 font-display text-[clamp(3rem,9vw,8rem)] font-semibold leading-none tracking-tightest ${i % 2 ? 'text-outline' : 'text-paper'}`}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

const onMove = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-x-clip border-t border-line py-28 sm:py-40" aria-labelledby="skills-title">
      <div className="container-x mb-14">
        <p className="eyebrow" data-reveal>Toolbox</p>
        <SplitHeading id="skills-title" text="The stack behind the work." accent={['stack']} className="h-section mt-6 max-w-4xl" />
      </div>

      <div className="-rotate-2 space-y-2 py-6">
        <Row items={ROW_A} speed="50s" />
        <Row items={ROW_B} reverse speed="56s" />
      </div>

      <div className="container-x mt-16 grid grid-cols-1 gap-4 md:grid-cols-2">
        {skillsData.map((cat) => {
          const Icon = ICONS[cat.iconName] || Server;
          return (
            <article key={cat.category} data-reveal onPointerMove={onMove} className="card spotlight group p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-semibold tracking-tight">{cat.category}</h3>
                <Icon className="h-6 w-6 text-gold transition-transform duration-500 group-hover:rotate-12" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-paper-dim">{cat.description}</p>
              <ul className="mt-6 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                {cat.all.map((s) => (
                  <li key={s.name} className="flex items-baseline justify-between gap-3 border-b border-line py-2.5 text-sm">
                    <span className={s.highlighted ? 'text-paper' : 'text-paper-dim'}>{s.name}</span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-paper-mute">{s.level}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
