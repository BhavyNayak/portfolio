import React, { useState } from 'react';
import { Mail, Phone, Send, Copy, Check, MessageSquare, ArrowUpRight, Sparkles, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '22ad3992-fb63-4eac-bcb5-820cc363b473';

export default function Contact() {
  const [copied, setCopied] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please fill out all required fields (Name, Email, and Message).'
      });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage({ type: '', text: '' });

    try {
      const formData = new FormData(e.target);
      formData.set('access_key', WEB3FORMS_ACCESS_KEY);
      formData.set('from_name', formState.name ? `${formState.name} via Portfolio` : 'Portfolio Contact');

      const customSubject = formState.subject.trim()
        ? `[Portfolio Inquiry] ${formState.subject.trim()} - from ${formState.name}`
        : `[Portfolio Inquiry] New message from ${formState.name}`;
      formData.set('subject', customSubject);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
        setStatusMessage({
          type: 'success',
          text: data.message || 'Thank you! Your message has been sent successfully.'
        });
        setFormState({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatusMessage({
          type: 'error',
          text: data.message || 'Unable to submit your message. Please try again or contact me directly via email.'
        });
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      setStatusMessage({
        type: 'error',
        text: 'A network error occurred. Please verify your connection or reach out directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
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
                <div className="p-8 sm:p-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4 animate-fade-in">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center ring-8 ring-emerald-500/10">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-xl font-bold text-white tracking-tight">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
                      Thank you! Your message has been sent directly to Bhavy's inbox. I typically review inquiries and respond within 24 hours.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setStatusMessage({ type: '', text: '' });
                      }}
                      className="px-5 py-2.5 rounded-xl bg-accent-blue text-white text-xs font-semibold hover:bg-blue-600 transition-colors inline-flex items-center gap-2 shadow-glow-blue"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Another Message</span>
                    </button>
                    <a
                      href={mailtoHref}
                      className="px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle text-xs text-text-secondary hover:text-white inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Also Open in Email App</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-text-muted" />
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Web3Forms required hidden key and honeypot for spam prevention */}
                  <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {statusMessage.type === 'error' && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3 text-rose-300 text-xs animate-fade-in">
                      <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <span className="font-semibold block text-rose-200">Unable to send message</span>
                        <span>{statusMessage.text}</span>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-mono text-text-muted block mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Alex Morgan"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle focus:border-accent-blue focus:outline-none text-xs sm:text-sm text-white placeholder-text-muted transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-text-muted block mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="alex@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle focus:border-accent-blue focus:outline-none text-xs sm:text-sm text-white placeholder-text-muted transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-text-muted block mb-1.5">
                      Subject / Role Title
                    </label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Python Full-Stack Opening / AI Agent Project"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle focus:border-accent-blue focus:outline-none text-xs sm:text-sm text-white placeholder-text-muted transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-text-muted block mb-1.5">
                      Project Details / Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell me about the engineering requirements, team, tech stack, or problem you are solving..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle focus:border-accent-blue focus:outline-none text-xs sm:text-sm text-white placeholder-text-muted resize-none transition-colors"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-7 py-3 rounded-xl bg-accent-blue text-white text-xs font-semibold hover:bg-blue-600 transition-all flex items-center justify-center gap-2 shadow-glow-blue disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>

                    <a
                      href={mailtoHref}
                      className="text-xs font-mono text-text-muted hover:text-accent-blue transition-colors inline-flex items-center gap-1"
                    >
                      <span>Or send via native email client</span>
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
