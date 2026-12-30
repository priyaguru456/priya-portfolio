import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { GithubIcon } from '../components/BrandIcons';
import { ProjectCaseStudyModal } from '../components/ProjectCaseStudyModal';
import { ProjectMockup } from '../components/ProjectMockup';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard3D } from '../components/TiltCard3D';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

type FilterKey = 'all' | 'industry' | 'ai-tools' | 'fullstack';
type ViewMode = 'showcase' | 'index';

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'industry', label: 'Industry' },
  { key: 'ai-tools', label: 'AI & Tools' },
  { key: 'fullstack', label: 'Full-Stack' },
];

function matchesFilter(project: ProjectItem, filter: FilterKey): boolean {
  if (filter === 'all') return true;
  if (filter === 'industry') return project.id === 'real-estate-crm' || project.id === 'fintech-application';
  if (filter === 'ai-tools') return project.id === 'nexusops-ai' || project.id === 'apiwatch';
  return (
    project.id === 'electrostock' ||
    project.id === 'teamsync' ||
    project.id === 'e-shop' ||
    project.id === 'pizza-store'
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('showcase');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const found = PROJECTS.find((p) => p.id === id);
      if (found) setActiveProject(found);
    };
    window.addEventListener('open-project-case-study', handleOpen);
    return () => window.removeEventListener('open-project-case-study', handleOpen);
  }, []);

  const visibleProjects = useMemo(
    () => PROJECTS.filter((project) => matchesFilter(project, activeFilter)),
    [activeFilter],
  );

  const featured =
    viewMode === 'showcase'
      ? visibleProjects.filter((p) => p.featured || activeFilter !== 'all')
      : [];
  const indexRows =
    viewMode === 'index'
      ? visibleProjects
      : activeFilter === 'all'
        ? visibleProjects.filter((p) => !p.featured)
        : [];

  const handleModalNavigate = (direction: 'prev' | 'next') => {
    if (!activeProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === activeProject.id);
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % PROJECTS.length
        : (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setActiveProject(PROJECTS[nextIndex]);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-white/[0.06] bg-[#050508] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div id="projects-heading">
            <SectionHeading
              index="03"
              eyebrow="Featured Work"
              title="Selected platforms built with"
              accentWord="precision."
              description="Explore PractoMind industry domains and full-stack builds with interactive 3D previews and case studies."
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Category filter pills */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1 rounded-full border border-white/[0.09] bg-[#0b0b12] p-1"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.key)}
                    className={`relative rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                      isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-violet-500/25 ring-1 ring-violet-400/35"
                      />
                    ) : null}
                    <span className="relative z-10 whitespace-nowrap">{filter.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Showcase vs Index view toggle */}
            <div
              role="group"
              aria-label="Project layout view"
              className="inline-flex items-center gap-1 rounded-full border border-white/[0.09] bg-[#0b0b12] p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('showcase')}
                aria-pressed={viewMode === 'showcase'}
                aria-label="Showcase view"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                  viewMode === 'showcase'
                    ? 'bg-white/12 text-white'
                    : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                aria-pressed={viewMode === 'index'}
                aria-label="Index list view"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                  viewMode === 'index'
                    ? 'bg-white/12 text-white'
                    : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Alternating 3D-Tilt Showcase */}
        {featured.length > 0 ? (
          <div className="mt-16 space-y-20 lg:mt-20 lg:space-y-28">
            <AnimatePresence mode="popLayout">
              {featured.map((project, idx) => {
                const isReversed = idx % 2 === 1;
                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                    className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
                  >
                    <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : ''}`}>
                      <TiltCard3D maxTilt={6} className="rounded-2xl">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          aria-label={`Open case study for ${project.name}`}
                          className="block w-full text-left"
                        >
                          <ProjectMockup
                            type={project.visualType}
                            alt={`${project.name} interface preview`}
                          />
                        </button>
                      </TiltCard3D>
                    </div>

                    <div className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : ''}`}>
                      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
                        <span className="text-violet-300">{project.index}</span>
                        <span className="h-px w-6 bg-white/15" aria-hidden="true" />
                        <span className="text-zinc-400">{project.category}</span>
                      </div>

                      <h3 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
                        {project.name}
                      </h3>

                      <p className="mt-4 text-base leading-relaxed text-zinc-400">
                        {project.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {project.disclaimer ? (
                        <p className="mt-5 text-xs leading-relaxed text-zinc-500">
                          {project.disclaimer}
                        </p>
                      ) : null}

                      <div className="mt-8 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#050508] transition-colors hover:bg-violet-100"
                        >
                          View Case Study
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-5 text-sm font-medium text-violet-200 transition-colors hover:border-violet-400/60 hover:text-white"
                          >
                            Live Demo
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : null}

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-violet-400/50 hover:text-white"
                          >
                            <GithubIcon className="h-4 w-4" aria-hidden="true" />
                            GitHub
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        ) : null}

        {/* Editorial Index Rows */}
        {indexRows.length > 0 ? (
          <div className={featured.length > 0 ? 'mt-28 border-t border-white/[0.1] pt-14' : 'mt-14'}>
            {featured.length > 0 ? (
              <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-300">
                    Additional Builds
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                    More Full-Stack Applications
                  </h3>
                </div>
                <p className="text-sm text-zinc-500">
                  Select any row to inspect features and architecture preview.
                </p>
              </div>
            ) : null}

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {indexRows.map((project) => (
                <motion.button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveProject(project)}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45 }}
                  className="group grid w-full items-center gap-4 py-7 text-left transition-colors hover:bg-white/[0.025] md:grid-cols-12 md:px-4"
                >
                  <div className="flex items-center gap-4 md:col-span-4">
                    <span className="font-mono text-xs text-zinc-500">{project.index}</span>
                    <div>
                      <h4 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-violet-300">
                        {project.name}
                      </h4>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-zinc-400 md:col-span-5">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                    <span className="font-mono text-[11px] text-zinc-400">
                      {project.technologies.slice(0, 3).join(' · ')}
                    </span>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-zinc-300 transition-all group-hover:border-violet-400/50 group-hover:bg-violet-500/15 group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <ProjectCaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onNavigate={handleModalNavigate}
      />
    </section>
  );
}
