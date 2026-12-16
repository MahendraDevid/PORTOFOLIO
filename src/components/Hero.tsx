"use client";

import React, { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDownRight,
  Award,
  Camera,
  Download,
  Github,
  Linkedin,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { BackgroundRippleEffect } from "@/components/ui/BackgroundRippleEffect";
import { ContainerTextFlip } from "@/components/ui/ContainerTextFlip";
import { TextGenerateEffect } from "@/components/ui/TextGenerateEffect";

const FOCUS_PILLS = [
  {
    id: "all",
    label: "All Roles",
    summary:
      "Mahasiswa Ilmu Komputer UPI (GPA 3.51/4.00) dengan kombinasi pengalaman Software & Backend Development, Data Analysis, Asisten Praktikum SMBD, serta UI/UX & Graphic Design.",
    skills: [
      "Python",
      "Django",
      "Vue.js",
      "SQL / MySQL",
      "Figma",
      "Best Bureau Head",
    ],
  },
  {
    id: "software",
    label: "Software & Backend",
    summary:
      "Membangun aplikasi web full-stack, integrasi OpenCV pada e-Certificate, REST API, serta mengajar praktikum Advanced SQL, PHP CRUD & Data Security.",
    skills: ["Django", "Laravel", "Vue.js", "PHP CRUD", "SQL / MySQL", "OpenCV"],
  },
  {
    id: "data",
    label: "Data Analytics",
    summary:
      "Mengumpulkan dan menstrukturkan dataset publik kantor pajak Jawa Barat via Excel serta analisis visual wilayah Bandung dengan Python.",
    skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Excel", "SQL"],
  },
  {
    id: "uiux",
    label: "UI/UX & Creative",
    summary:
      "Merancang wireframes Lo-Fi/Hi-Fi (Clash Combo), design system (GasMancing), aset visual GCC Indonesia, serta memimpin Biro Kreatif BEM KEMAKOM UPI.",
    skills: ["Figma", "Canva", "CapCut", "Design System", "Art Direction"],
  },
] as const;

export function Hero() {
  const [imgError, setImgError] = useState(false);
  const [activeFocusId, setActiveFocusId] = useState<string>("all");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const frameX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const frameY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const badgeAX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const badgeAY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const badgeBX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const badgeBY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const activeFocus =
    FOCUS_PILLS.find((p) => p.id === activeFocusId) ?? FOCUS_PILLS[0];

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden py-16 sm:py-24 md:py-32"
    >
      <BackgroundRippleEffect rows={8} cols={14} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 pointer-events-none">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Typography & Interactive Focus Switcher */}
          <div className="lg:col-span-7 pointer-events-auto">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#71C9CE]" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#134E4A] dark:bg-[#71C9CE]" />
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                {PROFILE.availability} · UPI Computer Science
              </span>
            </motion.div>

            <h1 className="text-[2.75rem] font-normal tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-[5rem] leading-[0.98]">
              <TextGenerateEffect words="Mahendra Devid" />
              <br />
              <span className="italic gradient-heading-accent">
                <TextGenerateEffect words="Putra Anwar" delay={0.2} />
              </span>
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-lg sm:text-2xl font-display text-[var(--text-secondary)]">
              <span>Crafting</span>
              <ContainerTextFlip
                words={[
                  "Software Systems",
                  "Data Visuals",
                  "UI/UX Products",
                  "Brand Identities",
                ]}
                className="text-lg sm:text-2xl font-display italic text-[var(--text-primary)]"
              />
              <span>with clarity.</span>
            </div>

            {/* Floating Role Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "Software Developer",
                "Data Analyst",
                "UI/UX Designer",
                "Best Bureau Head Awardee",
              ].map((role) => (
                <span
                  key={role}
                  className="inline-flex items-center gap-1 rounded-full glass-panel-alt px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  {role === "Best Bureau Head Awardee" && (
                    <Award className="h-3 w-3 text-[#71C9CE]" />
                  )}
                  {role}
                </span>
              ))}
            </div>

            <p className="mt-5 max-w-prose text-[15px] sm:text-base leading-relaxed text-[var(--text-muted)]">
              {PROFILE.bio}
            </p>

            {/* Interactive Focus Switcher (4 pills) */}
            <div className="mt-7 rounded-3xl glass-panel p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Explore My Focus
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {FOCUS_PILLS.map((pill) => {
                    const isActive = pill.id === activeFocusId;
                    return (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => setActiveFocusId(pill.id)}
                        className={`relative min-h-[36px] sm:min-h-[32px] rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                          isActive
                            ? "text-[#0F172A]"
                            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="heroFocusPill"
                            transition={{
                              type: "spring",
                              stiffness: 240,
                              damping: 22,
                            }}
                            className="absolute inset-0 rounded-full gradient-accent-btn"
                          />
                        )}
                        <span className="relative z-10">{pill.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFocus.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3.5 border-t border-[var(--border-glass)] pt-3"
                >
                  <p className="text-sm leading-relaxed text-[var(--text-primary)]/90">
                    {activeFocus.summary}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {activeFocus.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg glass-panel-alt px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* CTA Row with >=44px touch targets */}
            <div className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href="#projects"
                className="group col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full gradient-accent-btn px-6 py-3 text-sm font-bold border border-[var(--border-glass)] shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:w-auto"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full glass-panel-alt px-5 py-3 text-sm font-bold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[#71C9CE] sm:w-auto"
              >
                <Download className="h-4 w-4 text-[#71C9CE]" />
                <span>Download CV</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full glass-panel px-4 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[#71C9CE]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full glass-panel px-4 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[#71C9CE]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Mousemove Parallax Editorial Profile Frame */}
          <motion.div
            style={{ x: frameX, y: frameY }}
            initial={{ opacity: 0, scale: 0.94, rotate: 1.5 }}
            animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="relative mx-auto mt-2 w-full max-w-[320px] sm:max-w-[360px] lg:mt-0 lg:col-span-5 lg:max-w-[390px] pointer-events-auto"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-3 sm:-inset-6 -z-10 rounded-[42%_58%_60%_40%/46%_42%_58%_54%] opacity-75 blur-xl -rotate-6"
              style={{
                background:
                  "linear-gradient(135deg, var(--bg-grad-a), var(--bg-grad-b))",
              }}
            />

            <div className="rounded-[2rem] glass-panel p-3.5 pb-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.2rem_1rem_2.6rem_1.2rem] border border-[var(--border-glass)] bg-[var(--surface-glass-alt)]">
                {!imgError ? (
                  <img
                    src={PROFILE.profileImage}
                    alt={PROFILE.name}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center">
                    <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase text-[var(--text-secondary)]">
                      <span>Portrait Slot</span>
                      <span>UPI // CS</span>
                    </div>
                    <div className="my-auto flex flex-col items-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-[40%_60%_55%_45%/50%_45%_55%_50%] gradient-accent-btn font-display text-4xl italic shadow-md">
                        MD
                      </div>
                      <p className="mt-4 font-display italic text-2xl text-[var(--text-primary)]">
                        Mahendra Devid
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
                        <Camera className="h-3.5 w-3.5" />
                        <span>public/profile.JPG</span>
                      </p>
                    </div>
                    <div className="w-full border-t border-[var(--border-glass)] pt-2 font-mono text-[10px] uppercase text-[var(--text-secondary)]">
                      Bandung, Indonesia
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3.5 flex items-center justify-between px-1.5">
                <div>
                  <p className="font-display italic text-xl leading-none text-[var(--text-primary)]">
                    Code, Data &amp; Visuals
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Computer Science · UPI
                  </p>
                </div>
                <span className="rounded-full gradient-accent-btn px-3 py-1 font-mono text-[10px] font-semibold">
                  GPA 3.51
                </span>
              </div>
            </div>

            <motion.div
              style={{ x: badgeAX, y: badgeAY }}
              className="absolute -top-3 left-2 sm:-top-4 sm:-left-4 z-20 rounded-2xl gradient-accent-btn px-3 py-1.5 sm:px-3.5 sm:py-2 font-mono text-[10px] sm:text-[11px] font-semibold border border-[var(--border-glass)] shadow-md -rotate-3"
            >
              ✦ Best Bureau Head
            </motion.div>

            <motion.div
              style={{ x: badgeBX, y: badgeBY }}
              className="absolute -bottom-3 right-2 sm:-bottom-3 sm:-right-3 z-20 inline-flex items-center gap-1.5 rounded-full glass-panel px-3 py-1.5 sm:px-4 sm:py-2 font-mono text-[10px] sm:text-[11px] font-semibold text-[var(--text-primary)] shadow-md rotate-3"
            >
              <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#71C9CE]" />
              <span>SMBD Teaching Asst.</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
