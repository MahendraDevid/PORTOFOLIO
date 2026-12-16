"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface DraggableCardProps {
  children: React.ReactNode;
  containerRef: React.RefObject<HTMLDivElement | null>;
  initialRotate?: number;
  resetKey: number;
  className?: string;
  onCardClick?: () => void;
}

export function DraggableCard({
  children,
  containerRef,
  initialRotate = 0,
  resetKey,
  className = "",
  onCardClick,
}: DraggableCardProps) {
  const isDraggingRef = useRef(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <motion.div
      key={resetKey}
      drag={isDesktop}
      dragConstraints={containerRef}
      dragElastic={0.12}
      dragTransition={{ bounceStiffness: 180, bounceDamping: 20 }}
      initial={{ rotate: isDesktop ? initialRotate : 0, scale: 0.96, opacity: 0 }}
      whileInView={{ rotate: isDesktop ? initialRotate : 0, scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      whileHover={{ scale: 1.025, zIndex: 30 }}
      whileDrag={{ scale: 1.05, zIndex: 40, cursor: "grabbing" }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      onDragStart={() => {
        isDraggingRef.current = true;
      }}
      onDragEnd={() => {
        setTimeout(() => {
          isDraggingRef.current = false;
        }, 120);
      }}
      onClick={() => {
        if (!isDraggingRef.current && onCardClick) {
          onCardClick();
        }
      }}
      className={`cursor-pointer md:cursor-grab select-none rounded-[1.5rem] glass-panel p-2.5 transition-shadow hover:border-[#71C9CE] ${className}`}
    >
      {children}
    </motion.div>
  );
}
