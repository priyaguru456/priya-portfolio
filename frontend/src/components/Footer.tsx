import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Download,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { NAV_ITEMS, PROFILE, PROJECTS } from '../data/portfolio';
import { useLocalClock } from '../hooks/useLocalClock';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export function Footer() {
  const year = new Date().getFullYear();
  const localTime = useLocalClock();
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  // Cursor-driven 3D parallax tilt for the floating glass cube sculpture
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const featuredLinks = PROJECTS.filter((p) =>
    ['nexusops-ai', 'electrostock', 'apiwatch', 'real-estate-crm'].includes(p.id),
  );

  return (
    <footer
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="footer-3d relative overflow-hidden border-t border-white/[0.08] bg-[#050508]"
    >
      {/* Ambient radial glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[380px] w-[380px] rounded-full bg-violet-600/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-12 h-[320px] w-[320px] rounded-full bg-indigo-500/14 blur-[120px]"
      />

      {/* Animated 3D perspective horizon grid floor */}
      <div aria-hidden="true" className="footer-grid-viewport pointer-events-none absolute inset-x-0 bottom-0 h-[360px] overflow-hidden">
        <div className="footer-grid-plane" />
        <div className="footer-grid-fade absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8 lg:px-10">
        {/* Top 3D showcase banner with floating glass PG cube */}
        <div className="footer-cta-card relative overflow-hidden rounded-3xl border border-white/[0.1] bg-gradient-to-br from-[#141026] via-[#0c0c14] to-[#08080e] p-7 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-12 h-64 w-64 rounded-full bg-violet-600/20 blur-[90px]"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-300">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Available for Opportunities
              </div>

              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Let&apos;s ship your next{' '}
                <span className="font-editorial text-gradient-violet font-normal">
                  standout
                </span>{' '}
                product.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Software Engineer &amp; Full-Stack Developer focused on scalable CRM systems,
                Fintech platforms, AI workflows, and crisp web experiences.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#060609] transition-all hover:bg-violet-100"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Start a Conversation
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-medium text-white transition-colors hover:border-violet-400/50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      Copied Email
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-violet-300" aria-hidden="true" />
                      Copy Email
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/12 px-5 text-sm font-medium text-zinc-300 transition-colors hover:border-violet-400/45 hover:text-white"
                >
                  <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
                  Resume
                </a>
              </div>
            </div>

            {/* Interactive 3D Rotating Glass Monogram Cube + Orbit Rings */}
            <div className="flex items-center justify-center lg:col-span-4">
              <div className="footer-cube-stage" aria-hidden="true">
                <motion.div
                  style={
                    reducedMotion
                      ? undefined
                      : { rotateX: tiltRotateX, rotateY: tiltRotateY, transformStyle: 'preserve-3d' }
                  }
                  className="relative flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48"
                >
                  {/* Orbiting 3D rings */}
                  <div className="footer-orbit-ring footer-orbit-ring-1" />
                  <div className="footer-orbit-ring footer-orbit-ring-2" />

                  {/* Orbiting glowing node */}
                  <div className="footer-orbit-node-wrap">
                    <span className="footer-orbit-node" />
                  </div>

                  {/* True 6-face 3D rotating glass cube */}
                  <div className="footer-cube">
                    <div className="footer-cube-face footer-cube-front">
                      <span>{PROFILE.shortName}</span>
                    </div>
                    <div className="footer-cube-face footer-cube-back">
                      <span>DEV</span>
                    </div>
                    <div className="footer-cube-face footer-cube-right">
                      <span>3D</span>
                    </div>
                    <div className="footer-cube-face footer-cube-left">
                      <span>AI</span>
                    </div>
                    <div className="footer-cube-face footer-cube-top" />
                    <div className="footer-cube-face footer-cube-bottom" />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Structured Footer Grid */}
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Social */}
          <div className="lg:col-span-4">
            <p className="font-display text-2xl font-semibold tracking-tight text-white">
              {PROFILE.name}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-400">
              {PROFILE.rolePrimary} at {PROFILE.company}, {PROFILE.location}.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
              <span>Bhubaneswar, IN · {localTime} IST</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {[
                { href: PROFILE.githubUrl, label: 'GitHub profile', icon: GithubIcon, external: true },
                { href: PROFILE.linkedinUrl, label: 'LinkedIn profile', icon: LinkedinIcon, external: true },
                { href: `mailto:${PROFILE.email}`, label: 'Email Priya Guru', icon: Mail, external: false },
                { href: PROFILE.phoneHref, label: 'Call Priya Guru', icon: Phone, external: false },
                {
                  href: PROFILE.whatsappHref,
                  label: 'Message Priya Guru on WhatsApp',
                  icon: MessageCircle,
                  external: true,
                  emerald: true,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    className={`footer-social-pill inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-all duration-300 hover:-translate-y-1 ${
                      item.emerald
                        ? 'hover:border-emerald-400/50 hover:text-emerald-300'
                        : 'hover:border-violet-400/50 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-violet-400 transition-all duration-300 group-hover:w-3" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Projects */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Featured Projects
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {featuredLinks.map((project) => (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() => {
                      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                      window.dispatchEvent(
                        new CustomEvent('open-project-case-study', { detail: project.id }),
                      );
                    }}
                    className="group inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-violet-300"
                  >
                    <span>{project.name}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact + Magnetic Back to top */}
          <div className="flex flex-col justify-between lg:col-span-3 lg:items-end">
            <div className="lg:text-right">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                Direct Contact
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-4 block text-sm font-medium text-zinc-200 transition-colors hover:text-violet-300"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.phoneHref}
                className="mt-1.5 block text-sm text-zinc-400 transition-colors hover:text-white"
              >
                {PROFILE.phoneDisplay}
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="group mt-8 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] px-5 py-2.5 text-xs font-medium text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/50 hover:text-white"
            >
              <span>Back to top</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/20 text-violet-300 transition-transform duration-300 group-hover:-translate-y-0.5">
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>

        {/* Monumental 3D-lit background wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-14 overflow-hidden select-none"
        >
          <p className="footer-wordmark text-center font-display text-[14vw] leading-[0.86] font-bold tracking-[-0.055em] sm:text-[13vw] lg:text-[132px]">
            {PROFILE.name.toUpperCase()}
          </p>
        </div>

        {/* Clean Bottom Legal Line */}
        <div className="mt-6 flex items-center justify-center border-t border-white/[0.07] pt-6 text-xs text-zinc-500 sm:justify-between">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
