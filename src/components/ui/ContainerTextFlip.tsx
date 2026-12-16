"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";

export interface ContainerTextFlipProps {
  words?: string[];
  interval?: number;
  className?: string;
  textClassName?: string;
  animationDuration?: number;
}

export function ContainerTextFlip({
  words = ["Software", "Data", "UI/UX", "Design"],
  interval = 2800,
  className = "",
  textClassName = "",
  animationDuration = 650,
}: ContainerTextFlipProps) {
  const id = useId();
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [width, setWidth] = useState<number | "auto">("auto");
  const textRef = useRef<HTMLDivElement>(null);

  const updateWidthForWord = () => {
    if (textRef.current) {
      const textWidth = textRef.current.scrollWidth + 28;
      setWidth(textWidth);
    }
  };

  useEffect(() => {
    updateWidthForWord();
  }, [currentWordIndex, words]);

  useEffect(() => {
    window.addEventListener("resize", updateWidthForWord);
    return () => window.removeEventListener("resize", updateWidthForWord);
  }, []);

  useEffect(() => {
    if (words.length <= 1) return;
    const intervalId = setInterval(() => {
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, interval);
    return () => clearInterval(intervalId);
  }, [words, interval]);

  const currentWord = words[currentWordIndex] ?? "";

  return (
    <motion.span
      layout
      layoutId={`words-here-${id}`}
      animate={{ width }}
      transition={{ duration: animationDuration / 2000, ease: "easeInOut" }}
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-2xl border border-[#A6E3E9] dark:border-[#71C9CE]/40 bg-gradient-to-b from-[#FFFFFF] to-[#CBF1F5] dark:from-[#112938] dark:to-[#0C1C28] px-3.5 py-1 text-center align-middle shadow-[0_6px_18px_rgba(113,201,206,0.22),inset_0_-2px_0_rgba(113,201,206,0.35)] ${className}`}
    >
      <motion.div
        transition={{
          duration: animationDuration / 1000,
          ease: "easeInOut",
        }}
        className={`inline-block whitespace-nowrap ${textClassName}`}
        ref={textRef}
        layoutId={`word-div-${currentWord}-${id}`}
      >
        <motion.span className="inline-block">
          {currentWord.split("").map((letter, index) => (
            <motion.span
              key={`${currentWord}-${index}`}
              initial={{
                opacity: 0,
                filter: "blur(8px)",
                y: 4,
              }}
              animate={{
                opacity: 1,
                filter: "blur(0px)",
                y: 0,
              }}
              transition={{
                delay: index * 0.022,
                duration: 0.25,
                ease: "easeOut",
              }}
              className="inline-block"
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </motion.span>
      </motion.div>
    </motion.span>
  );
}
