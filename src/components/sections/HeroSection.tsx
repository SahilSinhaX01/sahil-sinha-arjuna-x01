"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { profile } from "@/data/profile";
import { BackgroundPixelStars } from "@/components/ui/background-pixel-stars";
import { ShinyButton } from "@/components/ui/shiny-button";
import { UiverseArrowButton } from "@/components/ui/uiverse-arrow-button";

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [mountVideo, setMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    let cancelled = false;
    const enable = () => {
      if (!cancelled) setMountVideo(true);
    };
    const timer = setTimeout(enable, 450);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [prefersReduced]);

  useEffect(() => {
    const el = sectionRef.current;
    const vid = videoRef.current;
    if (!el || !vid || !mountVideo) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          void vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mountVideo]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-black bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAAIElEQVR42mIUEhJiwAbevXuHVZyJgUQwqmEUDB0AEGAADd8DEPTX6ksAAAAASUVORK5CYII=')] bg-[length:10px_10px] pt-[76px] pb-[68px] sm:pt-[88px] sm:pb-[96px] lg:h-[100vh] lg:min-h-[740px] lg:py-0"
    >
      {/* Retro pixel-star & shooting-star canvas strictly behind hero content */}
      <BackgroundPixelStars className="pointer-events-none absolute inset-0 z-0 h-full w-full" />

      <div className="mx-auto grid w-full grid-cols-1 items-center gap-6 px-[20px] sm:gap-12 lg:grid-cols-12 lg:gap-8 lg:pr-[5.291vw] lg:pl-[6.349vw]">
        {/* Left Editorial Content Block */}
        <div className="relative z-10 flex flex-col gap-[14px] sm:gap-[20px] lg:col-span-6 lg:max-w-[620px] lg:gap-[min(1.984vw,36px)]">
          <div className="flex flex-col gap-[6px] sm:gap-[10px] lg:gap-[min(0.86vw,16.5px)]">
            <p className="text-[13px] leading-normal font-medium tracking-normal text-[#ff5d22] sm:text-[clamp(14px,1.058vw,20.3px)]">
              {profile.eyebrow}
            </p>

            <h1 className="text-[11vw] leading-[0.98] font-medium tracking-[-0.02em] text-white sm:text-[12.5vw] sm:leading-[1] lg:text-[min(6.217vw,119.4px)] lg:leading-[0.95]">
              <span className="block">{profile.heroHeadlineLine1}</span>
              <span className="block pr-[0.06em] font-serif font-normal italic accent-gradient-text">
                {profile.heroHeadlineLine2}
              </span>
            </h1>
          </div>

          <p className="w-auto text-[14px] leading-[1.5] font-normal text-white/[0.62] sm:text-[15px] sm:leading-[1.58] lg:w-[min(31.085vw,596.8px)] lg:text-[clamp(15px,1.157vw,22.2px)]">
            {profile.heroSubline}
          </p>

          <div className="flex flex-wrap items-center gap-x-[12px] gap-y-[10px]">
            <ShinyButton
              label="Get in touch"
              onClick={() => {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="!inline-flex !h-11 !min-w-36 !items-center !justify-center !px-5 !py-0 !text-sm !font-semibold sm:!h-12 sm:!min-w-40 sm:!px-6"
            />

            <UiverseArrowButton
              label="View projects"
              hoverLabel="Explore"
              onClick={() => {
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="!h-11 !min-w-36 sm:!h-12 sm:!min-w-40"
            />
          </div>
        </div>

        {/* Right Hero Hardware Frame + Solid Disc Video Above Pixel Background */}
        <div className="relative z-20 flex flex-col items-center justify-center lg:col-span-6 lg:items-end">
          {/* SVG silhouette clip matching the exact hardware unit outline */}
          <svg width="0" height="0" aria-hidden="true" className="absolute">
            <defs>
              <clipPath
                id="hero-disc-silhouette"
                clipPathUnits="objectBoundingBox"
              >
                <rect x="0.098" y="0.164" width="0.38" height="0.654" rx="0.024" />
                <rect x="0.16" y="0.134" width="0.28" height="0.728" rx="0.024" />
                <circle cx="0.504" cy="0.497" r="0.399" />
              </clipPath>
            </defs>
          </svg>

          <div className="relative flex w-full max-w-[244px] items-center justify-center sm:max-w-[440px] lg:max-w-[540px]">
            {/* Concentric precision calibration rings behind the disc unit */}
            <svg
              viewBox="0 0 560 560"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            >
              <circle
                cx="280"
                cy="280"
                r="268"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
              <circle
                cx="280"
                cy="280"
                r="236"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
              />
              <line
                x1="12"
                y1="280"
                x2="34"
                y2="280"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
              />
              <line
                x1="526"
                y1="280"
                x2="548"
                y2="280"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
              />
              <line
                x1="280"
                y1="12"
                x2="280"
                y2="34"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
              />
              <line
                x1="280"
                y1="526"
                x2="280"
                y2="548"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
              />
            </svg>

            {/* Solid opaque disc hardware video layered above instant LCP poster */}
            <div
              className="relative z-10 aspect-square w-[90%]"
              style={{ clipPath: "url(#hero-disc-silhouette)" }}
            >
              <Image
                src="/images/hero-disc-concept.jpg"
                alt="Industrial concept disc reader hardware"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 768px) 320px, 490px"
                className="object-contain object-center"
              />
              {!prefersReduced && mountVideo ? (
                <video
                  ref={videoRef}
                  src="/videos/hero-disc-concept.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  onCanPlay={() => setVideoReady(true)}
                  aria-label="Spinning industrial concept disc reader hardware"
                  className={`relative z-10 h-full w-full object-contain object-center transition-opacity duration-300 ${
                    videoReady ? "opacity-100" : "opacity-0"
                  }`}
                />
              ) : null}
            </div>
          </div>

          {/* Subtle industrial telemetry bar matching hardware OLED aesthetic */}
          <div className="mt-1.5 flex w-full max-w-[340px] items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono text-[9.5px] tracking-wider whitespace-nowrap text-white/45 sm:mt-2 sm:max-w-[440px] sm:pt-3 sm:text-[11px] lg:max-w-[540px]">
            <span>SYS // DATA · QUANTUM · DRONES</span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-white/65">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5d22]" />
              <span>ISI · IITM · BSERC</span>
            </span>
          </div>
        </div>
      </div>

      {/* Bottom-left GitHub & LinkedIn Icon-Only Logo Buttons */}
      <div className="absolute bottom-[16px] left-[20px] z-20 flex items-center gap-2.5 sm:bottom-[24px] sm:gap-3 lg:bottom-[40px] lg:left-[6.349vw]">
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub profile"
          title="GitHub"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/80 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 sm:h-11 sm:w-11"
        >
          <Image
            src="/images/github-logo.png"
            alt="GitHub"
            width={24}
            height={24}
            className="h-5 w-5 rounded-full object-contain sm:h-6 sm:w-6"
          />
        </a>

        <a
          href={profile.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn profile"
          title="LinkedIn"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/80 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0a66c2]/70 hover:bg-[#0a66c2]/15 sm:h-11 sm:w-11"
        >
          <Image
            src="/images/linkedin-logo.png"
            alt="LinkedIn"
            width={24}
            height={24}
            className="h-5 w-5 rounded-[5px] object-contain sm:h-6 sm:w-6"
          />
        </a>
      </div>
    </section>
  );
}
