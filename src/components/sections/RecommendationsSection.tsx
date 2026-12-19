"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { recommendations } from "@/data/experience";
import { FadeUp, SectionHeader } from "@/components/ui/MotionPrimitives";

export function RecommendationsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Automatically hide the entire section when recommendations data is empty
  if (recommendations.length === 0) {
    return null;
  }

  const current = recommendations[activeIndex];
  const prev = () =>
    setActiveIndex((i) => (i - 1 + recommendations.length) % recommendations.length);
  const next = () =>
    setActiveIndex((i) => (i + 1) % recommendations.length);

  return (
    <section
      id="recommendations"
      className="border-t border-[var(--border)] bg-[var(--surface)]/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Recommendations"
          title="Words from"
          accentWord="mentors"
        />

        <FadeUp>
          <div className="surface-card rounded-[24px] p-8 sm:p-12">
            <Quote className="mb-6 h-8 w-8 text-[#ff5e1a]" aria-hidden="true" />
            <blockquote className="text-xl leading-relaxed font-medium text-[var(--text)] sm:text-2xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
              <div>
                <p className="font-semibold text-[var(--text)]">
                  {current.author}
                </p>
                <p className="text-sm text-[var(--text-muted)]">
                  {current.role} · {current.organization}
                </p>
              </div>

              {recommendations.length > 1 ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous recommendation"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--border-strong)]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next recommendation"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--border-strong)]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
