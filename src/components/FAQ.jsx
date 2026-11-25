import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { SplitHeading } from './ui/Split';
import { SITE } from '../lib/site';

export const FAQS = [
  {
    q: 'Who is Bhavy Nayak?',
    a: 'Bhavy Nayak (sometimes spelled Bhavya Nayak) is a Python full-stack engineer and AI automation developer from Ahmedabad, Gujarat, India. He builds FastAPI and Django backends, React front-ends, PostgreSQL data layers and LLM-powered agents, and runs this site, bhavynayak.in.',
  },
  {
    q: 'What does Bhavy Nayak build?',
    a: 'Production web apps and SaaS platforms, autonomous AI agents with LangChain and OpenAI/Claude function calling, RAG pipelines, document automation engines (PDF/PPT), computer vision systems with YOLO and MediaPipe, and cloud deployments on AWS with Docker and CI/CD.',
  },
  {
    q: 'Is Bhavy available for freelance projects or full-time roles?',
    a: 'Yes. Bhavy is open to freelance and contract projects, consulting, and full-time Python backend, full-stack or AI engineer roles, remote worldwide or on-site in Ahmedabad.',
  },
  {
    q: 'How can I book a call with Bhavy Nayak?',
    a: `Use the "Book a discovery call" button anywhere on this page to pick a slot on Calendly, or email ${SITE.email}. Replies usually arrive within 24 hours.`,
  },
  {
    q: 'Where can I find Bhavy Nayak online?',
    a: 'On LinkedIn (linkedin.com/in/bhavynayak), GitHub (github.com/BhavyNayak), Contra (contra.com/bhavy_nayak_steq0ui7) and here at bhavynayak.in.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative border-t border-line py-28 sm:py-40" aria-labelledby="faq-title">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow" data-reveal>FAQ</p>
          <SplitHeading id="faq-title" text="Good questions." className="h-section mt-6" />
        </div>
        <ul className="border-t border-line lg:col-span-7">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} data-reveal data-open={isOpen} className="faq-item border-b border-line">
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    id={`faq-q-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl font-medium tracking-tight sm:text-2xl"
                  >
                    {f.q}
                    <Plus className={`h-5 w-5 shrink-0 text-gold transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`} />
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq-body">
                  <div>
                    <p className="pb-6 pr-10 leading-relaxed text-paper-dim">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
