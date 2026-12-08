import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionReveal } from './MotionPrimitives';

interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

export function ContactSection() {
  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    email: '',
    message: '',
  });
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMessage('Please complete your name, email address, and message before submitting.');
      return;
    }

    setErrorMessage(null);
    setSubmittedName(trimmedName);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionReveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left column: Direct channels */}
            <div className="lg:col-span-5">
              <h2
                id="contact-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl"
              >
                08. Contact
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
                Open to Software Development Engineering internships, cloud roles, and freelance web engineering conversations.
              </p>

              <ul className="mt-8 space-y-4 border-t border-white/[0.08] pt-6">
                <li className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group inline-flex min-h-[44px] items-center gap-3 text-sm font-medium text-[#E2E8F0] transition-colors hover:text-[#60A5FA]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    <span className="break-all">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/10 px-2.5 py-1 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#3B82F6]/50 hover:text-[#F1F5F9] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </li>

                <li className="border-t border-white/[0.06] pt-4">
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-3 font-mono text-sm text-[#E2E8F0] tabular-nums transition-colors hover:text-[#60A5FA]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    <span>{PROFILE.phone}</span>
                  </a>
                </li>

                <li className="border-t border-white/[0.06] pt-4">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] items-center gap-3 text-sm font-medium text-[#E2E8F0] transition-colors hover:text-[#60A5FA]"
                  >
                    <Linkedin className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    <span>linkedin.com/in/lakshitgoyal1726</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8B9BB4] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </li>

                <li className="border-t border-white/[0.06] pt-4">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] items-center gap-3 text-sm font-medium text-[#E2E8F0] transition-colors hover:text-[#60A5FA]"
                  >
                    <Github className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    <span>github.com/lakshitgoyal</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8B9BB4] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Right column: Contact form with placeholder submit handler */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-white/[0.08] bg-[#0E1525] p-6 sm:p-8">
                {submittedName ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col items-start gap-4 py-6"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1F3864]">
                      <Check className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
                        Message received, {submittedName}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                        This form uses a placeholder client-side handler. To reach Lakshit directly right now, email{' '}
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="font-medium text-[#60A5FA] underline underline-offset-4 hover:text-[#93C5FD]"
                        >
                          {PROFILE.email}
                        </a>
                        .
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmittedName(null)}
                      className="mt-2 inline-flex min-h-[44px] items-center rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-[#F1F5F9] transition-colors hover:border-[#3B82F6]/60 hover:bg-white/[0.04] cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[#E2E8F0]"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, name: e.target.value }))
                          }
                          className="mt-2 block min-h-[44px] w-full rounded-lg border border-white/12 bg-[#080C14] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] transition-colors focus:border-[#3B82F6] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-[#E2E8F0]"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="you@company.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, email: e.target.value }))
                          }
                          className="mt-2 block min-h-[44px] w-full rounded-lg border border-white/12 bg-[#080C14] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] transition-colors focus:border-[#3B82F6] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#E2E8F0]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        placeholder="Share details about an internship opportunity, project, or collaboration..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, message: e.target.value }))
                        }
                        className="mt-2 block w-full resize-y rounded-lg border border-white/12 bg-[#080C14] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] transition-colors focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>

                    {errorMessage && (
                      <p role="alert" className="text-sm font-medium text-amber-300">
                        {errorMessage}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <button
                        type="submit"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </button>

                      <p className="text-xs text-[#8B9BB4]">
                        Replies typically sent via {PROFILE.email}
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
