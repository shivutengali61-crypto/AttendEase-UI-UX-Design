'use client';

import React, { useEffect, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { ArrowUpRight, Check, Github, Layers, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectImageKey,
  type ProjectItem,
} from '@/data/portfolio';
import { filterProjects } from '@/lib/portfolio-logic';
import { MechanicalFocus } from '@/components/MechanicalFocus';

import learnsenseImg from '@/src/assets/images/project_learnsense_ai_1796407592169.jpg';
import roadsafeImg from '@/src/assets/images/project_roadsafe_dashboard_1796407592991.jpg';
import taskflowImg from '@/src/assets/images/project_taskflow_pro_1796407594869.jpg';
import hotelImg from '@/src/assets/images/project_hotel_reservation_1796407594553.jpg';

const PROJECT_IMAGES: Record<ProjectImageKey, StaticImageData> = {
  learnsense: learnsenseImg,
  roadsafe: roadsafeImg,
  taskflow: taskflowImg,
  hotel: hotelImg,
};

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(PROJECTS, selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Header + Category Filter Bar */}
      <MechanicalFocus className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">
            03. Selected Projects
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-[#0A0B0D] dark:text-white sm:text-4xl">
            Applied AI, analytics, and full-stack software systems.
          </h2>
        </div>

        {/* Interactive Category Filter Segmented Control */}
        <div className="flex flex-col items-start gap-2 md:items-end">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-black/10 bg-white p-1 dark:border-white/[0.08] dark:bg-[#0F1012]"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  className={`min-h-[36px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00] ${
                    isSelected
                      ? 'bg-[#0A0B0D] text-white dark:bg-[#C8FF00] dark:text-[#050505]'
                      : 'text-[#525866] hover:text-[#0A0B0D] dark:text-[#8E9299] dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <span
            data-testid="project-count"
            className="font-mono text-xs text-[#525866] dark:text-[#8E9299] tabular-nums"
          >
            Showing {visibleProjects.length} of {PROJECTS.length} projects
          </span>
        </div>
      </MechanicalFocus>

      {/* Project Cards Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project, index) => {
          const imageAsset = PROJECT_IMAGES[project.imageKey];
          const imageFailed = Boolean(failedImages[project.id]);

          return (
            <MechanicalFocus key={project.id} delay={index * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition-colors duration-200 hover:border-black/25 dark:border-white/[0.08] dark:bg-[#0F1012] dark:hover:border-[#C8FF00]/40">
                {/* Project Visual with Zero-Broken-Image Fallback */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0B0D]">
                  {!imageFailed ? (
                    <Image
                      src={imageAsset}
                      alt={`${project.title} — ${project.tagline}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0F1012] to-[#1A1D14] p-6 text-center">
                      <Layers className="h-6 w-6 text-[#C8FF00]" />
                      <span className="font-mono text-xs text-white/80">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
                  />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Quiet unboxed metadata line */}
                    <div className="font-mono text-xs text-[#525866] dark:text-[#8E9299] tabular-nums">
                      <span>{project.category}</span>
                      <span className="mx-2" aria-hidden="true">
                        ·
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#0A0B0D] dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#4D6800] dark:text-[#C8FF00]">
                      {project.tagline}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#525866] dark:text-[#8E9299]">
                      {project.description}
                    </p>

                    {/* Key Features */}
                    <ul className="mt-4 space-y-1.5 text-sm text-[#25282E] dark:text-white/85">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4D6800] dark:text-[#C8FF00]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack + Action Row */}
                  <div className="mt-6 border-t border-black/[0.07] pt-4 dark:border-white/[0.08]">
                    <p className="font-mono text-xs text-[#525866] dark:text-[#8E9299]">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-4">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#0A0B0D] transition-colors hover:text-[#4D6800] dark:text-white dark:hover:text-[#C8FF00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF00]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub Profile</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                        </a>

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#4D6800] hover:underline dark:text-[#C8FF00]"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`Inspect details for ${project.title}`}
                        className="inline-flex min-h-[36px] items-center whitespace-nowrap rounded-lg border border-black/10 px-3 py-1.5 text-xs font-medium text-[#0A0B0D] transition-colors hover:bg-black/5 dark:border-white/10 dark:text-white dark:hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
                      >
                        Inspect Details
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </MechanicalFocus>
          );
        })}
      </div>

      {/* Accessible Project Detail Dialog */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-black/10 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#0F1012] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">
                    {activeProject.category} · {activeProject.year}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0A0B0D] dark:text-white"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#525866] dark:text-[#8E9299]">
                    {activeProject.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-[#0A0B0D] transition-colors hover:bg-black/5 dark:border-white/10 dark:text-white dark:hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#25282E] dark:text-white/85">
                <p>{activeProject.description}</p>

                <div className="border-t border-black/[0.08] pt-4 dark:border-white/[0.08]">
                  <div className="font-mono text-xs text-[#525866] dark:text-[#8E9299]">
                    Architecture Notes
                  </div>
                  <p className="mt-2">{activeProject.architectureSummary}</p>
                </div>

                <div className="border-t border-black/[0.08] pt-4 dark:border-white/[0.08]">
                  <div className="font-mono text-xs text-[#525866] dark:text-[#8E9299]">
                    Key Capabilities
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {activeProject.features.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4D6800] dark:text-[#C8FF00]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-black/[0.08] pt-4 dark:border-white/[0.08]">
                  <div className="font-mono text-xs text-[#525866] dark:text-[#8E9299]">
                    Technologies Used
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-[#0A0B0D] dark:text-white">
                    {activeProject.technologies.join(' · ')}
                  </p>
                  <p className="mt-2 text-xs text-[#525866] dark:text-[#8E9299]">
                    {activeProject.statusNote}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-black/[0.08] pt-5 dark:border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="min-h-[40px] rounded-full border border-black/15 px-4 py-2 text-xs font-medium text-[#0A0B0D] transition-colors hover:bg-black/5 dark:border-white/15 dark:text-white dark:hover:bg-white/[0.06]"
                >
                  Close
                </button>
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#C8FF00] px-5 py-2 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#d4ff33]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>View GitHub Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
