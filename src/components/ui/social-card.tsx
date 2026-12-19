"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SocialCardProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Platform or skill name shown at the bottom of the card */
  name: string;
  /** Optional secondary line, e.g. summary, handle, or focus */
  subtitle?: string;
  /** Optional top-right metric/status badge (e.g. "88% COMFORT") */
  badge?: string;
  /** Optional bottom pill tags */
  tags?: string[];
  /** Optional 0-100 progress bar value rendered subtly along the card footer */
  progress?: number;
  /** Active highlight state */
  active?: boolean;
  /** Tailwind background classes for the card */
  gradient?: string;
  /** Tailwind text color classes for the title */
  textColor?: string;
  /** Tailwind background classes for the small icon tile */
  iconBg?: string;
  /** Large logo rendered blurred in the background */
  largeLogo: React.ReactNode;
  /** Small logo rendered in the icon tile */
  smallLogo: React.ReactNode;
}

export const SocialCard = React.forwardRef<HTMLButtonElement, SocialCardProps>(
  (
    {
      name,
      subtitle,
      badge,
      tags,
      progress,
      active = false,
      gradient = "bg-gradient-to-br from-neutral-900 to-black",
      textColor = "text-white",
      iconBg = "bg-white/15",
      largeLogo,
      smallLogo,
      className,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        aria-label={
          badge
            ? `${name}, ${badge}${subtitle ? `, ${subtitle}` : ""}`
            : subtitle
              ? `${name}, ${subtitle}`
              : name
        }
        aria-pressed={active}
        className={cn(
          "group relative flex min-h-[224px] w-full max-w-[260px] lg:max-w-none cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-4 text-left",
          "border border-white/10 shadow-[0_16px_40px_-18px_rgba(0,0,0,0.85)] transition-[transform,box-shadow,border-color] duration-300 ease-out",
          "hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_20px_48px_-18px_rgba(255,106,26,0.22)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6a1a] focus-visible:ring-offset-2 focus-visible:ring-offset-black",
          "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
          active && "border-[#ff6a1a]/60 shadow-[0_18px_45px_-18px_rgba(255,106,26,0.35)]",
          gradient,
          className
        )}
        {...props}
      >
        {/* Subtle futuristic ambient top highlight & scan-grid hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        {/* Giant blurred background watermark */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -bottom-7 -right-7 size-[148px] opacity-20 blur-[2px] transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-6 motion-reduce:transition-none [&_img]:size-full [&_img]:object-contain [&_svg]:size-full",
            textColor
          )}
        >
          {largeLogo}
        </div>

        {/* Top Row: Frosted icon tile + futuristic comfort badge */}
        <div className="relative z-10 flex w-full items-start justify-between gap-2">
          <div
            aria-hidden="true"
            className={cn(
              "flex size-11 items-center justify-center rounded-xl border border-white/15 p-2 backdrop-blur-md transition-transform duration-300 group-hover:scale-105 [&_img]:size-6 [&_img]:object-contain [&_svg]:size-6",
              iconBg,
              textColor
            )}
          >
            {smallLogo}
          </div>

          {badge ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-0.5 font-mono text-[9.5px] font-medium tracking-[0.1em] text-white/90 backdrop-blur-md">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#ff6a1a] shadow-[0_0_8px_#ff6a1a]"
              />
              {badge}
            </span>
          ) : null}
        </div>

        {/* Bottom Content: Title, description, tool pills, and comfort bar */}
        <div className={cn("relative z-10 mt-5 w-full", textColor)}>
          <p className="text-base font-semibold tracking-tight sm:text-[17px]">
            {name}
          </p>
          {subtitle ? (
            <p className="mt-1 text-xs leading-snug text-white/75">
              {subtitle}
            </p>
          ) : null}

          {tags && tags.length > 0 ? (
            <div className="mt-2.5 flex flex-wrap gap-1">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-black/35 px-2 py-0.5 font-mono text-[9px] text-white/80 backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          {typeof progress === "number" ? (
            <div
              aria-hidden="true"
              className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-white/10"
            >
              <div
                className="accent-gradient h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
              />
            </div>
          ) : null}
        </div>
      </button>
    );
  }
);

SocialCard.displayName = "SocialCard";

export default SocialCard;
