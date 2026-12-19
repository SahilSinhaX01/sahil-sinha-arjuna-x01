/*
 * From Uiverse.io by ahmrafi22 - https://uiverse.io/ahmrafi22/brave-bear-44
 * MIT License, Copyright (c) ahmrafi22 (Rafi)
 */

"use client";

import type React from "react";

export interface UiverseArrowButtonProps {
  label?: string;
  hoverLabel?: string;
  onClick?: () => void;
  className?: string;
}

export function UiverseArrowButton({
  label = "Get Started",
  hoverLabel = "Right Now",
  onClick,
  className = "",
}: UiverseArrowButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer group relative bg-white hover:bg-zinc-300 text-black font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200 ease-in-out shadow hover:shadow-lg min-w-40 h-12 whitespace-nowrap ${className}`}
    >
      <span className="relative flex items-center justify-center gap-2">
        <span className="relative inline-block overflow-hidden">
          <span className="block transition-transform duration-300 group-hover:-translate-y-full">
            {label}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center transition-transform duration-300 translate-y-full group-hover:translate-y-0"
          >
            {hoverLabel}
          </span>
        </span>

        <svg
          aria-hidden="true"
          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:rotate-45"
          viewBox="0 0 24 24"
        >
          <circle fill="currentColor" r="11" cy="12" cx="12" />
          <path
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="2"
            stroke="white"
            d="M7.5 16.5L16.5 7.5M16.5 7.5H10.5M16.5 7.5V13.5"
          />
        </svg>
      </span>
    </button>
  );
}

export default UiverseArrowButton;
