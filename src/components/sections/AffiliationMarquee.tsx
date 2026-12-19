"use client";

import React from "react";
import Image from "next/image";
import { profile } from "@/data/profile";

export function AffiliationMarquee() {
  const repeated = [
    ...profile.affiliations,
    ...profile.affiliations,
    ...profile.affiliations,
    ...profile.affiliations,
  ];

  return (
    <section
      aria-label="Where I have worked and studied"
      className="w-full bg-black pt-8 pb-4 sm:pt-[70px] sm:pb-[30px]"
    >
      <div className="px-[20px] lg:px-[6.349vw]">
        {/* Header matching Askane's .home-logos_header */}
        <div className="flex flex-col justify-between gap-[8px] md:flex-row md:items-baseline">
          <p className="text-[14px] leading-[1.58] font-normal text-[#9a9896]">
            Where I&apos;ve worked and studied
          </p>
          <p className="font-serif text-[16px] leading-none font-normal italic text-[#9a9896] md:-mt-[2px]">
            ISI Kolkata, IIT Madras, BSERC, ISRO-linked.
          </p>
        </div>

        {/* Hairline marquee strip with 7px corner intersection squares & full-color emblems */}
        <div className="marquee-wrapper relative mt-[18px] overflow-hidden border border-white/10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[4px] -left-[4px] z-10 h-[7px] w-[7px] border border-white/[0.35] bg-black"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[4px] -right-[4px] z-10 h-[7px] w-[7px] border border-white/[0.35] bg-black"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[4px] -left-[4px] z-10 h-[7px] w-[7px] border border-white/[0.35] bg-black"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[4px] -bottom-[4px] z-10 h-[7px] w-[7px] border border-white/[0.35] bg-black"
          />

          <div className="animate-marquee items-stretch">
            {repeated.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="group relative flex h-[84px] min-w-[185px] shrink-0 items-center justify-center gap-3 border-r border-white/10 px-4 sm:h-[112px] sm:min-w-[230px] sm:gap-3.5 sm:px-7 lg:h-[126px] lg:min-w-[270px]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[4px] -right-[4px] z-10 h-[7px] w-[7px] border border-white/[0.35] bg-black"
                />

                {item.logo ? (
                  <div
                    className={`relative h-12 w-12 shrink-0 overflow-hidden lg:h-13 lg:w-13 ${
                      item.invertOnDark ? "rounded-lg bg-white p-1" : ""
                    }`}
                  >
                    <Image
                      src={item.logo}
                      alt={`${item.name} logo`}
                      fill
                      sizes="52px"
                      className={`object-contain transition-transform duration-300 group-hover:scale-105 ${
                        item.invertOnDark ? "" : "mix-blend-lighten"
                      }`}
                    />
                  </div>
                ) : null}

                <div className="min-w-0 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-[16px] font-semibold tracking-[-0.01em] text-white lg:text-[18px]">
                      {item.name}
                    </span>
                    {item.isPlaceholder ? (
                      <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-amber-300">
                        Confirm
                      </span>
                    ) : null}
                  </div>
                  <p className="truncate font-mono text-[11px] text-[#9a9896]">
                    {item.shortLabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
