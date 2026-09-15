import React from 'react';
import { Briefcase, Calendar, MapPin, GraduationCap, CheckCircle2, Building2 } from 'lucide-react';
import { experienceData, educationData } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative border-t border-border-subtle">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-mono font-medium mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career History</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Work Experience
          </h2>
          <p className="mt-3 text-text-secondary text-base sm:text-lg font-normal">
            Building production systems, autonomous AI agents, and real business software.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l border-border-subtle ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {experienceData.map((exp, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Marker Node */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-bg-primary border-2 border-accent-blue group-hover:bg-accent-blue group-hover:scale-125 transition-all duration-300"></div>

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle hover:border-accent-blue/40 transition-all duration-300 hover:shadow-subtle-card">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <span className="text-sm font-bold text-accent-blue tracking-tight">
                      {exp.company}
                    </span>
                    <h3 className="text-xl font-extrabold text-white tracking-tight mt-0.5">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs font-mono text-text-muted">
                    <span className="text-white font-medium">{exp.period}</span>
                    <span>{exp.duration} • {exp.type}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-text-muted font-mono mb-4">
                  <MapPin className="w-3.5 h-3.5 text-text-secondary" />
                  <span>{exp.location}</span>
                </div>

                <p className="text-sm text-text-secondary leading-relaxed mb-6 font-normal">
                  {exp.description}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-2.5 mb-6">
                  {exp.highlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-blue mt-2 flex-shrink-0"></span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border-subtle">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-bg-primary border border-border-subtle text-text-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Education Block in Timeline */}
          <div className="relative group">
            {/* Timeline Marker Node */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-bg-primary border-2 border-accent-purple group-hover:bg-accent-purple group-hover:scale-125 transition-all duration-300"></div>

            <div className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle hover:border-accent-purple/40 transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div>
                  <span className="text-sm font-bold text-accent-purple tracking-tight flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" />
                    <span>{educationData.institution}</span>
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-tight mt-0.5">
                    {educationData.degree}
                  </h3>
                </div>

                <div className="text-xs font-mono text-text-muted sm:text-right">
                  <span className="text-white font-medium">{educationData.period}</span>
                  <div>{educationData.location}</div>
                </div>
              </div>

              <div className="space-y-1.5 mt-4 text-xs sm:text-sm text-text-secondary">
                {educationData.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-purple"></span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
