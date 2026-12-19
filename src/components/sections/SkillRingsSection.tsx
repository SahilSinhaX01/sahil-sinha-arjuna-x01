"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  Cpu,
  Database,
  Layers,
  Terminal,
} from "lucide-react";
import { coursework, skillRings, toolStack } from "@/data/skills";
import { FadeUp, SectionHeader } from "@/components/ui/MotionPrimitives";
import { SocialCard } from "@/components/ui/social-card";

interface ToolLogoTile {
  src?: string;
  lightBg?: boolean;
  svg?: React.ReactNode;
}

const TOOL_LOGOS: Record<string, ToolLogoTile> = {
  Python: { src: "/images/logos/python.webp" },
  R: { src: "/images/logos/r-lang.webp" },
  "C / C++": { src: "/images/logos/cpp.png", lightBg: true },
  SQL: { src: "/images/logos/sql.webp", lightBg: true },
  PostgreSQL: { src: "/images/logos/postgresql.jpg", lightBg: true },
  MongoDB: { src: "/images/logos/mongodb.png", lightBg: true },
  HTML: { src: "/images/logos/html.png", lightBg: true },
  CSS: { src: "/images/logos/css.jpg", lightBg: true },
  "Git / GitHub": { src: "/images/github-logo.png" },
  Overleaf: { src: "/images/logos/overleaf.jpg", lightBg: true },
};

interface SkillVisualConfig {
  gradient: string;
  iconBg: string;
  smallLogo: React.ReactNode;
  largeLogo: React.ReactNode;
  relatedTools: string[];
}

const COURSEWORK_META: Record<
  string,
  {
    tag: string;
    imageSrc?: string;
    lightBg?: boolean;
    cover?: boolean;
    icon?: React.ReactNode;
  }
> = {
  "Linear Algebra": {
    tag: "Foundations",
    imageSrc: "/images/logos/linear-algebra.jpg",
    lightBg: true,
  },
  Calculus: {
    tag: "Analysis",
    imageSrc: "/images/logos/calculus.webp",
    lightBg: true,
  },
  "Discrete Mathematics": {
    tag: "Structures",
    imageSrc: "/images/logos/discrete-math.jpg",
    cover: true,
  },
  Probability: {
    tag: "Stochastics",
    imageSrc: "/images/logos/probability.jpg",
    cover: true,
  },
  "Data Science": {
    tag: "Applied ML",
    imageSrc: "/images/logos/data-science.jpg",
    cover: true,
  },
  Python: {
    tag: "Computation",
    imageSrc: "/images/logos/python.webp",
  },
  "C / C++": {
    tag: "Systems",
    imageSrc: "/images/logos/cpp.png",
    lightBg: true,
  },
  "Quantum Computing": {
    tag: "QIP",
    imageSrc: "/images/logos/quantum.jpg",
    cover: true,
  },
};

const SKILL_CARD_VISUALS: Record<string, SkillVisualConfig> = {
  python: {
    gradient:
      "bg-gradient-to-br from-[#0b1528] via-[#101e3a] to-[#080d1a]",
    iconBg: "bg-sky-400/15 border-sky-300/25",
    smallLogo: (
      <Image
        src="/images/logos/python.webp"
        alt=""
        width={40}
        height={40}
        className="h-9 w-9 object-contain"
      />
    ),
    largeLogo: (
      <Image
        src="/images/logos/python.webp"
        alt=""
        width={150}
        height={150}
        sizes="150px"
        className="h-full w-full object-contain"
      />
    ),
    relatedTools: ["Python"],
  },
  "data-analysis": {
    gradient:
      "bg-gradient-to-br from-[#1b0e1e] via-[#26112d] to-[#0d0812]",
    iconBg: "bg-[#ff2a85]/15 border-[#ff2a85]/30",
    smallLogo: (
      <Image
        src="/images/logos/r-lang.webp"
        alt=""
        width={40}
        height={40}
        className="h-9 w-9 object-contain"
      />
    ),
    largeLogo: (
      <Image
        src="/images/logos/r-lang.webp"
        alt=""
        width={150}
        height={150}
        sizes="150px"
        className="h-full w-full object-contain"
      />
    ),
    relatedTools: ["R", "Python", "SQL", "PostgreSQL"],
  },
  cpp: {
    gradient:
      "bg-gradient-to-br from-[#0a1326] via-[#142342] to-[#070b17]",
    iconBg: "bg-white/95 border-indigo-300/35",
    smallLogo: (
      <Image
        src="/images/logos/cpp.png"
        alt=""
        width={40}
        height={40}
        className="h-9 w-9 object-contain"
      />
    ),
    largeLogo: (
      <Image
        src="/images/logos/cpp.png"
        alt=""
        width={150}
        height={150}
        sizes="150px"
        className="h-full w-full object-contain"
      />
    ),
    relatedTools: ["C / C++"],
  },
  sql: {
    gradient:
      "bg-gradient-to-br from-[#081a1c] via-[#0d2a2f] to-[#060f12]",
    iconBg: "bg-white/95 border-amber-300/35",
    smallLogo: (
      <Image
        src="/images/logos/sql.webp"
        alt=""
        width={40}
        height={40}
        className="h-9 w-9 object-contain"
      />
    ),
    largeLogo: <Database strokeWidth={1.2} />,
    relatedTools: ["SQL", "PostgreSQL", "MongoDB"],
  },
  web: {
    gradient:
      "bg-gradient-to-br from-[#21100a] via-[#2e150b] to-[#110806]",
    iconBg: "bg-white/95 border-emerald-400/35",
    smallLogo: (
      <Image
        src="/images/logos/overleaf.jpg"
        alt=""
        width={40}
        height={40}
        className="h-9 w-9 object-contain"
      />
    ),
    largeLogo: <Terminal strokeWidth={1.2} />,
    relatedTools: ["HTML", "CSS", "Git / GitHub", "Overleaf"],
  },
};

export function SkillRingsSection() {
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const selectedVisual = selectedSkillId
    ? SKILL_CARD_VISUALS[selectedSkillId]
    : null;

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-28 lg:px-8"
    >
      <SectionHeader
        eyebrow="Skills & Foundations"
        title="Comfort levels,"
        accentWord="honestly"
        description="Self-assessed comfort levels across core languages and tools—click any card to highlight matching stack logos below, paired with formal academic coursework."
      />

      <div className="grid grid-cols-2 justify-items-stretch gap-2.5 sm:grid-cols-2 sm:justify-items-center sm:gap-4 md:grid-cols-3 lg:grid-cols-5 lg:justify-items-stretch">
        {skillRings.map((skill, index) => {
          const visual = SKILL_CARD_VISUALS[skill.id] ?? {
            gradient: "bg-gradient-to-br from-neutral-900 to-black",
            iconBg: "bg-white/15",
            smallLogo: <Cpu strokeWidth={1.75} />,
            largeLogo: <Cpu strokeWidth={1.2} />,
            relatedTools: [],
          };
          const isSelected = selectedSkillId === skill.id;

          return (
            <FadeUp
              key={skill.id}
              delay={index * 0.06}
              className={`flex w-full justify-center ${
                index === skillRings.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <SocialCard
                name={skill.name}
                subtitle={skill.summary}
                badge={`${skill.comfortLevel}%`}
                tags={skill.tools}
                progress={skill.comfortLevel}
                active={isSelected}
                gradient={visual.gradient}
                iconBg={visual.iconBg}
                smallLogo={visual.smallLogo}
                largeLogo={visual.largeLogo}
                onClick={() =>
                  setSelectedSkillId((prev) =>
                    prev === skill.id ? null : skill.id
                  )
                }
              />
            </FadeUp>
          );
        })}
      </div>

      {/* Rectangular Logo-Only Tools & Languages Strip */}
      <FadeUp delay={0.1}>
        <div className="relative mt-5 overflow-hidden rounded-[22px] border border-white/10 bg-gradient-to-r from-[#0b0c10] via-[#0f1118] to-[#0b0c10] px-4 py-4 shadow-[var(--shadow-soft)] sm:mt-8 sm:px-7 sm:py-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,106,26,0.1),transparent_55%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center justify-between gap-3 lg:w-52 lg:flex-shrink-0 lg:flex-col lg:items-start">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#ff6a1a]/30 bg-[#ff6a1a]/10 text-[#ff9b66]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Stack Matrix
                  </p>
                  <h3 className="text-sm font-semibold tracking-tight text-white sm:text-base">
                    Tools &amp; Languages
                  </h3>
                </div>
              </div>

              {selectedSkillId ? (
                <button
                  type="button"
                  onClick={() => setSelectedSkillId(null)}
                  className="rounded-full border border-[#ff6a1a]/40 bg-[#ff6a1a]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#ffb27a] transition-colors hover:bg-[#ff6a1a]/20 hover:text-white"
                >
                  Clear filter
                </button>
              ) : null}
            </div>

            <div className="grid flex-1 grid-cols-5 gap-2.5 sm:grid-cols-10">
              {toolStack.map((tool) => {
                const isHighlighted =
                  selectedVisual?.relatedTools.includes(tool) ?? false;
                const logo = TOOL_LOGOS[tool];
                return (
                  <div
                    key={tool}
                    title={tool}
                    aria-label={tool}
                    role="img"
                    className={`group flex aspect-square items-center justify-center rounded-2xl border transition-all duration-200 ${
                      isHighlighted
                        ? "border-[#ff6a1a] bg-[#ff6a1a]/15 shadow-[0_0_24px_rgba(255,106,26,0.3)]"
                        : "border-white/10 bg-black/50 hover:-translate-y-0.5 hover:border-white/30"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl transition-transform duration-200 group-hover:scale-110 ${
                        logo?.lightBg ? "bg-white p-1.5" : "p-1"
                      }`}
                    >
                      {logo?.src ? (
                        <Image
                          src={logo.src}
                          alt={tool}
                          width={32}
                          height={32}
                          className="h-full w-full object-contain"
                        />
                      ) : logo?.svg ? (
                        logo.svg
                      ) : (
                        <Terminal className="h-6 w-6 text-white/80" />
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </FadeUp>

      {/* Rectangular Academic Coursework Strip */}
      <FadeUp delay={0.15}>
        <div className="relative mt-4 overflow-hidden rounded-[22px] border border-white/10 bg-gradient-to-br from-[#0b0c10] via-[#0f1118] to-[#08090c] p-4 shadow-[var(--shadow-soft)] sm:mt-5 sm:px-7 sm:py-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,42,133,0.1),transparent_55%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          <div className="relative z-10 mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#ff2a85]/30 bg-[#ff2a85]/10 text-[#ff78b4]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Academic Core
                </p>
                <h3 className="text-base font-semibold tracking-tight text-white">
                  Relevant Coursework
                </h3>
              </div>
            </div>

            <span className="rounded-full border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-[var(--text-muted)]">
              {String(coursework.length).padStart(2, "0")} MODULES
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-4">
            {coursework.map((course) => {
              const meta = COURSEWORK_META[course];
              return (
                <div
                  key={course}
                  className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/50 px-2.5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.04] sm:gap-3 sm:px-3.5 sm:py-2.5"
                >
                  <span
                    className={`flex h-8 w-8 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10 ${
                      meta?.lightBg
                        ? "bg-white p-1"
                        : meta?.cover
                          ? "bg-black"
                          : meta?.imageSrc
                            ? "bg-white/[0.06] p-1.5"
                            : "bg-white/[0.05]"
                    }`}
                  >
                    {meta?.imageSrc ? (
                      <Image
                        src={meta.imageSrc}
                        alt={course}
                        width={40}
                        height={40}
                        className={`h-full w-full ${
                          meta.cover ? "object-cover" : "object-contain"
                        }`}
                      />
                    ) : (
                      (meta?.icon ?? (
                        <BookOpen className="h-5 w-5 text-[#ff78b4]" />
                      ))
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-white sm:text-sm">
                      {course}
                    </p>
                    {meta?.tag ? (
                      <p className="truncate font-mono text-[9.5px] uppercase tracking-wider text-[var(--text-muted)]">
                        {meta.tag}
                      </p>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
