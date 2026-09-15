import React from 'react';
import { Award, ExternalLink, CheckCircle2, ShieldCheck } from 'lucide-react';
import { certificationsData } from '../data/certifications';

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-bg-card/20 border-t border-border-subtle relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-medium mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Credentials</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Licenses &amp; Certifications
            </h2>
            <p className="mt-3 text-text-secondary text-base sm:text-lg max-w-2xl font-normal">
              7 verified industry certifications spanning Generative AI, Machine Learning, Cloud Architecture (AWS), and Data Structures.
            </p>
          </div>

          <div className="text-xs font-mono text-text-muted">
            Total Verified Credentials: <span className="text-white font-bold">7 of 7</span>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert) => (
            <div
              key={cert.id}
              className="group p-6 rounded-2xl bg-bg-card border border-border-subtle hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-subtle-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-bg-primary text-text-secondary border border-border-subtle">
                    {cert.issuer}
                  </span>
                  <span className="text-xs font-mono text-text-muted">
                    {cert.issueDate}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white tracking-tight mb-3 group-hover:text-amber-400 transition-colors">
                  {cert.title}
                </h3>

                {/* Topics covered */}
                <div className="space-y-1.5 mb-6">
                  {cert.topics.map((topic, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-text-secondary font-mono">
                      <span className="w-1 h-1 rounded-full bg-amber-400/70"></span>
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
                <span className="text-[11px] font-mono text-text-muted truncate max-w-[150px]">
                  ID: {cert.credentialId}
                </span>

                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary group-hover:text-amber-400 transition-colors"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
