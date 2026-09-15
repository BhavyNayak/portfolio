import React from 'react';
import { Server, Layout, BrainCircuit, CloudCog, Sparkles, CheckCircle2 } from 'lucide-react';
import { skillsData } from '../data/skills';

const iconMap = {
  Server: Server,
  BrainCircuit: BrainCircuit,
  Layout: Layout,
  CloudCog: CloudCog,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-mono font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Skills &amp; Technology Stack
          </h2>
          <p className="mt-3 text-text-secondary text-base sm:text-lg font-normal">
            Organized across the full engineering lifecycle: backend APIs, AI reasoning models, responsive interfaces, and cloud DevOps.
          </p>
        </div>

        {/* 4 Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((category) => {
            const Icon = iconMap[category.iconName] || Server;
            return (
              <div
                key={category.category}
                className="group p-6 rounded-2xl bg-bg-card border border-border-subtle hover:border-accent-blue/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-subtle-card flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-bg-primary border border-border-subtle flex items-center justify-center text-accent-blue group-hover:bg-accent-blue group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-lg text-white tracking-tight">
                      {category.category}
                    </h3>
                  </div>

                  <p className="text-xs text-text-secondary leading-relaxed mb-6 font-normal">
                    {category.description}
                  </p>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {category.all.map((skill) => (
                      <span
                        key={skill.name}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all duration-200 cursor-default ${
                          skill.highlighted
                            ? 'bg-accent-blue/10 text-accent-blue border border-accent-blue/30 font-medium'
                            : 'bg-bg-primary text-text-secondary border border-border-subtle hover:text-white hover:border-border-hover'
                        }`}
                        title={`${skill.name} — ${skill.level}`}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Status */}
                <div className="pt-4 border-t border-border-subtle/60 flex items-center justify-between text-[11px] font-mono text-text-muted">
                  <span>Core Focus</span>
                  <span className="text-emerald-400 flex items-center gap-1 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Production Tested
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
