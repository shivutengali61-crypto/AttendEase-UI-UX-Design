'use client';

import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import {
  type ContactFormErrors,
  type ContactFormValues,
  validateContactForm,
} from '@/lib/portfolio-logic';
import { MechanicalFocus } from '@/components/MechanicalFocus';

interface ContactAndFooterProps {
  prefill?: {
    subject: string;
    message: string;
    nonce: number;
  } | null;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactAndFooter({ prefill }: ContactAndFooterProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<ContactFormValues | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [appliedPrefillNonce, setAppliedPrefillNonce] = useState(0);

  if (prefill && prefill.nonce !== appliedPrefillNonce) {
    setAppliedPrefillNonce(prefill.nonce);
    setValues((prev) => ({
      ...prev,
      subject: prefill.subject,
      message: prefill.message,
    }));
    setErrors((prev) => ({ ...prev, subject: undefined, message: undefined }));
    setStatus('idle');
  }

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateContactForm(values);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    window.setTimeout(() => {
      setSubmittedSnapshot({ ...values });
      setStatus('submitted');
      setValues(INITIAL_VALUES);
    }, 550);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto link remains available
    }
  };

  return (
    <>
      <section
        id="contact"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 pb-20 pt-16 sm:px-6 sm:pt-24"
      >
        <MechanicalFocus>
          <div className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/[0.08] dark:bg-[#0F1012] sm:p-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Direct Channels */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">
                    05. Contact
                  </p>
                  <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-[#0A0B0D] dark:text-white sm:text-4xl">
                    Let&apos;s build something useful together.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#525866] dark:text-[#8E9299]">
                    Open to software engineering internships, AI/ML research collaborations, and
                    freelance web or workflow projects. Reach out directly or send a message using
                    the form.
                  </p>
                </div>

                <div className="mt-8 space-y-4 border-t border-black/[0.08] pt-6 dark:border-white/[0.08]">
                  {/* Email Row with Copy Action */}
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex min-w-0 items-center gap-2.5 text-sm font-medium text-[#0A0B0D] transition-colors hover:text-[#4D6800] dark:text-white dark:hover:text-[#C8FF00]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#4D6800] dark:text-[#C8FF00]" />
                      <span className="truncate font-mono text-xs sm:text-sm">
                        {PROFILE.email}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={`Copy ${PROFILE.email}`}
                      className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-lg border border-black/10 px-2.5 text-xs font-medium text-[#525866] transition-colors hover:text-[#0A0B0D] dark:border-white/10 dark:text-[#8E9299] dark:hover:text-white"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#4D6800] dark:text-[#C8FF00]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* GitHub */}
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 text-sm font-medium text-[#0A0B0D] transition-colors hover:text-[#4D6800] dark:text-white dark:hover:text-[#C8FF00]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Github className="h-4 w-4 shrink-0 text-[#4D6800] dark:text-[#C8FF00]" />
                      <span>github.com/shivutengali61-crypto</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" />
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 text-sm font-medium text-[#0A0B0D] transition-colors hover:text-[#4D6800] dark:text-white dark:hover:text-[#C8FF00]"
                  >
                    <span className="inline-flex min-w-0 items-center gap-2.5">
                      <Linkedin className="h-4 w-4 shrink-0 text-[#4D6800] dark:text-[#C8FF00]" />
                      <span className="truncate">linkedin.com/in/shivakuamr-tengali</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" />
                  </a>
                </div>
              </div>

              {/* Right Column: Validated Contact Form */}
              <div className="lg:col-span-7">
                {status === 'submitted' && submittedSnapshot ? (
                  <div
                    role="status"
                    className="flex h-full flex-col justify-between rounded-xl border border-[#5B7A00]/30 bg-[#C8FF00]/10 p-6 dark:border-[#C8FF00]/40 dark:bg-[#C8FF00]/[0.06]"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[#4D6800] dark:text-[#C8FF00]">
                        <CheckCircle2 className="h-5 w-5" />
                        <span className="font-mono text-xs font-semibold">Message Prepared</span>
                      </div>
                      <h3 className="mt-3 text-xl font-semibold text-[#0A0B0D] dark:text-white">
                        Thanks for reaching out, {submittedSnapshot.name}.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#525866] dark:text-[#8E9299]">
                        Your inquiry regarding{' '}
                        <strong className="text-[#0A0B0D] dark:text-white">
                          {submittedSnapshot.subject}
                        </strong>{' '}
                        has been recorded. You can also open it directly in your email client if
                        you prefer an immediate thread.
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                          submittedSnapshot.subject
                        )}&body=${encodeURIComponent(
                          `From: ${submittedSnapshot.name} (${submittedSnapshot.email})\n\n${submittedSnapshot.message}`
                        )}`}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#C8FF00] px-5 py-2 text-xs font-semibold text-[#050505] hover:bg-[#d4ff33]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open in Mail Client</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setStatus('idle')}
                        className="min-h-[42px] rounded-full border border-black/15 px-4 py-2 text-xs font-medium text-[#0A0B0D] transition-colors hover:bg-black/5 dark:border-white/15 dark:text-white dark:hover:bg-white/[0.06]"
                      >
                        Send another message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#0A0B0D] dark:text-white"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={values.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          placeholder="Your name"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-black/15 bg-transparent px-3.5 text-sm text-[#0A0B0D] placeholder:text-[#8E9299] transition-colors focus:border-[#5B7A00] focus:outline-none dark:border-white/12 dark:text-white dark:focus:border-[#C8FF00]"
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-[#0A0B0D] dark:text-white"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          placeholder="you@example.com"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-black/15 bg-transparent px-3.5 text-sm text-[#0A0B0D] placeholder:text-[#8E9299] transition-colors focus:border-[#5B7A00] focus:outline-none dark:border-white/12 dark:text-white dark:focus:border-[#C8FF00]"
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium text-[#0A0B0D] dark:text-white"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={values.subject}
                        onChange={(e) => handleFieldChange('subject', e.target.value)}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                        placeholder="Internship, project collaboration, or inquiry"
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-black/15 bg-transparent px-3.5 text-sm text-[#0A0B0D] placeholder:text-[#8E9299] transition-colors focus:border-[#5B7A00] focus:outline-none dark:border-white/12 dark:text-white dark:focus:border-[#C8FF00]"
                      />
                      {errors.subject && (
                        <p
                          id="contact-subject-error"
                          role="alert"
                          className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
                        >
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-[#0A0B0D] dark:text-white"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={values.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        placeholder="Tell me about the opportunity, project scope, or timeline..."
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-transparent p-3.5 text-sm text-[#0A0B0D] placeholder:text-[#8E9299] transition-colors focus:border-[#5B7A00] focus:outline-none dark:border-white/12 dark:text-white dark:focus:border-[#C8FF00]"
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C8FF00] px-6 py-2.5 text-sm font-semibold text-[#050505] transition-transform duration-150 hover:scale-[1.02] hover:bg-[#d4ff33] active:scale-[0.98] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </MechanicalFocus>
      </section>

      {/* Quiet Minimalist Footer Anchored by Vertical Light Stream Termination */}
      <footer className="relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-4 sm:px-6">
        <div className="flex flex-col items-center">
          {/* Light stream termination anchor */}
          <div
            aria-hidden="true"
            className="mb-8 flex h-8 w-8 items-center justify-center rounded-full border border-[#5B7A00]/40 bg-white dark:border-[#C8FF00]/50 dark:bg-[#050505]"
          >
            <div className="h-2.5 w-2.5 rounded-full bg-[#5B7A00] dark:bg-[#C8FF00]" />
          </div>

          <div className="flex w-full flex-col items-center justify-between gap-4 border-t border-black/[0.08] pt-8 text-xs text-[#525866] dark:border-white/[0.08] dark:text-[#8E9299] sm:flex-row">
            <p>
              © {new Date().getFullYear()} {PROFILE.name}. Built in Bangalore.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#home"
                className="transition-colors hover:text-[#0A0B0D] dark:hover:text-white"
              >
                Top
              </a>
              <a
                href="#projects"
                className="transition-colors hover:text-[#0A0B0D] dark:hover:text-white"
              >
                Projects
              </a>
              <a
                href="#resume"
                className="transition-colors hover:text-[#0A0B0D] dark:hover:text-white"
              >
                Resume
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#0A0B0D] dark:hover:text-white"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#0A0B0D] dark:hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
