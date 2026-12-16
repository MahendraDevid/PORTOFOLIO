"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Award } from "lucide-react";

export interface TimelineEntry {
  period: string;
  title: string;
  subtitle: string;
  badge?: string;
  award?: string;
  description: string;
  highlights?: string[];
  tags?: string[];
}

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative pl-5 sm:pl-10">
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-2 sm:left-4 w-[2px] bg-[var(--border-glass)]"
      />

      <motion.div
        aria-hidden="true"
        style={{ height: lineHeight }}
        className="absolute top-2 left-2 sm:left-4 w-[2.5px] origin-top rounded-full bg-gradient-to-b from-[#71C9CE] via-[#71C9CE] to-[#134E4A]"
      />

      <div className="space-y-6 sm:space-y-8">
        {entries.map((entry, idx) => (
          <motion.div
            key={`${entry.title}-${entry.period}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: idx * 0.04 }}
            className="relative"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[19px] sm:-left-[30px] top-6 flex h-3.5 w-3.5 sm:h-4 sm:w-4 items-center justify-center rounded-full bg-[var(--bg-canvas)] border-2 border-[#71C9CE] shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#134E4A] dark:bg-[#71C9CE]" />
            </span>

            <div className="rounded-[1.5rem] sm:rounded-[1.75rem] glass-panel p-5 sm:p-6 transition-all hover:border-[#71C9CE]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  {entry.period}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {entry.award && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#CBF1F5] dark:bg-[#112938] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)] border border-[#71C9CE]">
                      <Award className="h-3 w-3 text-[#71C9CE]" />
                      {entry.award}
                    </span>
                  )}
                  {entry.badge && (
                    <span className="rounded-full gradient-accent-btn px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
                      {entry.badge}
                    </span>
                  )}
                </div>
              </div>

              <h3 className="mt-2.5 text-xl sm:text-2xl font-normal text-[var(--text-primary)] leading-snug">
                {entry.title}
              </h3>
              <p className="mt-0.5 text-sm font-semibold text-[var(--text-secondary)]">
                {entry.subtitle}
              </p>

              <p className="mt-3 max-w-prose text-sm leading-relaxed text-[var(--text-muted)]">
                {entry.description}
              </p>

              {entry.highlights && entry.highlights.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {entry.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#71C9CE]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              )}

              {entry.tags && entry.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg glass-panel-alt px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-primary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
