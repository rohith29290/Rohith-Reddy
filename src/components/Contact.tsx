import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import type { ContactResponse, ProfileData } from '../types/portfolio';
import { submitContact } from '../services/api';

interface ContactProps {
  profile: ProfileData;
  onGithubNotice: () => void;
}

export function Contact({ profile, onGithubNotice }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<ContactResponse | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    setConfirmation(null);

    const localErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      localErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      localErrors.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      localErrors.subject = 'Please enter a subject.';
    }
    if (message.trim().length < 10) {
      localErrors.message = 'Please write at least 10 characters.';
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setError('Please correct the highlighted fields.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitContact({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      setConfirmation(response);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      const e = err as Error & { fieldErrors?: Record<string, string> };
      setError(e.message || 'Could not submit your message. Please try again.');
      if (e.fieldErrors) {
        setFieldErrors(e.fieldErrors);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-b border-white/[0.08] bg-[#090909] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#3B82F6]">07. Contact</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F5F5] md:text-4xl">
              Let&apos;s build something thoughtful.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              Open to conversations about AI projects, full-stack collaborations, internships, and
              learning opportunities.
            </p>

            <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center justify-between py-4 text-sm transition-colors hover:text-[#3B82F6]"
              >
                <span className="inline-flex items-center gap-3 text-[#F5F5F5]">
                  <Mail className="h-4 w-4 text-[#A1A1AA]" />
                  {profile.email}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" />
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 text-sm transition-colors hover:text-[#3B82F6]"
              >
                <span className="inline-flex items-center gap-3 text-[#F5F5F5]">
                  <Linkedin className="h-4 w-4 text-[#A1A1AA]" />
                  LinkedIn Profile
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" />
              </a>

              <button
                type="button"
                onClick={onGithubNotice}
                className="flex w-full items-center justify-between py-4 text-left text-sm transition-colors hover:text-[#3B82F6]"
              >
                <span className="inline-flex items-center gap-3 text-[#F5F5F5]">
                  <Github className="h-4 w-4 text-[#A1A1AA]" />
                  GitHub Profile (URL pending)
                </span>
                <span className="text-xs text-[#A1A1AA]">Info</span>
              </button>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[#A1A1AA]/80">
              Storage notice: Form submissions are validated and held temporarily in Express
              server memory only. No database is attached, no email is dispatched, and stored
              submissions clear whenever the backend server restarts.
            </p>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/[0.08] bg-[#171717] p-6 md:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#A1A1AA]">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={`mt-1.5 w-full rounded-lg border bg-[#111111] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/50 focus:border-[#3B82F6] focus:outline-none ${
                      fieldErrors.name ? 'border-red-500/70' : 'border-white/[0.12]'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#A1A1AA]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={`mt-1.5 w-full rounded-lg border bg-[#111111] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/50 focus:border-[#3B82F6] focus:outline-none ${
                      fieldErrors.email ? 'border-red-500/70' : 'border-white/[0.12]'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#A1A1AA]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project inquiry, collaboration, or question"
                  className={`mt-1.5 w-full rounded-lg border bg-[#111111] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/50 focus:border-[#3B82F6] focus:outline-none ${
                    fieldErrors.subject ? 'border-red-500/70' : 'border-white/[0.12]'
                  }`}
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-red-400">{fieldErrors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#A1A1AA]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a brief note about what you would like to discuss..."
                  className={`mt-1.5 w-full resize-y rounded-lg border bg-[#111111] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/50 focus:border-[#3B82F6] focus:outline-none ${
                    fieldErrors.message ? 'border-red-500/70' : 'border-white/[0.12]'
                  }`}
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-red-400">{fieldErrors.message}</p>
                )}
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300"
                >
                  {error}
                </div>
              )}

              {confirmation && (
                <div
                  role="status"
                  className="mt-5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <div>
                      <p className="font-medium">Submission saved temporarily in server memory.</p>
                      <p className="mt-1 text-emerald-200/80">{confirmation.notice}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="text-xs text-[#A1A1AA]/75">
                  Temporary in-memory storage only.
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#3B82F6] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? 'Saving...' : 'Send Message'}
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
