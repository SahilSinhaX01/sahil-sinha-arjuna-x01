"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { FadeUp, SectionHeader } from "@/components/ui/MotionPrimitives";

interface SelectedProjectsSectionProps {
  showViewAll?: boolean;
  headingAsPageTitle?: boolean;
}

export function SelectedProjectsSection({
  showViewAll = true,
  headingAsPageTitle = false,
}: SelectedProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(
    null
  );
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-28 lg:px-8"
    >
      {headingAsPageTitle ? (
        <div className="mb-12">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Archive &amp; Selected Work
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
            Selected{" "}
            <span className="font-serif italic font-normal accent-gradient-text">
              projects
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            Data-driven prototypes, aerospace payload concepts, and software
            builds. Entries marked as placeholders are awaiting your final
            selection from the GitHub candidate list.
          </p>
        </div>
      ) : (
        <SectionHeader
          eyebrow="Selected Projects"
          title="Work in"
          accentWord="focus"
          description="Rows stay monochrome until you inspect them—hover across any row on desktop for a full-color lens preview, or open a case study."
          rightSlot={
            showViewAll ? (
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--text)]"
              >
                <span>View all projects</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            ) : null
          }
        />
      )}

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredProject(null)}
        className="relative border-t border-[var(--border)]"
      >
        {/* Desktop Floating Circular Full-Color Cursor Lens */}
        <AnimatePresence>
          {hoveredProject && !prefersReduced ? (
            <motion.div
              key={hoveredProject.slug}
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.72 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: cursor.x - 104,
                y: cursor.y - 104,
              }}
              exit={{ opacity: 0, scale: 0.72 }}
              transition={{
                x: { type: "spring", stiffness: 320, damping: 28, mass: 0.35 },
                y: { type: "spring", stiffness: 320, damping: 28, mass: 0.35 },
                opacity: { duration: 0.18 },
                scale: { duration: 0.22 },
              }}
              className={`pointer-events-none absolute top-0 left-0 z-20 hidden h-52 w-52 overflow-hidden rounded-full border-2 border-white/80 shadow-2xl md:block ${
                hoveredProject.previewLogoBg === "white"
                  ? "bg-white"
                  : "bg-black"
              }`}
            >
              <Image
                src={hoveredProject.previewImage}
                alt=""
                fill
                sizes="208px"
                className={
                  hoveredProject.previewIsLogo
                    ? "object-contain p-5"
                    : "object-cover"
                }
              />
              <div className="absolute inset-0 rounded-full ring-2 ring-[#ff5e1a]/50 ring-inset" />
            </motion.div>
          ) : null}
        </AnimatePresence>

        <ul className="divide-y divide-[var(--border)]">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <FadeUp delay={index * 0.05}>
                <Link
                  href={`/projects/${project.slug}`}
                  onMouseEnter={() => setHoveredProject(project)}
                  onFocus={() => setHoveredProject(project)}
                  onBlur={() => setHoveredProject(null)}
                  className="group relative flex flex-col gap-3 py-4 transition-colors duration-200 hover:bg-[var(--surface)]/65 sm:gap-5 sm:px-4 sm:py-7 md:flex-row md:items-center md:justify-between md:gap-8 md:py-8"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3.5 sm:gap-6">
                    {/* Thumbnail / Emblem container aligned uniformly across rows */}
                    <div
                      className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-[var(--border)] transition-all duration-300 sm:h-[72px] sm:w-[72px] ${
                        project.previewIsLogo
                          ? project.previewLogoBg === "white"
                            ? "bg-white p-1.5 grayscale group-hover:grayscale-0"
                            : "bg-black p-1 grayscale group-hover:grayscale-0"
                          : "bg-[var(--surface-muted)] grayscale group-hover:grayscale-0"
                      }`}
                    >
                      <Image
                        src={project.previewImage}
                        alt={project.previewAlt}
                        fill
                        sizes="72px"
                        className={`transition-transform duration-500 group-hover:scale-105 ${
                          project.previewIsLogo
                            ? "object-contain p-1"
                            : "object-cover"
                        }`}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                        <h3 className="text-lg font-semibold tracking-tight text-[var(--text)] transition-transform duration-200 group-hover:translate-x-1 sm:text-2xl">
                          {project.title}
                        </h3>
                        {project.paperStatus ? (
                          <span className="rounded-full border border-[#ff5d22]/40 bg-[#ff5d22]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#ff8a5c]">
                            {project.paperStatus}
                          </span>
                        ) : null}
                        {project.isPlaceholder ? (
                          <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-300">
                            Placeholder
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 line-clamp-2 max-w-2xl text-xs leading-relaxed text-[var(--text-muted)] sm:mt-1.5 sm:line-clamp-none sm:text-base">
                        {project.oneLiner}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 sm:gap-4 md:justify-end">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] grayscale transition-all group-hover:grayscale-0 sm:px-3 sm:py-1 sm:text-[11px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4">
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {project.year}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-all duration-200 group-hover:border-transparent group-hover:bg-[var(--text)] group-hover:text-[var(--bg)] sm:h-10 sm:w-10">
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </FadeUp>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
