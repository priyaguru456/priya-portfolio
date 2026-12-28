import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Clock, Download, Mail } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { MagneticButton } from '../components/MagneticButton';
import { PROFILE } from '../data/portfolio';
import { useDeviceCapability } from '../hooks/useDeviceCapability';
import { useLocalClock } from '../hooks/useLocalClock';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { HeroFallback } from '../three/HeroFallback';
import { SceneErrorBoundary } from '../three/SceneErrorBoundary';

const HeroScene = lazy(() => import('../three/HeroScene'));

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const [isVisible, setIsVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  const { canRender3D, isCompactViewport } = useDeviceCapability();
  const localTime = useLocalClock();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);

    const handleScroll = () => {
      const h = el.offsetHeight || window.innerHeight;
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / h, 0), 1);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const shouldRender3D = canRender3D && !prefersReducedMotion;

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Hero introduction"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#050508] pt-24 pb-7 lg:pt-20"
    >
      {/* Atmospheric background glows */}
      <div
        className="pointer-events-none absolute -top-44 left-1/4 h-[560px] w-[560px] rounded-full bg-violet-700/18 blur-[160px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-[460px] w-[460px] rounded-full bg-indigo-600/14 blur-[150px]"
        aria-hidden="true"
      />

      {/* Full-bleed desktop 3D stage positioned behind right side */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
      >
        <div className="pointer-events-auto ml-auto h-full w-[62%] xl:w-[60%]">
          {shouldRender3D ? (
            <SceneErrorBoundary>
              <Suspense fallback={<HeroFallback />}>
                <HeroScene
                  isVisible={isVisible}
                  isCompact={false}
                  scrollProgressRef={scrollProgressRef}
                />
              </Suspense>
            </SceneErrorBoundary>
          ) : (
            <HeroFallback />
          )}
        </div>
        {/* Left legibility gradient scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-[#050508] via-[#050508]/92 to-transparent"
        />
      </motion.div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-[#050508] to-transparent"
        aria-hidden="true"
      />

      {/* Foreground editorial content */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-violet-200 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" aria-hidden="true" />
              {PROFILE.company} · Bhubaneswar
            </span>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.28em] text-zinc-200 sm:text-sm">
              {PROFILE.name}
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-violet-300/90 sm:text-[13px]">
              {PROFILE.rolePrimary} · {PROFILE.roleSecondary}
            </p>
          </motion.div>

          {/* Editorial mixed Display + Italic Serif headline */}
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.03] tracking-[-0.035em] sm:text-6xl xl:text-[72px]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '108%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.78, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="block text-white"
              >
                Building Digital
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '108%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.78, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="block text-white"
              >
                Experiences That
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '108%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.82, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                <span className="text-zinc-200">Make an </span>
                <span className="font-editorial text-gradient-violet pr-1 text-[1.12em] font-normal">
                  Impact.
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {PROFILE.heroDescription}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton>
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#050508] shadow-[0_0_32px_rgba(139,92,246,0.24)] transition-all hover:bg-violet-100"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-violet-400/50 hover:bg-violet-500/12"
              >
                Let&apos;s Connect
              </button>
            </MagneticButton>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Compact/Mobile 3D viewport */}
        <div className="h-[310px] w-full sm:h-[380px] lg:hidden">
          {shouldRender3D ? (
            <SceneErrorBoundary>
              <Suspense fallback={<HeroFallback />}>
                <HeroScene
                  isVisible={isVisible}
                  isCompact={isCompactViewport}
                  scrollProgressRef={scrollProgressRef}
                />
              </Suspense>
            </SceneErrorBoundary>
          ) : (
            <HeroFallback />
          )}
        </div>
      </div>

      {/* Bottom status, live IST clock & social rail */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.72, duration: 0.6 }}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-5 pt-5 sm:px-8 lg:px-10"
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to Opportunities
          </span>

          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
            <Clock className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
            <span>Bhubaneswar, IN · {localTime} IST</span>
          </span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <GithubIcon className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email to Priya Guru"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Email</span>
          </a>
          <button
            type="button"
            onClick={() => scrollTo('about')}
            aria-label="Scroll to About section"
            className="hidden items-center gap-1.5 border-l border-white/10 pl-5 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 transition-colors hover:text-violet-300 md:inline-flex"
          >
            Scroll
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
