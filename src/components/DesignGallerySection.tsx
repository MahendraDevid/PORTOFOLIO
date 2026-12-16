"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Expand,
  ExternalLink,
  Instagram,
  Move,
  Palette,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  CATEGORY_SOCIAL_LINKS,
  DESIGN_CATEGORIES,
  DESIGN_GALLERY,
  type DesignCategory,
  type DesignWorkItem,
} from "@/data/designs";
import { DraggableCard } from "@/components/ui/DraggableCard";
import { DesignArtworkPreview } from "@/components/DesignArtworkPreview";
import { GalleryLightboxModal } from "@/components/GalleryLightboxModal";

const SIGNATURE_ROTATIONS = [-2.5, 2, -1.5, 2.5, -1.8];

export function DesignGallerySection() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const [resetKey, setResetKey] = useState(0);
  const [activeCategory, setActiveCategory] = useState<DesignCategory>("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedWork, setSelectedWork] = useState<DesignWorkItem | null>(null);

  const signatureWorks = DESIGN_GALLERY.filter((item) => item.isSignature);

  const filteredWorks =
    activeCategory === "All"
      ? DESIGN_GALLERY
      : DESIGN_GALLERY.filter((item) => item.category === activeCategory);

  const getCategoryCount = (category: DesignCategory) =>
    category === "All"
      ? DESIGN_GALLERY.length
      : DESIGN_GALLERY.filter((item) => item.category === category).length;

  const activeSocialLink = CATEGORY_SOCIAL_LINKS[activeCategory];

  return (
    <section
      id="gallery"
      className="relative mx-auto max-w-6xl px-6 md:px-10 py-24 md:py-32 scroll-mt-20"
    >
      {/* Editorial Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--border-glass)] pb-6 sm:pb-8 md:flex-row md:items-end"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
            <Palette className="h-3.5 w-3.5" />
            02 // Visual Showcase ({DESIGN_GALLERY.length} Works)
          </span>
          <h2 className="mt-2 text-4xl font-normal text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Design <span className="italic gradient-heading-accent">Gallery</span>
          </h2>
        </div>

        <div className="flex flex-col items-start gap-2 md:items-end">
          <p className="max-w-md text-[15px] leading-relaxed text-[var(--text-muted)] md:text-right">
            Karya UI/UX &amp; desain grafis{" "}
            <span className="font-semibold text-[var(--text-primary)]">
              GasMancing, Clash Combo, GCC Indonesia,
            </span>{" "}
            dan{" "}
            <span className="font-semibold text-[var(--text-primary)]">
              BEM KEMAKOM
            </span>
            .
          </p>

          {/* Direct Instagram Verification Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href="https://www.instagram.com/kemakomupi/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full glass-panel-alt px-3 py-1 font-mono text-[11px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[#71C9CE] hover:text-[var(--text-primary)]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#71C9CE]" />
              <span>@kemakomupi</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://www.instagram.com/gced_isolaedu/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full glass-panel-alt px-3 py-1 font-mono text-[11px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[#71C9CE] hover:text-[var(--text-primary)]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#71C9CE]" />
              <span>@gced_isolaedu</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* PART 1: Top Showcase — Draggable Card Workspace (5 Signature Highlights) */}
      <div className="mb-14">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full gradient-accent-btn px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider">
              <Sparkles className="h-3 w-3" />
              Signature Highlights
            </span>
            <span className="hidden md:inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
              <Move className="h-3.5 w-3.5 text-[#71C9CE]" />
              Drag artboards or click to inspect
            </span>
          </div>

          <button
            type="button"
            onClick={() => setResetKey((k) => k + 1)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full glass-panel-alt px-4 py-1.5 font-mono text-[11px] font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[#71C9CE]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#71C9CE]" />
            <span>Reset Layout</span>
          </button>
        </div>

        <div
          ref={showcaseRef}
          className="relative overflow-hidden rounded-2xl border border-[#A6E3E9] bg-[#CBF1F5]/40 dark:bg-[#0C1C28]/55 p-4 sm:p-6 bg-editorial-dots"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {signatureWorks.map((work, index) => (
              <DraggableCard
                key={`${work.id}-${resetKey}`}
                containerRef={showcaseRef}
                initialRotate={
                  SIGNATURE_ROTATIONS[index % SIGNATURE_ROTATIONS.length]
                }
                resetKey={resetKey}
                onCardClick={() => setSelectedWork(work)}
                className="group flex flex-col bg-[#FFFFFF] dark:bg-[#0F2332] p-2.5 pb-3"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--border-glass)] bg-[#E3FDFD] dark:bg-[#07131E] flex items-center justify-center">
                  <img
                    src={encodeURI(work.image)}
                    alt={`${work.category} - ${work.title}`}
                    loading="lazy"
                    className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full gradient-accent-btn opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
                  >
                    <Expand className="h-3 w-3" />
                  </span>
                </div>

                <div className="mt-2.5 px-1">
                  <span className="block truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    {work.category}
                  </span>
                  <p className="mt-0.5 truncate font-display text-lg text-[var(--text-primary)]">
                    {work.title}
                  </p>
                </div>
              </DraggableCard>
            ))}
          </div>
        </div>
      </div>

      {/* PART 2: Full Categorized Archive — Focus Cards (All 24 Works) */}
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Full Archive · Focus Cards ({filteredWorks.length} of{" "}
            {DESIGN_GALLERY.length})
          </span>

          {activeSocialLink ? (
            <a
              href={activeSocialLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full gradient-accent-btn px-3.5 py-1 font-mono text-[11px] font-semibold shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>{activeSocialLink.label}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          ) : (
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              Hover to focus · Click for full preview
            </span>
          )}
        </div>

        {/* 6 Animated Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter design gallery by category"
          className="mb-8 flex flex-wrap gap-2 rounded-2xl glass-panel-alt p-2"
        >
          {DESIGN_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count = getCategoryCount(category);

            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] sm:text-xs font-semibold transition-colors ${
                  isActive
                    ? "text-[#0F172A]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="designGalleryTab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl gradient-accent-btn shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span
                  className={`relative z-10 rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive
                      ? "bg-[#FFFFFF]/70 text-[#0F172A]"
                      : "bg-[#E3FDFD]/75 dark:bg-white/10 text-[var(--text-muted)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Focus Cards Masonry Grid */}
        <div className="rounded-[1.75rem] sm:rounded-[2.25rem] glass-panel-alt p-4 sm:p-7 bg-editorial-dots">
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 space-y-5">
            <AnimatePresence mode="popLayout">
              {filteredWorks.map((work) => {
                const isDimmed = hoveredId !== null && hoveredId !== work.id;

                return (
                  <motion.div
                    key={work.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={() => setHoveredId(work.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`break-inside-avoid transition-all duration-300 ${
                      isDimmed
                        ? "md:blur-[2px] md:opacity-75 md:scale-[0.985]"
                        : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedWork(work)}
                      aria-label={`Preview ${work.title} (${work.category})`}
                      className="group block w-full overflow-hidden rounded-2xl glass-panel text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#71C9CE]"
                    >
                      <div className="relative overflow-hidden border-b border-[var(--border-glass)] bg-[#FFFFFF] dark:bg-[#07131E]">
                        <DesignArtworkPreview work={work} mode="card" />

                        <span
                          aria-hidden="true"
                          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full gradient-accent-btn opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100"
                        >
                          <Expand className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      <div className="p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                            {work.category}
                          </span>
                          <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                            {work.year}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display text-xl leading-snug text-[var(--text-primary)] group-hover:text-[var(--text-secondary)] transition-colors">
                          {work.title}
                        </h3>
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <GalleryLightboxModal
        work={selectedWork}
        onClose={() => setSelectedWork(null)}
      />
    </section>
  );
}
