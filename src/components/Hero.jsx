import React from 'react';
import { ArrowRight, Download, Terminal as TerminalIcon, Sparkles, CheckCircle2 } from 'lucide-react';
import HeroCanvas from './HeroCanvas';

export default function Hero({ onOpenTerminal }) {
  const techPills = [
    { label: 'Python', color: 'text-accent-blue border-blue-500/20 bg-blue-500/5' },
    { label: 'FastAPI', color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' },
    { label: 'React.js', color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5' },
    { label: 'PostgreSQL', color: 'text-accent-blue border-blue-500/20 bg-blue-500/5' },
    { label: 'AI Agents / LangChain', color: 'text-accent-purple border-purple-500/20 bg-purple-500/5' },
    { label: 'OpenAI & Claude APIs', color: 'text-accent-purple border-purple-500/20 bg-purple-500/5' },
    { label: 'Docker & AWS', color: 'text-amber-400 border-amber-500/20 bg-amber-500/5' },
    { label: 'Computer Vision (YOLO)', color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' },
  ];

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Interactive geometric particle canvas background */}
      <HeroCanvas />

      {/* Radial Gradient glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-accent-blue/15 to-accent-purple/15 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-card border border-border-subtle mb-6 text-xs sm:text-sm font-medium text-text-secondary shadow-subtle-card animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Open to Full-Stack &amp; AI Engineer Roles</span>
          <span className="text-border-subtle">•</span>
          <span className="text-emerald-400 font-mono text-xs">Immediate Joiner</span>
        </div>

        {/* Main Name Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-text-secondary">
            BHAVY
          </span>{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-blue via-blue-400 to-accent-purple">
            NAYAK
          </span>
        </h1>

        {/* Title Subheading */}
        <p className="text-xl sm:text-2xl md:text-3xl font-medium text-white/90 max-w-3xl mx-auto mb-6 tracking-tight">
          Python Full-Stack Engineer <span className="text-accent-blue">&amp;</span> AI Automation Developer
        </p>

        {/* Value Proposition Description */}
        <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          I build production-ready backend systems, autonomous AI agents, and scalable web platforms.
          Proven commercial track record from building enterprise FastAPI architectures to taking an independent product (<span className="text-white font-medium">Fitness365</span>) from idea to sold software.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <a
            href="#projects"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-accent-blue text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-blue-600 transition-all duration-200 shadow-glow-blue group"
          >
            <span>View Featured Work</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-bg-card border border-border-subtle text-white font-semibold text-sm flex items-center justify-center gap-2 hover:border-accent-blue/50 hover:bg-bg-cardHover transition-all duration-200"
          >
            <Download className="w-4 h-4 text-accent-blue" />
            <span>Get in Touch &amp; Resume</span>
          </a>

          <button
            onClick={onOpenTerminal}
            className="hidden sm:flex items-center gap-2 px-4 py-3.5 rounded-xl bg-bg-card/50 border border-border-subtle text-text-muted hover:text-white hover:border-accent-purple/50 transition-all text-xs font-mono"
            title="Open Interactive Terminal"
          >
            <TerminalIcon className="w-4 h-4 text-accent-purple" />
            <span>Interactive CLI</span>
          </button>
        </div>

        {/* Live Tech Badges */}
        <div className="pt-4 border-t border-border-subtle/50">
          <p className="text-xs font-mono uppercase tracking-widest text-text-muted mb-4">
            Production Core Technologies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-4xl mx-auto">
            {techPills.map((pill) => (
              <span
                key={pill.label}
                className={`px-3 py-1 rounded-full text-xs font-mono border transition-all duration-200 hover:scale-105 cursor-default ${pill.color}`}
              >
                {pill.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
