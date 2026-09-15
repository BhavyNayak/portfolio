import React from 'react';
import { User, CheckCircle2, Target, Rocket, ShieldCheck } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      title: "Clean API & Data Architecture",
      desc: "Designing scalable REST APIs with FastAPI & Django, normalized PostgreSQL databases, and sub-50ms query indexing."
    },
    {
      title: "Production AI Integration",
      desc: "Grounding LLMs with LangChain and function calling so models trigger real backend database actions without hallucinations."
    },
    {
      title: "Concept to Shipped Software",
      desc: "The proven ability to take an idea, architect the code, deploy the software, and deliver business value (e.g. Fitness365)."
    },
    {
      title: "Automation Workflows",
      desc: "Engineered programmatic PDF/PPT engines (PwC experience, US tax automation) that eliminate manual operational bottlenecks."
    }
  ];

  return (
    <section id="about" className="py-24 relative border-t border-border-subtle">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-mono font-medium mb-3">
            <User className="w-3.5 h-3.5" />
            <span>Behind The Code</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            About Me
          </h2>
        </div>

        {/* Narrative Card */}
        <div className="glass-card rounded-2xl p-8 sm:p-10 border border-border-subtle shadow-subtle-card space-y-8">
          <div className="space-y-4 text-base sm:text-lg text-text-secondary leading-relaxed font-normal">
            <p>
              I am a <strong className="text-white font-semibold">Python Full-Stack Engineer</strong> based in Ahmedabad, Gujarat, with <strong className="text-white font-semibold">1.5+ years of production experience</strong> building backend systems (FastAPI, Django, PostgreSQL) and modern full-stack web platforms (React.js) — complemented by hands-on engineering integrating autonomous LLM agents and computer vision into real business products.
            </p>

            <p>
              My path into engineering is driven by shipping software that customers actually use:
            </p>

            <ul className="space-y-3 pl-2 sm:pl-4 text-sm sm:text-base border-l-2 border-accent-blue/40 my-4">
              <li className="text-text-secondary">
                <span className="text-white font-semibold">Product Builder:</span> Conceived, coded, and commercially sold my first software product (<strong className="text-emerald-400">Fitness365</strong>) directly to a local commercial gym owner.
              </li>
              <li className="text-text-secondary">
                <span className="text-white font-semibold">Enterprise AI Backend:</span> At <strong className="text-white">Edgesphere Innovation</strong>, built scalable production FastAPI backends, asynchronous Celery queues, and an autonomous US tax AI agent powered by LangChain and GPT-4 function calling.
              </li>
              <li className="text-text-secondary">
                <span className="text-white font-semibold">ERP Logistics:</span> At <strong className="text-white">Warlock Technologies</strong>, engineered Django REST Framework endpoints and backend data logic for enterprise supply chain operations.
              </li>
            </ul>

            <p className="text-white font-medium italic pt-2">
              "I write clean, maintainable code. I think about production reliability and SLAs. I ship."
            </p>
          </div>

          {/* 4 Pillars Grid */}
          <div className="pt-6 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, i) => (
              <div key={i} className="p-4 rounded-xl bg-bg-primary/80 border border-border-subtle">
                <h4 className="text-sm font-bold text-white mb-1.5 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent-blue flex-shrink-0" />
                  <span>{pillar.title}</span>
                </h4>
                <p className="text-xs text-text-secondary leading-relaxed font-normal">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Current Availability Callout */}
          <div className="p-5 rounded-xl bg-accent-blue/5 border border-accent-blue/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse flex-shrink-0"></span>
              <div className="text-xs sm:text-sm text-text-secondary font-mono">
                <strong className="text-white">Currently Open For:</strong> Python Backend, Full-Stack, and AI/ML Engineer roles (Remote or Ahmedabad). Immediate Joiner.
              </div>
            </div>

            <a
              href="#contact"
              className="px-4 py-2 rounded-lg bg-accent-blue text-white text-xs font-semibold hover:bg-blue-600 transition-colors flex-shrink-0"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
