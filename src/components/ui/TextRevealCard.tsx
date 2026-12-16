"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface TextRevealCardProps {
  text: string;
  revealText: string;
  eyebrow?: string;
  hint?: string;
}

export function TextRevealCard({
  text,
  revealText,
  eyebrow = "Editorial Statement",
  hint = "Hover or tap to reveal",
}: TextRevealCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [widthPercent, setWidthPercent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const updatePercentFromClientX = (clientX: number) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setWidthPercent(Math.max(0, Math.min(100, pct)));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    updatePercentFromClientX(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      setIsHovered(true);
      updatePercentFromClientX(e.touches[0].clientX);
    }
  };

  const handleTapToggle = () => {
    setIsHovered((prev) => {
      const next = !prev;
      setWidthPercent(next ? 100 : 0);
      return next;
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setWidthPercent(0);
      }}
      onTouchMove={handleTouchMove}
      onClick={handleTapToggle}
      className="relative mx-auto w-full overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] glass-panel p-5 sm:p-10 lg:p-12 cursor-pointer md:cursor-ew-resize select-none"
    >
      <div className="mb-3 sm:mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
          {eyebrow}
        </span>
        <span className="font-mono text-[10px] sm:text-[11px] text-[var(--text-muted)]">
          {hint}
        </span>
      </div>

      <div className="relative flex min-h-[84px] sm:min-h-[110px] items-center overflow-hidden py-2">
        <p className="font-display text-2xl sm:text-4xl lg:text-5xl text-[var(--text-muted)]/55 leading-[1.1] tracking-[-0.02em]">
          {text}
        </p>

        <motion.div
          animate={{
            clipPath: isHovered
              ? `inset(0 ${100 - widthPercent}% 0 0)`
              : "inset(0 100% 0 0)",
          }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="absolute inset-0 flex items-center glass-panel-alt pr-3 sm:pr-4"
        >
          <p className="font-display italic text-2xl sm:text-4xl lg:text-5xl gradient-heading-accent leading-[1.1] tracking-[-0.02em]">
            {revealText}
          </p>
        </motion.div>

        {isHovered && (
          <div
            aria-hidden="true"
            style={{ left: `${widthPercent}%` }}
            className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#71C9CE] via-[#38BDF8] to-[#71C9CE] shadow-[0_0_14px_rgba(113,201,206,0.9)]"
          />
        )}
      </div>
    </div>
  );
}
