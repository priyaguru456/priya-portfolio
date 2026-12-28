import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldAlert,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../data/portfolio';
import { GithubIcon } from './BrandIcons';
import { ProjectMockup } from './ProjectMockup';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
  onNavigate,
}: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onNavigate) onNavigate('prev');
      if (e.key === 'ArrowRight' && onNavigate) onNavigate('next');
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/12 bg-[#0b0b11] p-6 shadow-2xl sm:p-8 lg:p-10"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-300">
                  {project.index} · {project.category}
                </p>
                <h3
                  id="case-study-title"
                  className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl"
                >
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project case study"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6">
              <ProjectMockup type={project.visualType} alt={`${project.name} preview interface`} />
            </div>

            {project.disclaimer ? (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/20 bg-amber-500/[0.05] px-4 py-3 text-xs leading-relaxed text-amber-200/90">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                <span>{project.disclaimer}</span>
              </div>
            ) : null}

            <div className="mt-8 grid gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
                  Overview
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {project.overview}
                </p>

                <h4 className="mt-7 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
                  Key Areas Shown
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-5">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#060609] transition-colors hover:bg-violet-100"
                    >
                      <GithubIcon className="h-4 w-4" aria-hidden="true" />
                      View Source on GitHub
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium text-white transition-colors hover:border-violet-400/50"
                    >
                      Open Live Demo
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex h-11 items-center justify-center rounded-full border border-white/12 px-5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </div>

            {onNavigate ? (
              <div className="mt-9 flex items-center justify-between border-t border-white/[0.08] pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-violet-400/50 hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous Project
                </button>
                <span className="hidden font-mono text-[11px] text-zinc-500 sm:inline">
                  Use ← / → arrow keys to browse
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-violet-400/50 hover:text-white"
                >
                  Next Project
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
