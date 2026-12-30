import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  GraduationCap,
  Layers,
  MapPin,
  Server,
} from 'lucide-react';
import { useState } from 'react';
import { GithubIcon } from '../components/BrandIcons';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard3D } from '../components/TiltCard3D';
import { ABOUT_PARAGRAPHS, PROFILE } from '../data/portfolio';
import { useLocalClock } from '../hooks/useLocalClock';

const FOCUS_TABS = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: Code2,
    title: 'Thoughtful, Responsive UI Engineering',
    description:
      'Building clean, accessible React.js and Tailwind CSS interfaces designed for clarity across desktop and mobile workflows.',
    stack: ['React.js', 'JavaScript', 'Tailwind CSS', 'HTML5 / CSS3'],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: Server,
    title: 'Reliable APIs & Data Workflows',
    description:
      'Structuring Express.js and Node.js REST APIs, authentication flows, and database-driven features with MySQL and MongoDB.',
    stack: ['Node.js', 'Express.js', 'REST APIs', 'MySQL / MongoDB'],
  },
  {
    id: 'product',
    label: 'Product',
    icon: Layers,
    title: 'Real-World CRM & Fintech Systems',
    description:
      'Translating business requirements into maintainable software for real estate CRM operations and fintech user experiences.',
    stack: ['CRM Workflows', 'Fintech UI', 'API Integration', 'Problem Solving'],
  },
] as const;

export function AboutSection() {
  const [activeTabId, setActiveTabId] = useState<(typeof FOCUS_TABS)[number]['id']>('frontend');
  const [copied, setCopied] = useState(false);
  const localTime = useLocalClock();

  const activeTab = FOCUS_TABS.find((tab) => tab.id === activeTabId) ?? FOCUS_TABS[0];
  const ActiveIcon = activeTab.icon;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/[0.06] bg-[#07070c] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div id="about-heading">
          <SectionHeading
            index="01"
            eyebrow="About"
            title="Engineering software built for real-world clarity and scale."
          />
        </div>

        {/* Editorial narrative */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-5 lg:col-span-7">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <motion.p
                key={paragraph}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={
                  index === 0
                    ? 'font-display text-xl leading-relaxed font-normal text-white sm:text-2xl'
                    : 'text-base leading-relaxed text-zinc-400 sm:text-lg'
                }
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Interactive Focus Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <TiltCard3D maxTilt={4} className="rounded-3xl">
              <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0b0b13] p-6 sm:p-7">
                <div
                  className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-violet-600/18 blur-[65px]"
                  aria-hidden="true"
                />

                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                  Engineering Focus
                </p>

                <div
                  role="tablist"
                  aria-label="Engineering focus areas"
                  className="mt-4 flex gap-1 rounded-full border border-white/[0.08] bg-[#07070c] p-1"
                >
                  {FOCUS_TABS.map((tab) => {
                    const selected = tab.id === activeTabId;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTabId(tab.id)}
                        className={`relative flex-1 rounded-full px-3 py-2 text-xs font-medium transition-colors ${
                          selected ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {selected ? (
                          <motion.span
                            layoutId="about-focus-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-violet-500/25 ring-1 ring-violet-400/35"
                          />
                        ) : null}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative mt-6 min-h-[195px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab.id}
                      role="tabpanel"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                    >
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/12 text-violet-300">
                        <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">
                        {activeTab.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {activeTab.description}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {activeTab.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>
        </div>

        {/* Apple / Linear-style Asymmetric Bento Snapshot */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <TiltCard3D maxTilt={5} className="rounded-2xl">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b0b12] p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                <MapPin className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                Location · Live
              </div>
              <div className="mt-5">
                <p className="font-display text-2xl font-semibold text-white">{localTime}</p>
                <p className="mt-1 text-xs text-zinc-400">Bhubaneswar, Odisha · IST</p>
              </div>
            </div>
          </TiltCard3D>

          <TiltCard3D maxTilt={5} className="rounded-2xl">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b0b12] p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                <Briefcase className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                Industry
              </div>
              <div className="mt-5">
                <p className="font-display text-2xl font-semibold text-white">{PROFILE.company}</p>
                <p className="mt-1 text-xs text-zinc-400">Real Estate CRM &amp; Fintech Apps</p>
              </div>
            </div>
          </TiltCard3D>

          <TiltCard3D maxTilt={5} className="rounded-2xl">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b0b12] p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                <GraduationCap className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                Education
              </div>
              <div className="mt-5">
                <p className="font-display text-2xl font-semibold text-white">8.2 / 10 CGPA</p>
                <p className="mt-1 text-xs text-zinc-400">B.Tech CSE · 2022–2026</p>
              </div>
            </div>
          </TiltCard3D>

          <TiltCard3D maxTilt={5} className="rounded-2xl">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b0b12] p-5">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                <span className="inline-flex items-center gap-2">
                  <GithubIcon className="h-3.5 w-3.5 text-violet-400" />
                  Quick Links
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 text-[10px] text-zinc-300 transition-colors hover:text-violet-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      Email
                    </>
                  )}
                </button>
              </div>
              <div className="mt-5 flex flex-col gap-2 text-xs">
                <a
                  href="https://github.com/priyaguru456/Nexusops-Ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between text-zinc-200 transition-colors hover:text-violet-300"
                >
                  <span>NexusOps AI</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/priyaguru456/ElectroStock-Web"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between text-zinc-200 transition-colors hover:text-violet-300"
                >
                  <span>ElectroStock</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/priyaguru456/API_Watch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between text-zinc-200 transition-colors hover:text-violet-300"
                >
                  <span>APIWatch</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}
