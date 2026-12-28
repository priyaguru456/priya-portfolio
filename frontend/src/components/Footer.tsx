import { ArrowUp, Mail, MessageCircle, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#060609]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-tight text-white">
              {PROFILE.name}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">
              Software Engineer &amp; Full-Stack Developer at {PROFILE.company}, {PROFILE.location}.
              Focused on CRM platforms, Fintech experiences, and clean web engineering.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-violet-400/50 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-violet-400/50 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Priya Guru"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-violet-400/50 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.phoneHref}
                aria-label="Call Priya Guru"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-violet-400/50 hover:text-white"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Priya Guru on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-zinc-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between lg:col-span-3 lg:items-end">
            <div className="lg:text-right">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
                Direct Contact
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-3 block text-sm text-zinc-300 transition-colors hover:text-violet-300"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.phoneHref}
                className="mt-1 block text-sm text-zinc-400 transition-colors hover:text-white"
              >
                {PROFILE.phoneDisplay}
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-violet-400/50 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Back to top
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
