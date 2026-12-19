"use client";

import React from "react";
import dynamic from "next/dynamic";
import { experiences } from "@/data/experience";
import { FadeUp, SectionHeader } from "@/components/ui/MotionPrimitives";
import {
  IsthmusTimeline,
  type IsthmusMilestone,
} from "@/components/ui/isthmus-timeline";
import { GitHubActivity } from "@/components/ui/github-activity";

const AsciiAquarium = dynamic(
  () => import("@/components/ui/ascii-aquarium").then((m) => m.AsciiAquarium),
  { ssr: false }
);

const EXPERIENCE_VISUALS: Record<
  string,
  {
    imageUrl: string;
    imageAlt: string;
    videoUrl?: string;
    posterUrl?: string;
    rulerLabel: string;
    badgeLogos?: Array<{ src: string; alt: string; lightBg?: boolean }>;
  }
> = {
  "bserc-def-space": {
    imageUrl: "/images/drone-bserc.jpg",
    videoUrl: "/videos/def-space-drone.webm",
    posterUrl: "/images/drone-bserc.jpg",
    imageAlt: "FPV drone launch and aerial flight clip for BSERC Def-Space internship",
    rulerLabel: "Dec 2025 – Now",
    badgeLogos: [
      {
        src: "/images/logos/bserc.webp",
        alt: "Bharat Space Education Research Centre (BSERC)",
      },
      {
        src: "/images/logos/isro.webp",
        alt: "ISRO",
      },
    ],
  },
  "isi-kolkata-research": {
    imageUrl: "/images/neural-network-brain.jpg",
    videoUrl: "/videos/isi-kolkata-research.webm",
    posterUrl: "/images/neural-network-brain.jpg",
    imageAlt: "Streaming data wall visual for ISI Kolkata research internship",
    rulerLabel: "Aug – Dec 2025",
    badgeLogos: [
      {
        src: "/images/logos/isi-kolkata.png",
        alt: "Indian Statistical Institute (ISI Kolkata)",
        lightBg: true,
      },
    ],
  },
  "isro-drdo-linked-placeholder": {
    imageUrl: "/images/waveform-silhouette.jpg",
    imageAlt: "ISRO / DRDO-linked research internship placeholder visual",
    rulerLabel: "TBD Scheme",
  },
};

export function ExperienceSection() {
  const milestones: IsthmusMilestone[] = experiences.map((exp) => {
    const visual = EXPERIENCE_VISUALS[exp.id];
    return {
      id: exp.id,
      year: exp.period,
      rulerLabel: visual?.rulerLabel ?? exp.period,
      title: exp.role,
      subtitle: `${exp.organization} · ${exp.location}`,
      caption: exp.description,
      tags: exp.tags,
      imageUrl: visual?.imageUrl,
      imageAlt: visual?.imageAlt,
      videoUrl: visual?.videoUrl,
      posterUrl: visual?.posterUrl,
      badgeLogos: visual?.badgeLogos,
      isPlaceholder: exp.isPlaceholder,
    };
  });

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-b border-[var(--border)] bg-black py-10 sm:py-20"
    >
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <AsciiAquarium className="h-full w-full" style={{ minHeight: 0 }} />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Research &"
          accentWord="internships"
          description="Interactive milestone timeline spanning drone payload engineering, statistical research, and upcoming confirmed scheme entries."
        />

        <FadeUp>
          <IsthmusTimeline items={milestones} />
        </FadeUp>

        <FadeUp delay={0.08}>
          <div className="mt-6 flex justify-center sm:mt-10">
            <GitHubActivity
              username="SahilSinhaX01"
              variant="calamansi"
              cellSize={14}
              showMonths
            />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
