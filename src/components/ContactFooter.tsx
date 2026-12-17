"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUp,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ContainerTextFlip } from "@/components/ui/ContainerTextFlip";
import { MagneticTiltCard } from "@/components/ui/MagneticTiltCard";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="relative mx-auto max-w-6xl px-6 md:px-10 pt-12 pb-20 scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <MagneticTiltCard
          tiltStrength={4}
          magneticStrength={4}
          className="p-6 sm:p-12 lg:p-14 text-center"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
            04 // Let&apos;s Collaborate
          </span>
          <h2 className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-4xl font-normal text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            <span>Ready to</span>
            <ContainerTextFlip
              words={["Create", "Build", "Analyze", "Design"]}
              interval={2400}
              className="text-4xl sm:text-5xl lg:text-6xl font-display italic text-[var(--text-secondary)] px-4 py-1"
            />
            <span>Together?</span>
          </h2>
          <p className="mx-auto mt-3 max-w-prose text-[15px] sm:text-base text-[var(--text-muted)]">
            Terbuka untuk kesempatan magang, proyek pengembangan software,
            analisis data, maupun eksplorasi desain grafis &amp; UI/UX.
          </p>

          <div className="mt-7 sm:mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="relative inline-flex min-h-[44px] max-w-full flex-wrap items-center justify-center gap-2 sm:gap-3 rounded-full gradient-accent-btn px-5 py-3 sm:px-6 sm:py-3.5 font-mono text-xs sm:text-sm font-semibold border border-[var(--border-glass)] shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span className="break-all">{PROFILE.email}</span>
              <span className="ml-1 inline-flex items-center gap-1 rounded-full bg-white/40 px-2.5 py-0.5 text-xs">
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>

            <AnimatePresence>
              {copied && (
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  role="status"
                  aria-live="polite"
                  className="rounded-full glass-panel-alt px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--text-secondary)] border border-[#71C9CE]"
                >
                  Copied!
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-3 font-mono text-[11px] text-[var(--text-muted)]">
            Alternate email:{" "}
            <a
              href={`mailto:${PROFILE.altEmail}`}
              className="underline decoration-[#71C9CE] hover:text-[var(--text-primary)]"
            >
              {PROFILE.altEmail}
            </a>
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full glass-panel-alt px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[#71C9CE]"
            >
              <Github className="h-4 w-4 text-[#71C9CE]" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full glass-panel-alt px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[#71C9CE]"
            >
              <Linkedin className="h-4 w-4 text-[#71C9CE]" />
              <span>LinkedIn</span>
            </a>
            
            <a
              href={PROFILE.instagramMade}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full glass-panel-alt px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[#71C9CE]"
            >
              <Instagram className="h-4 w-4 text-[#71C9CE]" />
              <span>@modemade_</span>
            </a>

            <a
              href={PROFILE.instagramKemakom}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full glass-panel-alt px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[#71C9CE]"
            >
              <Instagram className="h-4 w-4 text-[#71C9CE]" />
              <span>@kemakomupi</span>
            </a>

            <a
              href={PROFILE.instagramGcc}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full glass-panel-alt px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[#71C9CE]"
            >
              <Instagram className="h-4 w-4 text-[#71C9CE]" />
              <span>@gced_isolaedu</span>
            </a>

          </div>
        </MagneticTiltCard>
      </motion.div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-glass)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}. Crafted with editorial
          clarity.
        </p>

        <div className="flex items-center gap-4">
          <span className="font-mono uppercase tracking-wider text-[var(--text-secondary)]">
            UPI Computer Science · Bandung
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full glass-panel-alt px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[#71C9CE]"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#71C9CE]" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
