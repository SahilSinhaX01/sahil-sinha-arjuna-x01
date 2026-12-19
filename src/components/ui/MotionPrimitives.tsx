"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function FadeUp({
  children,
  className = "",
  delay = 0,
  y = 24,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  accentWord,
  description,
  rightSlot,
}: {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <FadeUp className="mb-7 flex flex-col gap-3.5 sm:mb-10 sm:gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
          {eyebrow}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl">
          {title}{" "}
          {accentWord ? (
            <span className="font-serif italic font-normal accent-gradient-text">
              {accentWord}
            </span>
          ) : null}
        </h2>
        {description ? (
          <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </FadeUp>
  );
}
