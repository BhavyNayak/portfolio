import React, { useState } from 'react';
import { Layers, Server, Database, Bot, Cloud, CheckCircle, ArrowRight, Activity, ShieldCheck, Zap } from 'lucide-react';

export default function ArchitectureViewer() {
  const [activeNode, setActiveNode] = useState('fastapi');

  const nodes = [
    {
      id: 'client',
      category: 'Client Layer',
      title: 'React & Mobile',
      icon: Layers,
      accent: 'blue',
      summary: 'Responsive Web & Mobile Frontends',
      tech: ['React.js', 'React Native', 'CustomTkinter', 'Tailwind CSS'],
      details: {
        role: 'Client Interfaces & Edge Telemetry',
        productionMetric: 'Sub-100ms UI latency, Optimistic updates',
        description: 'Single-page responsive web applications built with modern React component architecture, alongside React Native mobile workflows and standalone CustomTkinter desktop applications (Fitness365).',
        features: [
          'Optimistic UI state synchronization with backend data layers',
          'Clean modular hooks and reusable design token system',
          'Zero-latency desktop client distribution without bloated browser runtimes'
        ]
      }
    },
    {
      id: 'fastapi',
      category: 'API Gateway & Services',
      title: 'FastAPI Microservices',
      icon: Server,
      accent: 'emerald',
      summary: 'Asynchronous REST APIs & Task Queues',
      tech: ['FastAPI', 'Pydantic v2', 'Celery', 'Redis', 'JWT Auth'],
      details: {
        role: 'High-Concurrency Core API Engine',
        productionMetric: 'Sub-50ms API response time, 100% type-safety',
        description: 'Asynchronous Python backend powered by FastAPI and Pydantic v2 for rigorous payload schema enforcement, JWT authentication with role-based access control, and Celery background worker queues for decoupled batch operations.',
        features: [
          'Pydantic v2 strict typing eliminating runtime deserialization errors',
          'Celery worker pools handling heavy document parsing and AI vectorization',
          'Structured error logging and middleware rate-limiting protecting endpoints'
        ]
      }
    },
    {
      id: 'database',
      category: 'Data & Persistence',
      title: 'PostgreSQL & Vectors',
      icon: Database,
      accent: 'cyan',
      summary: 'Relational DB & FAISS Vector Indexing',
      tech: ['PostgreSQL', 'SQLAlchemy 2.0', 'FAISS', 'Alembic'],
      details: {
        role: 'Relational & Semantic Knowledge Storage',
        productionMetric: 'Zero downtime transactions, <15ms indexed lookups',
        description: 'Normalized PostgreSQL relational database engine for business-critical ACID transactions, paired with FAISS dense vector indexing for fast semantic retrieval in document intelligence pipelines.',
        features: [
          'Composite indexing and query plan optimization for heavy reporting',
          'FAISS vector store for high-throughput cosine similarity search',
          'Safe database migrations with Alembic and connection pooling'
        ]
      }
    },
    {
      id: 'ai-agents',
      category: 'AI Reasoning Layer',
      title: 'AI Agents & LLMs',
      icon: Bot,
      accent: 'purple',
      summary: 'LangChain & Function Calling',
      tech: ['LangChain', 'OpenAI GPT-4', 'Claude API', 'Gemini API', 'YOLOv8'],
      details: {
        role: 'Intelligent Autonomous Workflow Execution',
        productionMetric: '50+ Benchmark test cases, 98.5% extraction accuracy',
        description: 'Deterministic AI agents that connect natural language reasoning directly to backend REST endpoints via structured JSON function calling. Built for US tax document ingestion, ledger generation, and edge vision.',
        features: [
          'Multi-step LangChain chains with fallback model routing',
          'Automated evaluation benchmark monitoring accuracy and hallucination rates',
          'Real-time edge computer vision (YOLOv8 & MediaPipe) running at 45+ FPS'
        ]
      }
    },
    {
      id: 'devops',
      category: 'Cloud & Infrastructure',
      title: 'AWS & Docker CI/CD',
      icon: Cloud,
      accent: 'amber',
      summary: 'Containerized Deployment & Cloud',
      tech: ['AWS EC2', 'AWS RDS', 'AWS S3', 'Docker', 'GitHub Actions'],
      details: {
        role: 'Production Deployment & Continuous Delivery',
        productionMetric: 'Automated test-to-deploy pipeline, 99.9% uptime',
        description: 'Full containerization with Docker Compose for environment parity, automated testing and linting pipelines via GitHub Actions, and scalable hosting across AWS cloud services (EC2 compute, RDS managed PostgreSQL, S3 document storage).',
        features: [
          'Docker multi-stage builds minimizing production image footprint',
          'Automated GitHub Actions CI/CD deploying on push to main branch',
          'AWS IAM least-privilege security policies and VPC isolation'
        ]
      }
    }
  ];

  const current = nodes.find((n) => n.id === activeNode) || nodes[1];

  return (
    <section id="architecture" className="py-24 bg-bg-primary relative overflow-hidden border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-purple/10 border border-accent-purple/20 text-accent-purple text-xs font-mono font-medium mb-3">
            <Activity className="w-3.5 h-3.5" />
            <span>Interactive Systems Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            How I Architect Production Systems
          </h2>
          <p className="mt-3 text-text-secondary text-base sm:text-lg font-normal">
            Click or tap any architecture tier below to inspect data flows, tech decisions, and production SLAs.
          </p>
        </div>

        {/* Interactive Architecture Flow Graph */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {nodes.map((node) => {
            const Icon = node.icon;
            const isSelected = activeNode === node.id;
            return (
              <button
                key={node.id}
                onClick={() => setActiveNode(node.id)}
                className={`relative p-4 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-bg-card border-accent-blue shadow-glow-blue scale-[1.02]'
                    : 'bg-bg-card/60 border-border-subtle hover:border-border-hover hover:bg-bg-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected ? 'bg-accent-blue text-white' : 'bg-bg-primary text-text-secondary'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse"></span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-text-muted uppercase block">
                    {node.category}
                  </span>
                  <h4 className="text-sm font-bold text-white tracking-tight mt-0.5">
                    {node.title}
                  </h4>
                </div>

                <div className="mt-3 pt-2 border-t border-border-subtle/50 text-[11px] font-mono text-text-secondary truncate">
                  {node.tech[0]} • {node.tech[1]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Node Detail Card */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-border-subtle shadow-subtle-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Role & Overview */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-blue/10 text-accent-blue border border-accent-blue/20">
                  {current.category}
                </span>
                <span className="text-xs font-mono text-text-muted">
                  Active Inspection: <strong className="text-white">{current.title}</strong>
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-white tracking-tight">
                {current.details.role}
              </h3>

              <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
                {current.details.description}
              </p>

              {/* Key Features / Architectural Highlights */}
              <div className="pt-2">
                <h5 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-2.5">
                  Architectural Pillars
                </h5>
                <ul className="space-y-2">
                  {current.details.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary">
                      <CheckCircle className="w-4 h-4 text-accent-blue flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Production Metrics & Stack */}
            <div className="lg:col-span-5 space-y-4 bg-bg-primary/70 p-6 rounded-xl border border-border-subtle">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-text-muted block mb-1">
                  Observed Production Metric
                </span>
                <div className="p-3 rounded-lg bg-bg-card border border-border-subtle flex items-center gap-2.5 text-xs font-mono text-emerald-400">
                  <Zap className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span className="font-semibold">{current.details.productionMetric}</span>
                </div>
              </div>

              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-text-muted block mb-2">
                  Technology Components
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {current.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-bg-card border border-border-subtle text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 text-[11px] font-mono text-text-muted">
                System Status: <span className="text-emerald-400">● 100% Production Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
