"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface BackgroundRippleEffectProps {
  rows?: number;
  cols?: number;
}

export function BackgroundRippleEffect({
  rows = 8,
  cols = 14,
}: BackgroundRippleEffectProps) {
  const [clickedCell, setClickedCell] = useState<{
    row: number;
    col: number;
    key: number;
  } | null>(null);

  const cells = Array.from({ length: rows * cols }, (_, idx) => ({
    row: Math.floor(idx / cols),
    col: idx % cols,
  }));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-auto absolute inset-0 z-0 overflow-hidden"
      style={{
        maskImage:
          "radial-gradient(ellipse 85% 75% at 50% 45%, black 25%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 85% 75% at 50% 45%, black 25%, transparent 100%)",
      }}
    >
      <div
        className="grid h-full w-full"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
        }}
      >
        {cells.map(({ row, col }) => {
          const distance = clickedCell
            ? Math.hypot(row - clickedCell.row, col - clickedCell.col)
            : 0;
          const isRippling = clickedCell !== null && distance <= 6;

          return (
            <motion.button
              key={`${row}-${col}-${clickedCell?.key ?? 0}`}
              type="button"
              tabIndex={-1}
              onClick={() =>
                setClickedCell({ row, col, key: Date.now() })
              }
              animate={
                isRippling
                  ? {
                      backgroundColor: [
                        "rgba(113, 201, 206, 0)",
                        "rgba(113, 201, 206, 0.28)",
                        "rgba(113, 201, 206, 0)",
                      ],
                    }
                  : undefined
              }
              transition={{
                duration: 0.9,
                delay: isRippling ? distance * 0.055 : 0,
                ease: "easeOut",
              }}
              style={{ borderColor: "var(--ripple-border)" }}
              className="border-[0.5px] transition-colors duration-300 hover:bg-[#71C9CE]/20 focus:outline-none"
            />
          );
        })}
      </div>
    </div>
  );
}
