import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, Menu, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { ThemeSegmentedControl, ThemeToggle } from './ThemeToggle';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar({ onOpenCommandPalette }: { onOpenCommandPalette: () => void }) {
  const activeId = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 44);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 z-50 flex justify-center transition-all duration-500 ease-out ${
          scrolled ? 'top-3 px-4 sm:top-4' : 'top-0 px-0'
        }`}
      >
        <div
          className={`flex w-full items-center justify-between transition-all duration-500 ease-out ${
            scrolled
              ? 'h-14 max-w-5xl rounded-full border border-white/[0.1] bg-[#09090f]/82 px-3 pl-4 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-4'
              : 'h-20 max-w-7xl rounded-none border border-transparent bg-transparent px-5 sm:px-8 lg:px-10'
          }`}
        >
          {/* Brand mark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            className="group flex items-center gap-2.5 text-white focus-visible:outline-violet-400"
            aria-label="Priya Guru — Home"
          >
            <span
              className={`flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-display font-bold tracking-tight transition-all group-hover:border-violet-400/60 group-hover:bg-violet-500/15 ${
                scrolled ? 'h-8 w-8 rounded-full text-xs' : 'h-9 w-9 text-sm'
              }`}
            >
              {PROFILE.shortName}
            </span>
            <span
              className={`hidden text-sm font-medium tracking-tight text-zinc-200 transition-opacity sm:inline ${
                scrolled ? 'lg:hidden xl:inline' : ''
              }`}
            >
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/[0.08] bg-white/[0.1]"
                    />
                  ) : null}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle />
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette (Ctrl+K)"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:border-violet-400/40 hover:text-white"
            >
              <Search className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
              <span>⌘K</span>
            </button>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white"
            >
              <Download className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('contact');
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[13px] font-semibold text-[#060609] transition-all hover:bg-violet-100"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white transition-colors hover:border-white/25"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-20 bottom-0 z-40 flex flex-col justify-between bg-[#060609]/98 px-6 py-8 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile links" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035, duration: 0.25 }}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.id);
                    }}
                    className={`flex items-center justify-between border-b border-white/[0.07] py-4 font-display text-2xl font-medium transition-colors ${
                      isActive ? 'text-violet-300' : 'text-zinc-200 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-zinc-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="flex flex-col gap-3 pt-6">
              <div className="mb-1">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Appearance
                </p>
                <ThemeSegmentedControl />
              </div>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] text-sm font-medium text-white"
              >
                <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
                Download Resume
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('contact');
                }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-[#060609]"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
