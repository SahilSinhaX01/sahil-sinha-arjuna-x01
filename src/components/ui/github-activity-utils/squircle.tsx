"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SquircleProps {
  className?: string;
  radius?: number;
}

/**
 * Renders an inset decorative squircle surface layer behind card content.
 */
export function Squircle({ className, radius = 24 }: SquircleProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 border border-white/12 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]",
        className,
      )}
      style={{
        borderRadius: `${radius}px`,
      }}
    />
  );
}
