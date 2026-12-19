"use client";

import React from "react";
import { profile, type MethodStep } from "@/data/profile";
import { FadeUp, SectionHeader } from "@/components/ui/MotionPrimitives";

function StepIllustration({
  kind,
}: {
  kind: MethodStep["illustration"];
}) {
  if (kind === "understand") {
    return (
      <svg viewBox="0 0 96 96" className="h-16 w-16" aria-hidden="true">
        <circle
          cx="42"
          cy="42"
          r="22"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        <circle
          cx="42"
          cy="42"
          r="10"
          fill="none"
          stroke="#ff5e1a"
          strokeWidth="2"
        />
        <line
          x1="58"
          y1="58"
          x2="78"
          y2="78"
          stroke="#ff2a85"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === "build") {
    return (
      <svg viewBox="0 0 96 96" className="h-16 w-16" aria-hidden="true">
        <rect
          x="16"
          y="20"
          width="28"
          height="28"
          rx="6"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        <rect
          x="52"
          y="20"
          width="28"
          height="28"
          rx="6"
          fill="none"
          stroke="#ff5e1a"
          strokeWidth="2"
        />
        <rect
          x="34"
          y="50"
          width="28"
          height="28"
          rx="6"
          fill="none"
          stroke="#ff2a85"
          strokeWidth="2"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 96" className="h-16 w-16" aria-hidden="true">
      <path
        d="M24 48 A24 24 0 1 1 48 72"
        fill="none"
        stroke="#ff5e1a"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M42 66 L49 72 L41 79"
        fill="none"
        stroke="#ff2a85"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="48" r="6" className="fill-[var(--text)]" />
    </svg>
  );
}

export function MethodSection() {
  return (
    <section
      id="method"
      className="border-y border-[var(--border)] bg-[var(--surface)]/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How I work"
          title="A calm, iterative"
          accentWord="method"
          description="Whether exploring a dataset or drafting a systems paper, I keep the loop simple and verifiable."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {profile.methodSteps.map((step, index) => (
            <FadeUp key={step.number} delay={index * 0.08}>
              <div className="surface-card flex h-full flex-col justify-between rounded-[22px] p-6 sm:p-8">
                <div>
                  <div className="mb-8 flex items-start justify-between">
                    <span className="accent-gradient-text font-serif text-5xl italic">
                      {step.number}
                    </span>
                    <StepIllustration kind={step.illustration} />
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-[var(--text)] sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {step.description}
                  </p>
                </div>

                <p className="mt-8 border-t border-[var(--border)] pt-4 font-mono text-xs text-[var(--text-muted)]">
                  {step.detail}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
