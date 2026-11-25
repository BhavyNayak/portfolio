import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Loader2, Send, CalendarClock } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import Magnetic from './ui/Magnetic';
import { SplitHeading } from './ui/Split';
import { SITE } from '../lib/site';
import { calendlyLinkProps } from '../lib/calendly';

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '22ad3992-fb63-4eac-bcb5-820cc363b473';

const inputCls =
  'peer w-full border-0 border-b border-line bg-transparent px-0 pb-3 pt-6 text-paper placeholder-transparent transition-colors focus:border-gold focus:outline-none focus:ring-0';
const labelCls =
  'pointer-events-none absolute left-0 top-1 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-[0.18em] peer-focus:text-gold';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email and message.' });
      return;
    }
    setStatus({ type: 'sending', text: '' });
    try {
      const data = new FormData(e.target);
      data.set('access_key', WEB3FORMS_ACCESS_KEY);
      data.set('from_name', `${form.name} via Portfolio`);
      data.set(
        'subject',
        form.subject.trim()
          ? `[Portfolio Inquiry] ${form.subject.trim()} - from ${form.name}`
          : `[Portfolio Inquiry] New message from ${form.name}`
      );
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();
      if (res.ok && json.success) {
        setStatus({ type: 'success', text: 'Message sent. I usually reply within 24 hours.' });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({ type: 'error', text: json.message || 'Could not send your message. Please email me directly.' });
      }
    } catch {
      setStatus({ type: 'error', text: 'Network error. Please check your connection or email me directly.' });
    }
  };

  return (
    <section id="contact" className="relative border-t border-line pb-20 pt-28 sm:pt-40" aria-labelledby="contact-title">
      <div className="container-x">
        <p className="eyebrow" data-reveal>Contact</p>
        <SplitHeading
          id="contact-title"
          text="Let's build something worth shipping."
          accent={['shipping.']}
          className="mt-6 max-w-6xl font-display font-semibold leading-[0.9] tracking-tightest text-[clamp(3rem,9vw,9rem)]"
        />

        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center" data-reveal>
          <Magnetic strength={0.25}>
            <a {...calendlyLinkProps} className="btn-gold !px-8 !py-5 text-base">
              <CalendarClock className="h-5 w-5" />
              <span>Book a discovery call</span>
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </Magnetic>
          <button onClick={copyEmail} className="btn-ghost !px-6 !py-5 font-mono text-sm" aria-label={`Copy email address ${SITE.email}`}>
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-gold" />}
            <span>{copied ? 'Copied!' : SITE.email}</span>
          </button>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-4" data-reveal>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute">Direct</p>
              <ul className="mt-4 space-y-2 text-lg">
                <li><a className="link-underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                <li><a className="link-underline" href={`mailto:${SITE.emailAlt}`}>{SITE.emailAlt}</a></li>
                <li><a className="link-underline" href={SITE.phoneHref}>{SITE.phone}</a></li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute">Profiles</p>
              <ul className="mt-4 flex gap-3">
                <li>
                  <a href={SITE.linkedin} target="_blank" rel="noreferrer me" aria-label="Bhavy Nayak on LinkedIn" className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-gold hover:text-gold">
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                </li>
                <li>
                  <a href={SITE.github} target="_blank" rel="noreferrer me" aria-label="Bhavy Nayak on GitHub" className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-gold hover:text-gold">
                    <GithubIcon className="h-4 w-4" />
                  </a>
                </li>
                <li>
                  <a href={SITE.contra} target="_blank" rel="noreferrer me" className="flex h-12 items-center rounded-full border border-line px-5 text-sm font-medium transition-colors hover:border-gold hover:text-gold">
                    Contra
                  </a>
                </li>
              </ul>
            </div>
            <p className="text-sm leading-relaxed text-paper-dim">
              Based in {SITE.location} (IST, GMT+5:30). Open to remote work worldwide and on-site roles. Immediate joiner.
            </p>
          </div>

          <div className="lg:col-span-8" data-reveal>
            {status.type === 'success' ? (
              <div className="flex min-h-[22rem] flex-col items-start justify-center rounded-[28px] border border-line bg-ink-800 p-8 sm:p-12">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-gold text-ink"><Check className="h-6 w-6" /></span>
                <p className="mt-6 font-display text-3xl font-semibold tracking-tight">Thank you, it's on its way.</p>
                <p className="mt-2 text-paper-dim">{status.text}</p>
                <button onClick={() => setStatus({ type: 'idle', text: '' })} className="btn-ghost mt-8">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2" noValidate>
                <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

                <div className="relative">
                  <input id="cf-name" name="name" required placeholder="Your name" value={form.name} onChange={set('name')} className={inputCls} autoComplete="name" />
                  <label htmlFor="cf-name" className={labelCls}>Your name *</label>
                </div>
                <div className="relative">
                  <input id="cf-email" type="email" name="email" required placeholder="Email" value={form.email} onChange={set('email')} className={inputCls} autoComplete="email" />
                  <label htmlFor="cf-email" className={labelCls}>Email *</label>
                </div>
                <div className="relative sm:col-span-2">
                  <input id="cf-subject" name="subject" placeholder="Subject" value={form.subject} onChange={set('subject')} className={inputCls} />
                  <label htmlFor="cf-subject" className={labelCls}>Project / role</label>
                </div>
                <div className="relative sm:col-span-2">
                  <textarea id="cf-message" name="message" required rows={5} placeholder="Message" value={form.message} onChange={set('message')} className={`${inputCls} resize-none`} />
                  <label htmlFor="cf-message" className={labelCls}>Tell me about it *</label>
                </div>

                {status.type === 'error' && (
                  <p role="alert" className="text-sm text-rose-300 sm:col-span-2">{status.text}</p>
                )}

                <div className="sm:col-span-2">
                  <button type="submit" disabled={status.type === 'sending'} className="btn-ghost !px-8 !py-4 disabled:opacity-60">
                    {status.type === 'sending' ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /><span>Sending…</span></>
                    ) : (
                      <><span>Send message</span><Send className="h-4 w-4 text-gold" /></>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
