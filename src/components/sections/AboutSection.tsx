"use client";

import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { FadeUp, SectionHeader } from "@/components/ui/MotionPrimitives";
import { GlowCard } from "@/components/ui/spotlight-card";
import { InteractiveTiltCard } from "@/components/ui/tilt-card";

const HalftoneWaveBg = dynamic(
  () => import("@/components/ui/halftone-wave-bg").then((m) => m.HalftoneWaveBg),
  { ssr: false }
);

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-[var(--border)] bg-black py-20 sm:py-28"
    >
      <HalftoneWaveBg />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Student researcher,"
          accentWord="always curious"
          description={profile.ambitionLine}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Portrait + Bio */}
          <FadeUp className="lg:col-span-6">
            <GlowCard
              customSize
              intensity="soft"
              glowColor="orange"
              className="flex h-full flex-col justify-between p-6 sm:p-8"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <div className="relative aspect-[4/5] w-full max-w-[180px] shrink-0">
                  <InteractiveTiltCard
                    image={{
                      src: profile.avatarImage,
                      alt: profile.avatarAlt,
                    }}
                    tiltFactor={16}
                    perspective={900}
                    borderRadius={16}
                    backgroundColor="#0a0a0d"
                    border="1px solid rgba(255, 255, 255, 0.16)"
                    shadowColor="rgba(255, 106, 26, 0.25)"
                    shadowIntensity={0.65}
                    hoverScale={1.04}
                    glareEffect={false}
                    objectPosition="top"
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-[var(--text)]">
                    {profile.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    Integrated M.Sc. student · BS Data Science @ IIT Madras
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {profile.bio}
                  </p>
                </div>
              </div>

              <div className="mt-7 border-t border-[var(--border)] pt-5">
                <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  <Sparkles className="h-3.5 w-3.5 text-[#ff5e1a]" aria-hidden="true" />
                  <span>Research &amp; Startup Interests</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-medium text-[var(--text)]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </GlowCard>
          </FadeUp>

          {/* Card 2: Education Timeline */}
          <FadeUp delay={0.08} className="lg:col-span-6">
            <GlowCard
              customSize
              intensity="soft"
              glowColor="orange"
              className="flex h-full flex-col justify-between p-6 sm:p-8"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-[#f7f7f7] p-1.5">
                      <Image
                        src="/images/logos/education-cap.png"
                        alt="Education graduation cap logo"
                        width={22}
                        height={22}
                        className="h-full w-full object-contain"
                      />
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight text-[var(--text)]">
                      Education
                    </h3>
                  </div>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                    Dual track
                  </span>
                </div>

                <ol className="relative space-y-6 border-l border-[var(--border-strong)] pl-6">
                  {profile.education.map((edu) => (
                    <li key={edu.id} className="relative">
                      <span
                        aria-hidden="true"
                        className="accent-gradient absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full ring-4 ring-[var(--surface)]"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-lg font-semibold text-[var(--text)]">
                          {edu.degree}
                        </h4>
                        <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                          {edu.status}
                        </span>
                      </div>
                      {edu.institution ? (
                        <p className="mt-1 text-sm font-medium text-[#ff5e1a]">
                          {edu.institution}
                        </p>
                      ) : null}
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        {edu.focus}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="mt-8 border-t border-[var(--border)] pt-4 font-mono text-xs text-[var(--text-muted)]">
                Combining formal theoretical foundations with applied statistical
                &amp; computational training.
              </p>
            </GlowCard>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
