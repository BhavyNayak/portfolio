import React, { useState } from 'react';
import { ArrowRight, Sparkles, ExternalLink, Code2, CheckCircle2 } from 'lucide-react';
import { projectsData, projectCategories } from '../data/projects';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category.toLowerCase().includes(activeCategory.toLowerCase()) || p.tags.some(t => t.toLowerCase().includes(activeCategory.toLowerCase())));

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-mono font-medium mb-3">
              <Code2 className="w-3.5 h-3.5" />
              <span>Featured Engineering</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Production Projects &amp; Systems
            </h2>
            <p className="mt-3 text-text-secondary text-base sm:text-lg max-w-2xl font-normal">
              Real commercial applications, autonomous AI agents, enterprise document engines, and full-stack software built for production reliability.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {projectCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 ${
                  activeCategory === category
                    ? 'bg-white text-bg-primary font-bold shadow-md'
                    : 'bg-bg-card border border-border-subtle text-text-secondary hover:text-white hover:border-border-hover'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-bg-card border border-border-subtle hover:border-accent-blue/40 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-subtle-card cursor-pointer"
            >
              {/* Card Top */}
              <div>
                {/* Badges */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono text-text-muted">
                    {project.category}
                  </span>

                  {project.badge && (
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold tracking-wide ${
                        project.badgeColor === 'emerald'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : project.badgeColor === 'purple'
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                          : project.badgeColor === 'amber'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      }`}
                    >
                      {project.badge}
                    </span>
                  )}
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-bold text-white tracking-tight mb-2.5 group-hover:text-accent-blue transition-colors">
                  {project.title}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-text-secondary leading-relaxed mb-6 font-normal">
                  {project.shortDesc}
                </p>
              </div>

              {/* Card Bottom */}
              <div>
                {/* Metrics Callout */}
                {project.metrics && (
                  <div className="p-2.5 rounded-lg bg-bg-primary/80 border border-border-subtle mb-4">
                    <span className="text-[11px] font-mono text-emerald-400 font-medium block truncate">
                      ⚡ {project.metrics}
                    </span>
                  </div>
                )}

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-bg-primary text-text-secondary border border-border-subtle"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="px-2 py-1 rounded-md text-[11px] font-mono bg-bg-primary text-text-muted border border-border-subtle">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>

                {/* Action Link */}
                <div className="pt-4 border-t border-border-subtle flex items-center justify-between text-xs font-semibold text-text-secondary group-hover:text-accent-blue transition-colors">
                  <span className="flex items-center gap-1">
                    <span>Inspect System Architecture</span>
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
