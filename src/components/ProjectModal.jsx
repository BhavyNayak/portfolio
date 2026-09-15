import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, Cpu, BookOpen, Clock, BarChart3 } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-bg-card border border-border-subtle rounded-2xl shadow-2xl z-10 animate-slide-up flex flex-col">
        {/* Modal Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between p-6 bg-bg-card/95 backdrop-blur-md border-b border-border-subtle">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-accent-blue/10 text-accent-blue border border-accent-blue/20">
                {project.category}
              </span>
              {project.badge && (
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold ${
                  project.badgeColor === 'emerald'
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : project.badgeColor === 'purple'
                    ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                    : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                }`}>
                  {project.badge}
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {project.title}
            </h2>
            <div className="flex items-center gap-2 mt-1 text-xs text-text-muted font-mono">
              <Clock className="w-3.5 h-3.5" />
              <span>{project.timeline}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-text-muted hover:text-white rounded-lg bg-bg-primary hover:bg-bg-cardHover border border-border-subtle transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 text-sm">
          {/* Metrics Callout */}
          {project.metrics && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-bg-primary/80 border border-border-subtle">
              <BarChart3 className="w-5 h-5 text-accent-blue flex-shrink-0" />
              <div className="text-xs sm:text-sm font-mono text-white/90">
                <span className="text-text-muted">Outcome &amp; SLA: </span>
                <span className="text-emerald-400 font-semibold">{project.metrics}</span>
              </div>
            </div>
          )}

          {/* Overview */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
              System Overview
            </h3>
            <p className="text-text-secondary leading-relaxed text-sm sm:text-base font-normal">
              {project.overview}
            </p>
          </div>

          {/* What I Built */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-accent-blue" />
              <span>What I Architected &amp; Built</span>
            </h3>
            <ul className="space-y-2.5">
              {project.whatIBuilt.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-text-secondary">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-blue mt-2 flex-shrink-0"></span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Highlights */}
          {project.technicalHighlights && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-accent-purple" />
                <span>Technical Highlights &amp; Architecture</span>
              </h3>
              <ul className="space-y-2.5">
                {project.technicalHighlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-purple mt-2 flex-shrink-0"></span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies Used */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-3">
              Technologies &amp; Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-bg-primary border border-border-subtle text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Key Learnings */}
          {project.keyLearnings && (
            <div className="p-4 rounded-xl bg-bg-primary/50 border border-border-subtle">
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>Engineering Takeaways</span>
              </h3>
              <ul className="space-y-2">
                {project.keyLearnings.map((learning, i) => (
                  <li key={i} className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    • {learning}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Modal Footer / CTAs */}
        <div className="p-6 bg-bg-card/95 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-text-muted font-mono">
            ID: <span className="text-text-secondary">{project.id}</span>
          </div>

          <div className="flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white bg-bg-primary hover:bg-bg-cardHover border border-border-subtle transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View GitHub</span>
              </a>
            )}

            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white bg-accent-blue hover:bg-blue-600 transition-all shadow-glow-blue"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-text-secondary hover:text-white bg-bg-primary border border-border-subtle hover:bg-white/5 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
