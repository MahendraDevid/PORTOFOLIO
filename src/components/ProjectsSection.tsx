"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Figma, FolderGit2, Github } from "lucide-react";
import {
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { MagneticTiltCard } from "@/components/ui/MagneticTiltCard";
import { ProjectModal } from "@/components/ProjectModal";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-6xl px-6 md:px-10 py-24 md:py-32 scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 sm:mb-12 flex flex-col gap-5 sm:gap-6 border-b border-[var(--border-glass)] pb-6 sm:pb-8 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
            03 // Engineering &amp; Product Case Studies
          </span>
          <h2 className="mt-2 text-4xl font-normal text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Featured <span className="italic gradient-heading-accent">Projects</span>
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex w-full md:w-auto flex-wrap gap-1 rounded-2xl sm:rounded-full glass-panel-alt p-1.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative min-h-[40px] rounded-full px-3.5 py-2 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-colors ${
                  isActive
                    ? "text-[#0F172A]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full gradient-accent-btn shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const spanClass =
              project.featuredSize === "wide"
                ? "md:col-span-7"
                : "md:col-span-5";
            const subtleTilt =
              index % 2 === 0 ? "md:-rotate-[0.4deg]" : "md:rotate-[0.4deg]";

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={`${spanClass} ${subtleTilt}`}
              >
                <MagneticTiltCard className="group flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full glass-panel-alt px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        <FolderGit2 className="h-3.5 w-3.5 text-[#71C9CE]" />
                        {project.category}
                      </span>
                      <span className="font-mono text-xs font-semibold uppercase text-[var(--text-secondary)]">
                        {project.year}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="mt-5 block w-full text-left"
                    >
                      <h3 className="flex items-center justify-between text-2xl sm:text-3xl font-normal text-[var(--text-primary)] transition-colors group-hover:text-[var(--text-secondary)]">
                        <span>{project.title}</span>
                        <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </h3>
                    </button>

                    {/* Mini Case Study: Role & Key Outcome */}
                    <div className="mt-3 space-y-2 rounded-2xl bg-[var(--surface-glass-alt)] p-3.5 border border-[var(--border-glass)]">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                        Role: <span className="text-[var(--text-primary)]">{project.role}</span>
                      </p>
                      <p className="flex items-start gap-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#71C9CE]" />
                        <span>
                          <strong className="font-semibold text-[var(--text-primary)]">
                            Key Outcome:
                          </strong>{" "}
                          {project.outcome}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg glass-panel-alt px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border-glass)] pt-4">
                      <div className="flex items-center gap-2">
                        {project.websiteUrl && (
                          <a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full gradient-accent-btn px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-opacity hover:opacity-90"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              aria-hidden="true"
                              className="h-3.5 w-3.5"
                            >
                              <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-8.46 10c0-1.26.28-2.45.77-3.52l4.24 11.61A8.477 8.477 0 0 1 3.54 12zm8.46 8.46c-.82 0-1.61-.12-2.36-.34l2.51-7.29 2.57 7.04c.02.04.04.08.06.11a8.436 8.436 0 0 1-2.78.48zm1.16-12.42c.5-.03.95-.08.95-.08.45-.05.4-.71-.05-.68 0 0-1.35.11-2.22.11-.82 0-2.19-.11-2.19-.11-.45-.03-.5.66-.05.68 0 0 .42.05.87.08l1.3 3.56-1.83 5.48-3.04-9.04c.5-.03.95-.08.95-.08.45-.05.4-.71-.05-.68 0 0-1.35.11-2.22.11-.16 0-.34 0-.53-.01A8.458 8.458 0 0 1 12 3.54c2.2 0 4.21.84 5.71 2.22-.04 0-.07-.01-.11-.01-.82 0-1.4.71-1.4 1.48 0 .68.4 1.26.82 1.94.32.55.68 1.26.68 2.29 0 .71-.27 1.54-.63 2.69l-.83 2.76-3.08-9.15zm4.96 10.74 2.55-7.38c.48-1.19.63-2.14.63-2.99 0-.31-.02-.59-.06-.86a8.437 8.437 0 0 1 1.23 4.39c0 3.09-1.66 5.8-4.35 6.84z" />
                            </svg>
                            <span>WordPress</span>
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full gradient-accent-btn px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-opacity hover:opacity-90"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.itchUrl && (
                          <a
                            href={project.itchUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full glass-panel-alt px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[#71C9CE]"
                          >
                            <span>ITCH IO</span>
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="min-h-[40px] px-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] underline decoration-[#71C9CE] decoration-2 underline-offset-4 transition-opacity hover:opacity-75"
                      >
                        Case Study →
                      </button>
                    </div>
                  </div>
                </MagneticTiltCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Dedicated GitHub Closing Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10"
      >
        <MagneticTiltCard
          tiltStrength={4}
          magneticStrength={4}
          className="flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-9"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Open Source &amp; Repositories
            </span>
            <h3 className="mt-1.5 text-3xl font-normal text-[var(--text-primary)]">
              More Code &amp; Experiments on{" "}
              <span className="italic gradient-heading-accent">GitHub</span>
            </h3>
            <p className="mt-1.5 max-w-xl text-[15px] text-[var(--text-muted)]">
              Jelajahi repositori kode sumber, proyek Django &amp; Laravel,
              skrip analisis data Python, dan eksperimen lainnya di GitHub.
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full sm:w-auto justify-center shrink-0 items-center gap-2.5 rounded-full gradient-accent-btn px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <Github className="h-4 w-4" />
            <span>github.com/MahendraDevid</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </MagneticTiltCard>
      </motion.div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
