"use client";

import React, { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface GlowCardProps {
  children?: ReactNode;
  className?: string;
  glowColor?: "blue" | "purple" | "green" | "red" | "orange";
  size?: "sm" | "md" | "lg";
  width?: string | number;
  height?: string | number;
  /** When true, skips preset dimensions so className or width/height controls sizing. */
  customSize?: boolean;
  /** Reduces spotlight opacity and outer bloom for a quieter, editorial look. */
  subtle?: boolean;
  /** Fine-grained glow intensity preset; overrides subtle when provided. */
  intensity?: "default" | "soft" | "subtle";
}

const glowColorMap = {
  blue: { base: 220, spread: 200 },
  purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 },
  red: { base: 0, spread: 200 },
  orange: { base: 16, spread: 42 },
} as const;

const sizeMap = {
  sm: "w-48 h-64",
  md: "w-64 h-80",
  lg: "w-80 h-96",
} as const;

export const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = "",
  glowColor = "orange",
  size = "md",
  width,
  height,
  customSize = false,
  subtle = false,
  intensity,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncPointer = (e: PointerEvent) => {
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      el.style.setProperty("--x", x.toFixed(2));
      el.style.setProperty("--xp", (e.clientX / window.innerWidth).toFixed(2));
      el.style.setProperty("--y", y.toFixed(2));
      el.style.setProperty("--yp", (e.clientY / window.innerHeight).toFixed(2));
    };

    document.addEventListener("pointermove", syncPointer, { passive: true });
    return () => document.removeEventListener("pointermove", syncPointer);
  }, []);

  const { base, spread } = glowColorMap[glowColor];
  const level = intensity ?? (subtle ? "subtle" : "default");

  const presets = {
    default: {
      border: "2",
      backupBorder: "rgba(255, 255, 255, 0.1)",
      size: "240",
      outer: "1",
      bgSpotOpacity: "0.14",
      borderSpotOpacity: "0.95",
      borderLightOpacity: "0.65",
    },
    soft: {
      border: "1.5",
      backupBorder: "rgba(255, 255, 255, 0.12)",
      size: "220",
      outer: "0.55",
      bgSpotOpacity: "0.08",
      borderSpotOpacity: "0.62",
      borderLightOpacity: "0.34",
    },
    subtle: {
      border: "1.5",
      backupBorder: "rgba(255, 255, 255, 0.14)",
      size: "200",
      outer: "0.35",
      bgSpotOpacity: "0.05",
      borderSpotOpacity: "0.45",
      borderLightOpacity: "0.2",
    },
  } as const;

  const p = presets[level];

  const inlineStyles: React.CSSProperties & Record<string, string | number> = {
    "--base": base,
    "--spread": spread,
    "--radius": "24",
    "--border": p.border,
    "--backdrop": "rgba(10, 10, 14, 0.88)",
    "--backup-border": p.backupBorder,
    "--size": p.size,
    "--outer": p.outer,
    "--bg-spot-opacity": p.bgSpotOpacity,
    "--border-spot-opacity": p.borderSpotOpacity,
    "--border-light-opacity": p.borderLightOpacity,
    "--border-size": "calc(var(--border, 2) * 1px)",
    "--spotlight-size": "calc(var(--size, 200) * 1px)",
    "--hue": "calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))",
    backgroundImage: `radial-gradient(
      var(--spotlight-size) var(--spotlight-size) at
      calc(var(--x, -999) * 1px)
      calc(var(--y, -999) * 1px),
      hsl(var(--hue, 20) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 62) * 1%) / var(--bg-spot-opacity, 0.14)), transparent
    )`,
    backgroundColor: "var(--backdrop, transparent)",
    backgroundSize:
      "calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))",
    backgroundPosition: "50% 50%",
    border: "var(--border-size) solid var(--backup-border)",
    position: "relative",
    touchAction: "pan-y",
  };

  if (width !== undefined) {
    inlineStyles.width = typeof width === "number" ? `${width}px` : width;
  }
  if (height !== undefined) {
    inlineStyles.height = typeof height === "number" ? `${height}px` : height;
  }

  return (
    <div
      ref={cardRef}
      data-glow
      style={inlineStyles}
      className={cn(
        !customSize && `${sizeMap[size]} aspect-[3/4]`,
        "relative rounded-[24px] shadow-[0_1rem_2rem_-1rem_black] backdrop-blur-md",
        !customSize && "grid grid-rows-[1fr_auto] gap-4 p-4",
        className,
      )}
    >
      <div aria-hidden="true" data-glow-outer />
      {children}
    </div>
  );
};

export default GlowCard;
