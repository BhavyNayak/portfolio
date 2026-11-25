import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from 'lucide-react';

export default function Terminal({ isOpen, onClose }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      type: 'output',
      text: 'Bhavy Nayak CLI v2.4.0 (x86_64-pc-linux-gnu)\nType "help" for a list of available commands.'
    }
  ]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ block: "nearest" });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmdStr) => {
    const trimmed = cmdStr.trim().toLowerCase();
    const newHistory = [...history, { type: 'command', text: cmdStr }];

    if (trimmed !== '') {
      setCommandHistory((prev) => [...prev, cmdStr]);
      setHistoryIndex(-1);
    }

    switch (trimmed) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: `Available commands:
  whoami         - Print biographical summary and engineering identity
  skills         - List production technologies & competencies
  projects       - Overview of shipped projects & enterprise systems
  fitness365     - Deep-dive into the commercial gym SaaS product sold
  architecture   - Summary of the production stack & SLA metrics
  contact        - Direct channels (Email, Phone, LinkedIn, GitHub)
  clear          - Clear the terminal screen
  exit           - Close this CLI session`
        });
        break;

      case 'whoami':
        newHistory.push({
          type: 'output',
          text: `Bhavy Nayak (He/Him)
Role:     Python Full-Stack Engineer & AI Automation Developer
Location: Ahmedabad, Gujarat, India (Open to Remote / On-site)
Status:   Immediate Joiner (Available for Full-Time, Contract, Consulting)
Bio:      ~1.5 years production experience building FastAPI/Django backend systems,
          integrating LLM agents with function calling, and deploying scalable AWS
          architectures. Independently built & commercially sold Fitness365.`
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'output',
          text: `Backend:    Python (Expert), FastAPI, Django, Django REST Framework, PostgreSQL, SQLAlchemy, Pydantic, Celery, Redis
AI & ML:    LangChain, OpenAI Function Calling, Claude API, FAISS Vector Index, RAG, YOLOv8, MediaPipe
Frontend:   React.js, React Native, JavaScript (ES6+), CustomTkinter, Tailwind CSS
Cloud:      AWS (EC2, S3, RDS, Lambda - Certified), Docker Compose, GitHub Actions CI/CD, Linux`
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'output',
          text: `Featured Production Projects:
  1. Fitness365       - Gym Operations SaaS (Independently Built & Sold to Gym Owner)
  2. AI Tax Agent     - US Tax Compliance Agent w/ LangChain + GPT-4 (Edgesphere Innovation)
  3. Velocity         - Jira-like Enterprise Project Management (FastAPI + React + PostgreSQL)
  4. PPT Engine       - Dynamic Slide Scaling & Coordinate Layout System (PwC Project Exp)
  5. Dinelytics       - AI Restaurant Analytics with Natural Language SQL Querying
  6. YOLO Vision      - High-FPS Real-Time Object Detection & Smart Virtual Board`
        });
        break;

      case 'fitness365':
        newHistory.push({
          type: 'output',
          text: `[CASE STUDY: FITNESS365]
Status:      COMMERCIALIZED & SOLD
Client:      Local Commercial Gym Owner
Tech Stack:  Python, CustomTkinter, PostgreSQL, SQLAlchemy
Solution:    End-to-end gym operations system handling member subscriptions, check-ins,
             trainer assignments, recurring billing, and automated revenue reports.
Key Outcome: Solved daily administrative chaos; successfully packaged and sold
             with on-premise migration and zero crash rate.`
        });
        break;

      case 'architecture':
        newHistory.push({
          type: 'output',
          text: `Production Architecture Topology:
  [Clients: React/Mobile/Desktop]
          │ (HTTPS / WebSockets)
          ▼
  [FastAPI Microservices + Pydantic v2] ─── (Celery Async Worker Queue)
          │
  ┌───────┴────────────────────────┐
  ▼                                ▼
[PostgreSQL Relational DB]   [FAISS Vector Store + OpenAI/Claude APIs]
          │                                │
          └───────────────┬────────────────┘
                          ▼
             [Docker + AWS EC2/RDS/S3]`
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          text: `Direct Contact Channels:
  Email:     nayakbhavy132@gmail.com / bhavynayak@outlook.com
  Phone:     +91 88662 38365
  LinkedIn:  https://linkedin.com/in/bhavynayak
  GitHub:    https://github.com/BhavyNayak
  Domain:    https://bhavynayak.in`
        });
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'exit':
      case 'quit':
        onClose();
        return;

      case '':
        break;

      default:
        newHistory.push({
          type: 'output',
          text: `command not found: ${trimmed}. Type "help" for a list of available commands.`
        });
        break;
    }

    setHistory(newHistory);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < commandHistory.length) {
          setHistoryIndex(nextIndex);
          setInput(commandHistory[nextIndex]);
        } else {
          setHistoryIndex(-1);
          setInput('');
        }
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 md:p-12" role="dialog" aria-modal="true" aria-label="Developer terminal">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Terminal Window */}
      <div className="relative w-full max-w-3xl h-[520px] bg-[#0c0c0c] border border-border-subtle rounded-xl shadow-2xl overflow-hidden z-10 flex flex-col font-mono text-xs sm:text-sm animate-slide-up">
        {/* Title Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#161616] border-b border-border-subtle select-none">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer hover:opacity-100" onClick={onClose}></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 cursor-pointer"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80 cursor-pointer"></span>
            <span className="text-text-muted text-xs ml-2">bhavy@bhavynayak:~</span>
          </div>

          <button
            onClick={onClose}
            className="text-text-muted hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal Body */}
        <div
          data-lenis-prevent
          className="flex-1 p-4 overflow-y-auto space-y-2 text-[#cccccc]"
          onClick={() => inputRef.current?.focus()}
        >
          {history.map((item, idx) => (
            <div key={idx} className="leading-relaxed">
              {item.type === 'command' ? (
                <div className="flex items-center gap-2 text-white">
                  <span className="text-accent-blue font-bold">bhavy@bhavynayak:~$</span>
                  <span>{item.text}</span>
                </div>
              ) : (
                <pre className="text-text-secondary whitespace-pre-wrap font-mono font-normal">
                  {item.text}
                </pre>
              )}
            </div>
          ))}

          {/* Active Input Line */}
          <div className="flex items-center gap-2 text-white pt-1">
            <span className="text-accent-blue font-bold flex-shrink-0">bhavy@bhavynayak:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none outline-none text-white font-mono p-0 focus:ring-0"
              autoFocus
              spellCheck="false"
            />
          </div>
          <div ref={terminalEndRef} />
        </div>

        {/* Terminal Footer Info */}
        <div className="px-4 py-2 bg-[#121212] border-t border-border-subtle/50 text-[11px] text-text-muted flex items-center justify-between">
          <span>Tip: Try typing <strong className="text-accent-blue">whoami</strong>, <strong className="text-emerald-400">fitness365</strong>, or <strong className="text-purple-400">projects</strong></span>
          <span>ESC to exit</span>
        </div>
      </div>
    </div>
  );
}
