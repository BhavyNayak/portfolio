import React, { useState, useEffect, useRef } from 'react';
import { Briefcase, Layers, CheckCircle, Award } from 'lucide-react';

function Counter({ end, duration = 1200, suffix = '' }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTimestamp = null;
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(end);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  return (
    <span ref={counterRef}>
      {count}
      {suffix}
    </span>
  );
}

export default function Metrics() {
  const metrics = [
    {
      value: 1.5,
      suffix: '+',
      label: 'Years Production Exp',
      sublabel: 'FastAPI • Django • PostgreSQL • AWS',
      icon: Briefcase,
      accent: 'text-accent-blue',
      glow: 'group-hover:border-accent-blue/40',
      isDecimal: true,
    },
    {
      value: 8,
      suffix: '+',
      label: 'Production Systems',
      sublabel: 'Shipped Full-Stack & AI Agent Apps',
      icon: Layers,
      accent: 'text-accent-purple',
      glow: 'group-hover:border-accent-purple/40',
      isDecimal: false,
    },
    {
      value: 1,
      suffix: '',
      label: 'Software Product Sold',
      sublabel: 'Fitness365 Commercialized to Gym Owner',
      icon: CheckCircle,
      accent: 'text-emerald-400',
      glow: 'group-hover:border-emerald-500/40',
      highlightBadge: 'Key Differentiator',
      isDecimal: false,
    },
    {
      value: 7,
      suffix: '',
      label: 'Verified Certifications',
      sublabel: 'IBM • AWS • Johns Hopkins • UPenn',
      icon: Award,
      accent: 'text-amber-400',
      glow: 'group-hover:border-amber-500/40',
      isDecimal: false,
    },
  ];

  return (
    <section className="py-12 border-y border-border-subtle bg-bg-card/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div
                key={idx}
                className={`group relative p-6 rounded-2xl bg-bg-card border border-border-subtle ${metric.glow} transition-all duration-300 hover:-translate-y-1 hover:shadow-subtle-card flex flex-col justify-between`}
              >
                {metric.highlightBadge && (
                  <div className="absolute -top-3 right-5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-semibold tracking-wide uppercase">
                    {metric.highlightBadge}
                  </div>
                )}

                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-bg-primary border border-border-subtle flex items-center justify-center text-text-secondary group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono text-text-muted">0{idx + 1}</span>
                </div>

                <div>
                  <div className={`text-4xl sm:text-5xl font-extrabold tracking-tight mb-1 font-mono ${metric.accent}`}>
                    {metric.isDecimal ? (
                      <span>1.5+</span>
                    ) : (
                      <Counter end={metric.value} suffix={metric.suffix} />
                    )}
                  </div>
                  <div className="text-sm font-semibold text-white tracking-tight mb-1">
                    {metric.label}
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed font-mono">
                    {metric.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
