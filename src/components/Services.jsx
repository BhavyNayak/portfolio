import React from 'react';
import { Layers, Bot, FileSpreadsheet, ScanEye, Cpu, Cloud, ArrowRight, MessageSquareCode } from 'lucide-react';
import { servicesData } from '../data/services';

const iconMap = {
  Layers,
  Bot,
  FileSpreadsheet,
  ScanEye,
  Cpu,
  Cloud,
};

export default function Services() {
  return (
    <section className="py-24 bg-bg-card/30 border-t border-border-subtle relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium mb-3">
            <MessageSquareCode className="w-3.5 h-3.5" />
            <span>Commercial &amp; Freelance Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            What I Can Build For You
          </h2>
          <p className="mt-3 text-text-secondary text-base sm:text-lg font-normal">
            Whether you need an MVP shipped from scratch, an AI agent connected to your existing database, or complex document generation automation.
          </p>
        </div>

        {/* 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {servicesData.map((service) => {
            const Icon = iconMap[service.iconName] || Layers;
            return (
              <div
                key={service.title}
                className="group p-6 sm:p-7 rounded-2xl bg-bg-card border border-border-subtle hover:border-accent-blue/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-subtle-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-bg-primary border border-border-subtle flex items-center justify-center text-accent-blue group-hover:bg-accent-blue group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-bg-primary text-text-secondary border border-border-subtle">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white tracking-tight mb-2.5 group-hover:text-accent-blue transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-6 font-normal">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-border-subtle">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted block mb-1">
                      Deliverables
                    </span>
                    <span className="text-xs text-text-secondary block font-medium">
                      {service.deliverables}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-bg-primary text-text-muted border border-border-subtle"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-bg-card via-bg-primary to-bg-card border border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="max-w-2xl">
            <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Have an engineering challenge or project in mind?
            </h4>
            <p className="text-sm text-text-secondary mt-1">
              I am available for full-time engineering roles, contract development, and technical consulting.
            </p>
          </div>

          <a
            href="#contact"
            className="px-6 py-3.5 rounded-xl bg-accent-blue text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-blue-600 transition-all shadow-glow-blue flex-shrink-0"
          >
            <span>Let's Discuss Requirements</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
