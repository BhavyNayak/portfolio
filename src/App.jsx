import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Metrics from './components/Metrics';
import Projects from './components/Projects';
import ArchitectureViewer from './components/ArchitectureViewer';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Terminal from './components/Terminal';

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Toggle terminal on Ctrl+K or backtick ` when not typing in an input
      if (
        (e.ctrlKey && e.key.toLowerCase() === 'k') ||
        (e.key === '`' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName))
      ) {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary bg-grid-pattern selection:bg-accent-blue selection:text-white">
      {/* Navigation */}
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenTerminal={() => setTerminalOpen(true)} />
        <Metrics />
        <Projects />
        <ArchitectureViewer />
        <Skills />
        <Certifications />
        <Experience />
        <Services />
        <About />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Developer CLI Terminal */}
      <Terminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
    </div>
  );
}
