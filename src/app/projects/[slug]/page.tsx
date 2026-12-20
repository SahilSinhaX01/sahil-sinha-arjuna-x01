import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  MessageSquare,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { HalftoneWaveBg } from "@/components/ui/halftone-wave-bg";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: project.title,
    description: project.oneLiner,
  };
}

/**
 * Formats inline backtick-wrapped identifiers (e.g. `mission_upload.py`)
 * as crisp monospace badges without altering plain prose.
 */
function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="inline-block max-w-full break-words rounded-md border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.86em] text-white/95"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

interface StackLogoMeta {
  src: string;
  lightBg?: boolean;
}

const stackLogoMap: Record<string, StackLogoMeta> = {
  "Python (pymavlink)": { src: "/images/stack/python.svg" },
  Python: { src: "/images/stack/python.svg" },
  "ArduPilot / MAVLink": { src: "/images/stack/ardupilot.svg" },
  "Arduino Payload Firmware": { src: "/images/stack/arduino.svg" },
  "Overleaf (LaTeX)": { src: "/images/stack/overleaf.svg" },
  Overleaf: { src: "/images/stack/overleaf.svg" },
  "Data Preprocessing": { src: "/images/stack/pandas.svg", lightBg: true },
  "Statistical Analysis": { src: "/images/stack/stats.svg" },
  Automation: { src: "/images/stack/automation.svg" },
  "React 19": { src: "/images/stack/react.svg" },
  "Tailwind CSS": { src: "/images/stack/tailwindcss.svg" },
  "Firebase & Cloud Functions": { src: "/images/stack/firebase.svg" },
  "Recharts & Calendar Heatmap": { src: "/images/stack/charts.svg" },
  "Framer Motion": { src: "/images/stack/framer.svg" },
  "Linear Algebra": { src: "/images/stack/linalg.svg" },
  Probability: { src: "/images/stack/probability.svg" },
  HTML5: { src: "/images/stack/html5.svg" },
  CSS3: { src: "/images/stack/css3.svg" },
  "JavaScript (ES6)": { src: "/images/stack/javascript.svg" },
  "Parallax Scrolling": { src: "/images/stack/parallax.svg" },
  "Responsive Design": { src: "/images/stack/responsive.svg" },
};

function getStackLogo(tech: string): StackLogoMeta {
  return stackLogoMap[tech] ?? { src: "/images/stack/automation.svg" };
}

function DossierSectionHeader({
  iconSrc,
  iconAlt,
  eyebrow,
  eyebrowClassName,
  title,
}: {
  iconSrc: string;
  iconAlt: string;
  eyebrow: string;
  eyebrowClassName: string;
  title: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 pb-4">
      <div className="flex items-center gap-3.5">
        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/20 bg-white p-1 shadow-sm">
          <Image
            src={iconSrc}
            alt={iconAlt}
            fill
            sizes="44px"
            className="object-contain p-0.5"
          />
        </span>
        <div>
          <p className={`font-serif text-[14px] leading-tight italic ${eyebrowClassName}`}>
            {eyebrow}
          </p>
          <h2 className="mt-0.5 text-lg font-semibold tracking-tight text-white">
            {title}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : undefined;

  if (!project) {
    notFound();
  }

  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const caseNumber = String(currentIndex + 1).padStart(2, "0");
  const totalCases = String(projects.length).padStart(2, "0");

  return (
    <article className="relative min-h-screen overflow-hidden bg-black pt-28 pb-20 sm:pt-32 sm:pb-28">
      <HalftoneWaveBg />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Navigation & Case Index Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[var(--text-muted)] backdrop-blur-md transition-colors hover:border-white/30 hover:text-white"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>All projects</span>
          </Link>

          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff6a1a]" />
              Case Study {caseNumber} / {totalCases}
            </span>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
            <span className="text-white/80">{project.year}</span>
          </div>
        </div>

        {/* Hero Split */}
        <header className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.paperStatus ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 font-mono text-xs text-white/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff5e1a]" />
                  {project.paperStatus}
                </span>
              ) : null}
              {project.isPlaceholder ? (
                <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-amber-300">
                  Placeholder Entry
                </span>
              ) : null}
            </div>

            <h1 className="mt-5 text-3xl leading-[1.12] font-semibold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {project.oneLiner}
            </p>

            {/* Domain tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-black/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white/75"
                >
                  {tag}
                </span>
              ))}
            </div>

            {project.isPlaceholder && project.placeholderNote ? (
              <div className="mt-6 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-amber-200">
                <strong>Edit note:</strong> {project.placeholderNote}
              </div>
            ) : null}

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="askane-btn-gradient group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View Repository</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : null}

              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/[0.09]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live demo</span>
                </a>
              ) : null}

              <Link
                href={`/#contact`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/70 px-5 py-3 text-sm font-medium text-white/85 transition-colors hover:border-white/35 hover:text-white"
              >
                <MessageSquare className="h-4 w-4 text-[#ff6a1a]" aria-hidden="true" />
                <span>Discuss project</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Framed Project Visual / Emblem Dossier */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#0a0a0d] p-5 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.65)] sm:p-6">
              <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                <span>PROJECT // DOSSIER</span>
                <span className="text-white/70">#{caseNumber}</span>
              </div>

              {project.previewIsLogo ? (
                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e12] p-6">
                  <div
                    className={`relative h-36 w-36 overflow-hidden rounded-2xl border shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)] sm:h-44 sm:w-44 ${
                      project.previewLogoBg === "white"
                        ? "border-black/10 bg-white"
                        : "border-white/15 bg-black"
                    }`}
                  >
                    <Image
                      src={project.previewImage}
                      alt={project.previewAlt}
                      fill
                      sizes="(max-width: 640px) 144px, 176px"
                      className="object-contain p-4"
                      priority
                    />
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <Image
                    src={project.previewImage}
                    alt={project.previewAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover"
                    priority
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                  />
                </div>
              )}

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs text-[var(--text-muted)]">
                <span className="truncate font-mono text-[11px]">
                  {project.repoUrl ? "github.com/SahilSinhaX01" : "Research & Engineering"}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-[#ffb27a]">
                  {project.stack.length} Core Modules
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Architectural Quick-Specs Strip */}
        <FadeUp delay={0.05} className="mt-10">
          <div className="grid grid-cols-2 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0d]/90 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="p-4 sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Timeline
              </p>
              <p className="mt-1.5 text-sm font-semibold text-white">
                {project.year}
              </p>
            </div>
            <div className="border-l border-white/10 p-4 sm:border-l-0 sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Scope
              </p>
              <p className="mt-1.5 truncate text-sm font-semibold text-white">
                {project.tags[0]} · {project.tags[1] ?? "Engineering"}
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Tech Stack
              </p>
              <p className="mt-1.5 text-sm font-semibold text-white">
                {project.stack.length} Technologies
              </p>
            </div>
            <div className="border-l border-white/10 p-4 sm:border-l-0 sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Availability
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#ffb27a]">
                {project.repoUrl ? "Public Repository" : "Technical Case Study"}
              </p>
            </div>
          </div>
        </FadeUp>

        {/* 2x2 Architectural Case Study Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* 01 · Problem */}
          <FadeUp delay={0.08} className="h-full min-w-0">
            <section className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-[#0a0a0d] p-6 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.65)] sm:p-8">
              <div className="min-w-0">
                <DossierSectionHeader
                  iconSrc="/images/dossier/problem.jpg"
                  iconAlt="Problem Statement icon"
                  eyebrow="Problem"
                  eyebrowClassName="text-[#ffb27a]"
                  title="Problem Statement"
                />
                <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {renderInlineCode(project.problem)}
                </p>
              </div>
            </section>
          </FadeUp>

          {/* 02 · Approach */}
          <FadeUp delay={0.12} className="h-full min-w-0">
            <section className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-[#0a0a0d] p-6 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.65)] sm:p-8">
              <div className="min-w-0">
                <DossierSectionHeader
                  iconSrc="/images/dossier/engineering.avif"
                  iconAlt="Engineering & Methodology icon"
                  eyebrow="Approach"
                  eyebrowClassName="text-[#ff85b3]"
                  title="Engineering & Methodology"
                />
                <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {renderInlineCode(project.approach)}
                </p>
              </div>
            </section>
          </FadeUp>

          {/* 03 · Stack */}
          <FadeUp delay={0.16} className="h-full min-w-0">
            <section className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-[#0a0a0d] p-6 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.65)] sm:p-8">
              <div className="min-w-0">
                <DossierSectionHeader
                  iconSrc="/images/dossier/tools.webp"
                  iconAlt="Tools & Architecture icon"
                  eyebrow="Stack"
                  eyebrowClassName="text-white/65"
                  title="Tools & Architecture"
                />

                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {project.stack.map((tech) => {
                    const logo = getStackLogo(tech);
                    return (
                      <li
                        key={tech}
                        className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/60 py-2 pr-3.5 pl-2.5 font-sans text-xs font-medium text-white/90"
                      >
                        <span
                          aria-hidden="true"
                          className={`flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border ${
                            logo.lightBg
                              ? "border-black/10 bg-white"
                              : "border-white/15 bg-[#16161b]"
                          }`}
                        >
                          <Image
                            src={logo.src}
                            alt=""
                            width={18}
                            height={18}
                            unoptimized
                            className="h-4 w-4 object-contain"
                          />
                        </span>
                        <span>{tech}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          </FadeUp>

          {/* 04 · Outcome */}
          <FadeUp delay={0.2} className="h-full min-w-0">
            <section className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-[#0a0a0d] p-6 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.65)] sm:p-8">
              <div className="min-w-0">
                <DossierSectionHeader
                  iconSrc="/images/dossier/deliverables.webp"
                  iconAlt="Deliverables & Results icon"
                  eyebrow="Outcomes"
                  eyebrowClassName="text-emerald-300/90"
                  title="Deliverables & Results"
                />

                <div className="mt-5 min-w-0 border-l-2 border-[#ff6a1a]/70 pl-4">
                  <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {renderInlineCode(project.outcome)}
                  </p>
                </div>
              </div>

              {project.repoUrl ? (
                <div className="mt-6 min-w-0 border-t border-white/10 pt-4">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex w-full min-w-0 items-center gap-2 font-mono text-xs text-white/85 transition-colors hover:text-[#ffb27a]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                    <span className="min-w-0 flex-1 truncate">{project.repoUrl}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              ) : null}
            </section>
          </FadeUp>
        </div>

        {/* Bottom Case Study Navigator (Prev / Next Project) */}
        <nav
          aria-label="More projects"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0a0a0d] p-5 transition-colors hover:border-white/25 hover:bg-white/[0.03]"
          >
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                <ArrowLeft
                  className="h-3 w-3 transition-transform duration-200 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                Previous Project
              </span>
              <p className="mt-1.5 truncate text-sm font-semibold text-white sm:text-base">
                {prevProject.title}
              </p>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0a0a0d] p-5 text-right transition-colors hover:border-white/25 hover:bg-white/[0.03]"
          >
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Next Project
                <ArrowRight
                  className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              <p className="mt-1.5 truncate text-sm font-semibold text-white sm:text-base">
                {nextProject.title}
              </p>
            </div>
          </Link>
        </nav>
      </div>
    </article>
  );
}
