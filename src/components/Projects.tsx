import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { ImageWithFallback } from './ImageWithFallback';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ProjectsProps {
  projects: ProjectItem[];
  onGithubNotice: (projectTitle: string) => void;
}

const FILTER_TABS = ['All', 'AI Applications', 'Full-Stack', 'Business Web', 'Concepts'] as const;
type FilterValue = (typeof FILTER_TABS)[number];

export function Projects({ projects, onGithubNotice }: ProjectsProps) {
  const [filter, setFilter] = useState<FilterValue>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const reduced = useReducedMotion();

  const visibleProjects =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selectedProject) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-white/[0.08] bg-[#090909] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#3B82F6]">03. Featured Projects</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F5F5] md:text-4xl">
              Selected builds and application concepts.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              Each entry distinguishes implemented functionality from planned scope and unlinked
              repositories. Managed through centralized portfolio data.
            </p>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#111111] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[#2563EB] text-[#F5F5F5]'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Balanced Project Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#171717] transition-colors duration-200 hover:border-white/[0.18]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#111111] text-left"
                aria-label={`Open details for ${project.title}`}
              >
                <ImageWithFallback
                  src={project.imageUrl}
                  alt={`${project.title} — ${project.categoryLabel}`}
                  title={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-transparent to-transparent"
                />
              </button>

              <div className="flex flex-1 flex-col p-6">
                {/* Clean unboxed metadata kicker */}
                <div className="flex items-center justify-between gap-4 text-xs text-[#A1A1AA]">
                  <span>{project.stage}</span>
                  <span className="font-mono tabular-nums">{project.index}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#F5F5F5]">
                  {project.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#A1A1AA]">
                  {project.shortDescription}
                </p>

                {/* Zero-pill technology line */}
                <p className="mt-5 border-t border-white/[0.06] pt-4 text-xs text-[#A1A1AA]">
                  {project.technologies.join(' · ')}
                </p>

                {/* Functional Card Controls */}
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#3B82F6]"
                  >
                    View Project
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F5F5] underline decoration-white/25 underline-offset-4 whitespace-nowrap shrink-0 transition-colors hover:decoration-[#3B82F6]"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-[#A1A1AA]/70 whitespace-nowrap shrink-0">
                      Demo URL pending
                    </span>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] whitespace-nowrap shrink-0 transition-colors hover:text-[#F5F5F5]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onGithubNotice(project.title)}
                      className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] whitespace-nowrap shrink-0 transition-colors hover:text-[#F5F5F5]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Repo Note
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Fullscreen Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm md:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#111111] shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#111111]/95 px-6 py-4 backdrop-blur-sm">
                <div className="text-xs text-[#A1A1AA]">
                  <span>{selectedProject.categoryLabel}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{selectedProject.stage}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] text-[#A1A1AA] transition-colors hover:bg-white/[0.06] hover:text-[#F5F5F5]"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#090909]">
                <ImageWithFallback
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  title={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-8 p-6 md:p-8">
                <div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl font-bold tracking-tight text-[#F5F5F5] md:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] md:text-base">
                    {selectedProject.fullDescription}
                  </p>
                  <p className="mt-4 text-xs text-[#A1A1AA]">
                    Stack: <span className="text-[#F5F5F5]">{selectedProject.technologies.join(' · ')}</span>
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-6 md:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-semibold text-[#F5F5F5]">Implemented Features</h4>
                    <ul className="mt-3 space-y-2 text-sm text-[#A1A1AA]">
                      {selectedProject.implementedFeatures.map((feat) => (
                        <li key={feat} className="leading-relaxed">
                          — {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-[#F5F5F5]">
                      Concept Scope &amp; Pending Items
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-[#A1A1AA]">
                      {selectedProject.plannedOrConceptFeatures.map((note) => (
                        <li key={note} className="leading-relaxed">
                          — {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-white/[0.08] pt-6">
                  <h4 className="text-sm font-semibold text-[#F5F5F5]">Architecture Note</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {selectedProject.architectureNote}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:bg-[#3B82F6]"
                    >
                      Open Live Project
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  <span className="text-xs text-[#A1A1AA]">{selectedProject.githubNote}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
