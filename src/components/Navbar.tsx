"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeHref, setActiveHref] = useState<string>("#about");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      className="sticky top-0 z-40 w-full bg-[#E3FDFD]/85 dark:bg-[#040D15]/85 backdrop-blur-md border-b border-[#A6E3E9]/70 dark:border-[#71C9CE]/25"
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 md:px-10 py-3"
      >
        <a
          href="#"
          className="flex min-h-[44px] items-center gap-2.5 text-sm font-bold tracking-tight text-[var(--text-primary)] transition-opacity hover:opacity-80"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full gradient-accent-btn font-mono text-xs font-semibold border border-[var(--border-glass)] shadow-sm">
            MD
          </span>
          <span className="hidden sm:inline font-sans font-bold">
            {PROFILE.shortName}
          </span>
        </a>

        {/* Desktop Links with Sliding Hover Pill + Active Section Indicator */}
        <ul
          onMouseLeave={() => setHoveredIdx(null)}
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeHref === link.href;
            return (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onClick={() => setActiveHref(link.href)}
                  className={`relative z-10 flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[var(--text-primary)] font-semibold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {hoveredIdx === idx && (
                    <motion.span
                      layoutId="navHoverPill"
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 24,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#CBF1F5] dark:bg-[#112938] border border-[#A6E3E9]/70 dark:border-[#71C9CE]/30"
                    />
                  )}
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#71C9CE]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
            }
            title={
              theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-full glass-panel-alt text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[#71C9CE]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-[#71C9CE]" />
            ) : (
              <Moon className="h-4 w-4 text-[#134E4A]" />
            )}
          </button>

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full gradient-accent-btn px-4 py-2 text-xs font-bold border border-[var(--border-glass)] shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Download CV</span>
            <span className="sm:hidden">CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full glass-panel-alt text-[var(--text-primary)]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[var(--border-glass)] glass-panel px-6 py-3 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => {
                        setActiveHref(link.href);
                        setMobileOpen(false);
                      }}
                      className={`flex min-h-[44px] items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[#CBF1F5] dark:bg-[#112938] text-[var(--text-primary)] font-semibold"
                          : "text-[var(--text-secondary)] hover:bg-[var(--surface-glass-alt)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#71C9CE]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
