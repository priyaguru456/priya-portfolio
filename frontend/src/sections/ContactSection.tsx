import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { SectionHeading } from '../components/SectionHeading';
import { PROFILE } from '../data/portfolio';
import { submitContactForm } from '../services/contactApi';

const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Name must be at most 100 characters.'),
  email: z
    .string()
    .trim()
    .pipe(z.email({ error: 'Please enter a valid email address.' })),
  company: z
    .string()
    .trim()
    .max(120, 'Company must be at most 120 characters.')
    .optional()
    .or(z.literal('')),
  subject: z
    .string()
    .trim()
    .min(3, 'Please enter a subject (at least 3 characters).')
    .max(150, 'Subject must be at most 150 characters.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a few details (at least 10 characters).')
    .max(5000, 'Message must be at most 5000 characters.'),
  website: z.string().max(200).optional().or(z.literal('')),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'error';
    message: string;
  }>({ type: 'idle', message: '' });

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      subject: '',
      message: '',
      website: '',
    },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    if (isSending) return;
    setIsSending(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const result = await submitContactForm({
        name: values.name,
        email: values.email,
        company: values.company || undefined,
        subject: values.subject,
        message: values.message,
        website: values.website || '',
      });

      if (!result.success) {
        if (result.fieldErrors) {
          for (const [field, msg] of Object.entries(result.fieldErrors)) {
            if (field in values) {
              setError(field as keyof ContactFormValues, { message: msg });
            }
          }
        }
        setStatus({
          type: 'error',
          message:
            result.error ||
            'Your message could not be delivered. Please try again or reach out directly via email, call, or WhatsApp.',
        });
        return;
      }

      setStatus({
        type: 'success',
        message:
          result.message ||
          'Thank you! Your message has been delivered directly to Priya Guru’s inbox.',
      });
      reset();
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send your message right now. Your entered details have been preserved—please try again or use Email, Call, or WhatsApp.',
      });
    } finally {
      setIsSending(false);
    }
  };

  const inputBase =
    'w-full rounded-xl border border-white/12 bg-[#0c0c14] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400/70 focus:outline-none focus:ring-2 focus:ring-violet-500/20 disabled:opacity-60';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-white/[0.06] bg-[#060609] py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-violet-700/14 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div id="contact-heading">
          <SectionHeading
            index="06"
            eyebrow="Contact"
            title="Let's build something meaningful"
            accentWord="together."
            description="Open to software engineering opportunities, full-stack collaborations, and product conversations. Send a message below or reach out directly."
          />
        </div>

        {/* High-impact closing CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="relative mt-12 overflow-hidden rounded-3xl border border-white/[0.1] bg-gradient-to-br from-[#141026] via-[#0c0c14] to-[#08080e] p-6 sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-16 h-60 w-60 rounded-full bg-violet-600/22 blur-[90px]"
          />
          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-300">
                Quick Reach
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                Prefer a direct conversation?
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.phoneHref}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#060609] transition-colors hover:bg-violet-100"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Me
              </a>
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-5 text-sm font-medium text-emerald-200 transition-colors hover:border-emerald-400/55 hover:bg-emerald-500/18"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Me
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-medium text-white transition-colors hover:border-violet-400/50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    Email Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-violet-300" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left contact details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                <div className="py-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 block truncate text-sm font-medium text-white transition-colors hover:text-violet-300 sm:text-base"
                  >
                    {PROFILE.email}
                  </a>
                </div>

                <div className="py-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={PROFILE.phoneHref}
                    className="mt-1 inline-block text-sm font-medium text-white transition-colors hover:text-violet-300 sm:text-base"
                  >
                    {PROFILE.phoneDisplay}
                  </a>
                </div>

                <div className="py-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                    Location
                  </p>
                  <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-zinc-200 sm:text-base">
                    <MapPin className="h-4 w-4 text-violet-400" aria-hidden="true" />
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 text-sm font-medium text-white transition-colors hover:border-violet-400/50 hover:bg-violet-500/10"
                >
                  <Mail className="h-4 w-4 text-violet-300" aria-hidden="true" />
                  Email Me Directly
                </a>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-5 pt-6">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right validated form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-5 rounded-3xl border border-white/[0.09] bg-[#0a0a10] p-6 sm:p-8"
            >
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('website')}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-zinc-300">
                    Name <span className="text-violet-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    disabled={isSubmitting || isSending}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={inputBase}
                    {...register('name')}
                  />
                  {errors.name ? (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-zinc-300">
                    Email <span className="text-violet-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    disabled={isSubmitting || isSending}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={inputBase}
                    {...register('email')}
                  />
                  {errors.email ? (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-company" className="mb-2 block text-xs font-medium text-zinc-300">
                    Company <span className="text-zinc-500">(optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Your company or team"
                    disabled={isSubmitting || isSending}
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={errors.company ? 'contact-company-error' : undefined}
                    className={inputBase}
                    {...register('company')}
                  />
                  {errors.company ? (
                    <p id="contact-company-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.company.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-2 block text-xs font-medium text-zinc-300">
                    Subject <span className="text-violet-400">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="e.g., Software Engineer Opportunity"
                    disabled={isSubmitting || isSending}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={inputBase}
                    {...register('subject')}
                  />
                  {errors.subject ? (
                    <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.subject.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-zinc-300">
                  Message <span className="text-violet-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Share details about the role, project, or opportunity..."
                  disabled={isSubmitting || isSending}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${inputBase} resize-y`}
                  {...register('message')}
                />
                {errors.message ? (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              {status.type === 'success' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              ) : null}

              {status.type === 'error' ? (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-400/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              ) : null}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-zinc-500">
                  Delivered directly to <span className="text-zinc-300">{PROFILE.email}</span>.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting || isSending}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-[#060609] transition-all hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {isSubmitting || isSending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
