"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import type { DesignWorkItem } from "@/data/designs";
import { DesignArtworkPreview } from "@/components/DesignArtworkPreview";

interface GalleryLightboxModalProps {
  work: DesignWorkItem | null;
  onClose: () => void;
}

export function GalleryLightboxModal({
  work,
  onClose,
}: GalleryLightboxModalProps) {
  useEffect(() => {
    if (!work) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [work, onClose]);

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-3 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[1.75rem] glass-panel md:grid-cols-12 md:overflow-hidden"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 rounded-full glass-panel-alt p-2 text-[var(--text-primary)] transition-colors hover:border-[#71C9CE]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center justify-center md:col-span-7 border-b md:border-b-0 md:border-r border-[var(--border-glass)]">
              <DesignArtworkPreview work={work} mode="lightbox" />
            </div>

            <div className="flex flex-col justify-between glass-panel-alt p-5 sm:p-7 md:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 pr-8 font-mono text-[11px] text-[var(--text-secondary)]">
                  <span className="rounded-full gradient-accent-btn px-2.5 py-0.5 font-bold">
                    {work.category}
                  </span>
                  <span>{work.year}</span>
                </div>

                <h3
                  id="lightbox-title"
                  className="mt-4 text-2xl sm:text-3xl font-normal leading-snug text-[var(--text-primary)]"
                >
                  {work.title}
                </h3>

                <p className="mt-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  {work.role}
                </p>

                <p className="mt-1 font-display italic text-lg text-[var(--text-muted)]">
                  {work.client}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                  {work.caption}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-[var(--border-glass)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {work.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg glass-panel px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {work.externalUrl && (
                  <a
                    href={work.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full gradient-accent-btn px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider shadow-sm transition-all hover:-translate-y-0.5"
                  >
                    <span>{work.externalLabel ?? "View External Link"}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
