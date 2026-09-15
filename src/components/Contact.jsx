import React, { useState } from 'react';
import { Mail, Phone, Send, Copy, Check, MessageSquare, ArrowUpRight, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Contact() {
  const [copied, setCopied] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    // Simulate API dispatch with rapid feedback
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const mailtoHref = `mailto:nayakbhavy132@gmail.com?cc=bhavynayak@outlook.com&subject=${encodeURIComponent(
    formState.subject || 'Opportunity / Project Inquiry for Bhavy Nayak'
  )}&body=${encodeURIComponent(
    `Hi Bhavy,\n\nName: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
  )}`;

  return (
    <section id="contact" className="py-24 bg-bg-card/20 border-t border-border-subtle relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-mono font-medium mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Initiate Collaboration</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Let's Build Something Together
          </h2>
          <p className="mt-3 text-text-secondary text-base sm:text-lg font-normal">
            Whether you have a full-time engineering opening, an autonomous AI agent to deploy, or a backend system to architect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Info & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle shadow-subtle-card space-y-6">
              <h3 className="text-xl font-bold text-white tracking-tight">
                Direct Contact Channels
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed font-normal">
                I am an immediate joiner based in Ahmedabad, open for global remote roles and on-site opportunities. I typically respond within 24 hours.
              </p>

              <div className="space-y-3">
                {/* Primary Email */}
                <div className="p-3.5 rounded-xl bg-bg-primary border border-border-subtle flex items-center justify-between gap-3 group">
                  <div className="flex items-center gap-3 truncate">
                    <Mail className="w-4 h-4 text-accent-blue flex-shrink-0" />
                    <div className="truncate">
                      <span className="text-[10px] font-mono text-text-muted block">Primary Email</span>
                      <a
                        href="mailto:nayakbhavy132@gmail.com"
                        className="text-xs sm:text-sm font-mono text-white hover:text-accent-blue truncate block"
                      >
                        nayakbhavy132@gmail.com
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy('nayakbhavy132@gmail.com', 'email1')}
                    className="p-2 text-text-muted hover:text-white rounded-lg bg-bg-card border border-border-subtle hover:border-accent-blue transition-colors flex-shrink-0"
                    title="Copy email"
                  >
                    {copied === 'email1' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Secondary Outlook Email */}
                <div className="p-3.5 rounded-xl bg-bg-primary border border-border-subtle flex items-center justify-between gap-3 group">
                  <div className="flex items-center gap-3 truncate">
                    <Mail className="w-4 h-4 text-accent-purple flex-shrink-0" />
                    <div className="truncate">
                      <span className="text-[10px] font-mono text-text-muted block">Secondary / Domain</span>
                      <a
                        href="mailto:bhavynayak@outlook.com"
                        className="text-xs sm:text-sm font-mono text-white hover:text-accent-purple truncate block"
                      >
                        bhavynayak@outlook.com
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy('bhavynayak@outlook.com', 'email2')}
                    className="p-2 text-text-muted hover:text-white rounded-lg bg-bg-card border border-border-subtle hover:border-accent-purple transition-colors flex-shrink-0"
                    title="Copy email"
                  >
                    {copied === 'email2' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone */}
                <div className="p-3.5 rounded-xl bg-bg-primary border border-border-subtle flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <div>
                      <span className="text-[10px] font-mono text-text-muted block">Direct Phone</span>
                      <a
                        href="tel:+918866238365"
                        className="text-xs sm:text-sm font-mono text-white hover:text-emerald-400 block"
                      >
                        +91 88662 38365
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy('+918866238365', 'phone')}
                    className="p-2 text-text-muted hover:text-white rounded-lg bg-bg-card border border-border-subtle hover:border-emerald-400 transition-colors flex-shrink-0"
                    title="Copy phone"
                  >
                    {copied === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Social / Profiles */}
              <div className="pt-4 border-t border-border-subtle">
                <span className="text-xs font-mono uppercase tracking-wider text-text-muted block mb-3">
                  Professional Profiles
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="https://www.linkedin.com/in/bhavynayak"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 p-3 rounded-xl bg-bg-primary border border-border-subtle hover:border-accent-blue/50 text-xs font-medium text-white hover:text-accent-blue transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4 text-accent-blue" />
                    <span>LinkedIn Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-auto text-text-muted" />
                  </a>

                  <a
                    href="https://github.com/BhavyNayak"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 p-3 rounded-xl bg-bg-primary border border-border-subtle hover:border-accent-blue/50 text-xs font-medium text-white hover:text-accent-blue transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub Repos</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-auto text-text-muted" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle shadow-subtle-card">
              <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                Send a Direct Message
              </h3>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-6 font-normal">
                Fill in the form below to reach out directly. You can also send via your native email client with prefilled details.
              </p>

              {submitted ? (
                <div className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4 animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white">
                    Message Prepared!
                  </h4>
                  <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto">
                    Thank you, {formState.name}. Click below to dispatch directly via your email client to both addresses, or copy the message.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="px-5 py-2.5 rounded-xl bg-accent-blue text-white text-xs font-semibold hover:bg-blue-600 transition-colors inline-flex items-center gap-2"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle text-xs text-text-secondary hover:text-white"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-mono text-text-muted block mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Alex Morgan"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle focus:border-accent-blue focus:outline-none text-xs sm:text-sm text-white placeholder-text-muted"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-text-muted block mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle focus:border-accent-blue focus:outline-none text-xs sm:text-sm text-white placeholder-text-muted"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-text-muted block mb-1.5">
                      Subject / Role Title
                    </label>
                    <input
                      type="text"
                      placeholder="Python Full-Stack Opening / AI Agent Project"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle focus:border-accent-blue focus:outline-none text-xs sm:text-sm text-white placeholder-text-muted"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-text-muted block mb-1.5">
                      Project Details / Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell me about the engineering requirements, team, tech stack, or problem you are solving..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle focus:border-accent-blue focus:outline-none text-xs sm:text-sm text-white placeholder-text-muted resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-7 py-3 rounded-xl bg-accent-blue text-white text-xs font-semibold hover:bg-blue-600 transition-all flex items-center justify-center gap-2 shadow-glow-blue disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Processing...</span>
                      ) : (
                        <>
                          <span>Submit Message</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>

                    <a
                      href={mailtoHref}
                      className="text-xs font-mono text-text-muted hover:text-accent-blue transition-colors inline-flex items-center gap-1"
                    >
                      <span>Or click to send via direct mailto link</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
