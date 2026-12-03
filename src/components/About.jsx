import React from 'react';
import { ScrollWords } from './ui/Split';
import { educationData } from '../data/experience';

const PILLARS = [
  { n: '01', title: 'Clean API & data architecture', desc: 'Scalable REST APIs with FastAPI & Django, normalised PostgreSQL schemas and sub-50ms indexed queries.' },
  { n: '02', title: 'Production AI integration', desc: 'LLMs grounded with LangChain and function calling, so models trigger real backend actions, not hallucinations.' },
  { n: '03', title: 'Concept to shipped software', desc: 'I take an idea, architect it, deploy it and deliver business value — Fitness365 was built and sold end to end.' },
  { n: '04', title: 'Automation workflows', desc: 'Programmatic PDF/PPT engines (PwC project, US tax automation) that remove manual operational bottlenecks.' },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-40">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="eyebrow" data-reveal>About</h2>
            <div
              data-coin-anchor="about"
              aria-hidden="true"
              className="pointer-events-none mt-16 hidden aspect-square w-[15vw] max-w-[220px] lg:block"
            />
          </div>
          <div className="lg:col-span-8">
            <ScrollWords
              className="font-display text-[clamp(1.9rem,4.2vw,3.9rem)] font-medium leading-[1.08] tracking-tight"
              accent={['Bhavy', 'reliable', 'AI', 'pay']}
              text="I'm Bhavy Nayak — an engineer who turns messy business problems into fast, reliable software. Backends that don't flinch, AI agents that actually do the work, and products people pay for."
            />

            <div className="mt-16 grid grid-cols-1 gap-8 text-paper-dim md:grid-cols-2" data-reveal>
              <p className="leading-relaxed">
                I'm a <strong className="font-medium text-paper">Python full-stack engineer</strong> based in Ahmedabad, India, with
                <strong className="font-medium text-paper"> 1.5+ years of production experience</strong> building backend systems with FastAPI,
                Django and PostgreSQL, modern React front-ends, and LLM agents and computer vision wired into real products.
              </p>
              <p className="leading-relaxed">
                At <strong className="font-medium text-paper">Edgesphere Innovation</strong> I built an autonomous US-tax AI agent on LangChain and GPT-4.
                At <strong className="font-medium text-paper">Warlock Technologies</strong> I shipped Django REST APIs for ERP logistics. And I founded{' '}
                <a href="https://www.kalkidynamics.com" target="_blank" rel="noopener" className="link-underline font-medium text-paper hover:text-gold">KalkiDynamics</a>, my AI, ERP/CRM and software company, where I built and sold{' '}
                <strong className="font-medium text-gold">Fitness365</strong> to a commercial gym. People sometimes search for me as <em>Bhavya Nayak</em> — same person, same code.
              </p>
            </div>

            <ul className="mt-16 grid grid-cols-1 border-t border-line sm:grid-cols-2">
              {PILLARS.map((p) => (
                <li key={p.n} data-reveal className="group border-b border-line py-7 sm:odd:pr-8 sm:even:border-l sm:even:pl-8">
                  <span className="font-mono text-xs text-gold">{p.n}</span>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-gold-light">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper-dim">{p.desc}</p>
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-12 flex flex-col justify-between gap-4 rounded-3xl border border-line bg-ink-800 p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">Education · {educationData.period}</p>
                <p className="mt-2 font-display text-xl font-semibold tracking-tight">{educationData.degree}</p>
                <p className="text-sm text-paper-dim">{educationData.institution}</p>
              </div>
              <p className="font-mono text-xs text-paper-dim sm:text-right">{educationData.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
