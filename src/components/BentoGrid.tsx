"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  EDUCATION,
  MARQUEE_TECH,
  PROFILE,
  SKILL_GROUPS,
  TIMELINE_EXPERIENCES,
} from "@/data/portfolio";
import { ContainerTextFlip } from "@/components/ui/ContainerTextFlip";
import { MagneticTiltCard } from "@/components/ui/MagneticTiltCard";
import { Timeline, type TimelineEntry } from "@/components/ui/Timeline";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

const TIMELINE_FILTERS = [
  "All",
  "Work Internship",
  "Academic Teaching",
  "Leadership",
] as const;

export function BentoGrid() {
  const [timelineFilter, setTimelineFilter] =
    useState<(typeof TIMELINE_FILTERS)[number]>("All");

  const filteredRecords =
    timelineFilter === "All"
      ? TIMELINE_EXPERIENCES
      : TIMELINE_EXPERIENCES.filter((item) => item.category === timelineFilter);

  const timelineEntries: TimelineEntry[] = filteredRecords.map((exp) => ({
    period: exp.period,
    title: exp.role,
    subtitle: exp.company,
    badge: exp.category,
    award: exp.award,
    description: exp.description,
    highlights: exp.highlights,
    tags: exp.tags,
  }));

  return (
    <section
      id="about"
      className="relative mx-auto max-w-6xl px-6 md:px-10 py-24 md:py-32"
    >
      <motion.div
        {...reveal}
        className="mb-12 sm:mb-14 flex flex-col justify-between gap-4 sm:gap-6 border-b border-[var(--border-glass)] pb-6 sm:pb-8 md:flex-row md:items-end"
      >
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
            01 // Curriculum Vitae Dossier
          </span>
          <h2 className="mt-2 text-4xl font-normal text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            About,{" "}
            <span className="italic gradient-heading-accent">Experience</span>{" "}
            &amp; Leadership
          </h2>
        </div>
        <p className="max-w-sm text-[15px] leading-relaxed text-[var(--text-muted)]">
          Rekam jejak magang industri, asisten praktikum SMBD UPI, kepemimpinan
          BEM KEMAKOM, dan matriks keahlian teknis.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Column: About + Education + Categorized Skills Matrix & Marquee */}
        <div className="space-y-8 lg:col-span-5">
          <motion.div {...reveal} className="md:-rotate-1">
            <MagneticTiltCard className="p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full gradient-accent-btn px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5" />
                  About Me
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-secondary)]">
                  <MapPin className="h-3.5 w-3.5" />
                  {PROFILE.location}
                </span>
              </div>

              <h3 className="mt-5 flex flex-wrap items-center gap-2 text-2xl sm:text-3xl font-normal leading-snug text-[var(--text-primary)]">
                <span>Collaborative</span>
                <ContainerTextFlip
                  words={["Builder", "Analyst", "Designer", "Mentor"]}
                  interval={2600}
                  className="text-2xl sm:text-3xl font-display italic text-[var(--text-secondary)]"
                />
              </h3>
              <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-[var(--text-muted)]">
                Terbiasa belajar lewat praktik langsung—menjembatani arsitektur
                backend yang rapi, ketajaman analisis data, bimbingan praktikum
                basis data, serta arahan desain kreatif yang berorientasi
                pengguna.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--border-glass)] pt-4">
                <div>
                  <p className="font-mono text-xl font-bold text-[var(--text-primary)]">
                    3.58
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    GPA / 4.00
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-[var(--text-primary)]">
                    7+
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    CV Roles
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-[var(--text-primary)]">
                    24+
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Design Works
                  </p>
                </div>
              </div>
            </MagneticTiltCard>
          </motion.div>

          {/* Education Highlight Card */}
          <motion.div {...reveal}>
            <div className="rounded-3xl glass-panel p-6 transition-all hover:border-[#71C9CE]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full gradient-accent-btn px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Education
                </span>
                <span className="font-mono text-[11px] uppercase text-[var(--text-secondary)]">
                  {EDUCATION.period}
                </span>
              </div>
              <h4 className="mt-3 text-2xl font-normal text-[var(--text-primary)]">
                {EDUCATION.degree}
              </h4>
              <p className="mt-0.5 text-sm font-semibold text-[var(--text-secondary)]">
                {EDUCATION.institution} · GPA {EDUCATION.gpa}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {EDUCATION.focus}
              </p>
            </div>
          </motion.div>

          {/* Categorized Skills & Tech Stack Matrix + Marquee */}
          <motion.div
            {...reveal}
            id="skills"
            className="scroll-mt-24 md:rotate-[0.6deg]"
          >
            <MagneticTiltCard className="p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full glass-panel-alt px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                  <Code2 className="h-3.5 w-3.5 text-[#71C9CE]" />
                  Skills &amp; Tech Stack Matrix
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.title}
                    className="rounded-2xl bg-[var(--surface-glass-alt)] p-3.5 border border-[var(--border-glass)]"
                  >
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      {group.title}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-glass)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)] border border-[var(--border-glass)]"
                        >
                          <Layers className="h-3 w-3 text-[#71C9CE]" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl glass-panel-alt py-2.5">
                <div className="animate-marquee gap-4 px-2">
                  {[...MARQUEE_TECH, ...MARQUEE_TECH].map((tech, index) => (
                    <span
                      key={`${tech}-${index}`}
                      className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-semibold text-[var(--text-primary)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#71C9CE]" />
                      <span>{tech}</span>
                      <span className="text-[#71C9CE]">/</span>
                    </span>
                  ))}
                </div>
              </div>
            </MagneticTiltCard>
          </motion.div>
        </div>

        {/* Right Column: Progressive Vertical Scroll Timeline (Work, Teaching & Leadership) */}
        <div id="experience" className="lg:col-span-7 scroll-mt-24">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Experience, Teaching &amp; Leadership Timeline
            </span>

            <div className="flex flex-wrap gap-1.5">
              {TIMELINE_FILTERS.map((filter) => {
                const isActive = timelineFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setTimelineFilter(filter)}
                    className={`min-h-[36px] rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-all ${
                      isActive
                        ? "gradient-accent-btn shadow-sm"
                        : "glass-panel-alt text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <Timeline entries={timelineEntries} />
        </div>
      </div>
    </section>
  );
}
