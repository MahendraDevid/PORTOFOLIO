"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ExternalLink, Figma, Github, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[2rem] glass-panel p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 rounded-full glass-panel-alt p-2 text-[var(--text-primary)] transition-colors hover:border-[#71C9CE]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2.5 pr-10">
              <span className="rounded-full gradient-accent-btn px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider">
                {project.category}
              </span>
              <span className="font-mono text-xs uppercase text-[var(--text-secondary)]">
                {project.year}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-4 text-3xl font-normal text-[var(--text-primary)]"
            >
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.description}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Key Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#71C9CE]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg glass-panel-alt px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-glass)] pt-5">
              {project.websiteUrl && (
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full gradient-accent-btn px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-90"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-4 w-4"
                  >
                    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-8.46 10c0-1.26.28-2.45.77-3.52l4.24 11.61A8.477 8.477 0 0 1 3.54 12zm8.46 8.46c-.82 0-1.61-.12-2.36-.34l2.51-7.29 2.57 7.04c.02.04.04.08.06.11a8.436 8.436 0 0 1-2.78.48zm1.16-12.42c.5-.03.95-.08.95-.08.45-.05.4-.71-.05-.68 0 0-1.35.11-2.22.11-.82 0-2.19-.11-2.19-.11-.45-.03-.5.66-.05.68 0 0 .42.05.87.08l1.3 3.56-1.83 5.48-3.04-9.04c.5-.03.95-.08.95-.08.45-.05.4-.71-.05-.68 0 0-1.35.11-2.22.11-.16 0-.34 0-.53-.01A8.458 8.458 0 0 1 12 3.54c2.2 0 4.21.84 5.71 2.22-.04 0-.07-.01-.11-.01-.82 0-1.4.71-1.4 1.48 0 .68.4 1.26.82 1.94.32.55.68 1.26.68 2.29 0 .71-.27 1.54-.63 2.69l-.83 2.76-3.08-9.15zm4.96 10.74 2.55-7.38c.48-1.19.63-2.14.63-2.99 0-.31-.02-.59-.06-.86a8.437 8.437 0 0 1 1.23 4.39c0 3.09-1.66 5.8-4.35 6.84z" />
                  </svg>
                  <span>Visit WordPress Site</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full gradient-accent-btn px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-90"
                >
                  <Github className="h-4 w-4" />
                  <span>View on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.itchUrl && (
                <a
                  href={project.itchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full glass-panel-alt px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[#71C9CE]"
                >
                  <span>Open in ITCH IO</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
