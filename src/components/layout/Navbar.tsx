"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/components/providers/SmoothScrollProvider";

const navLinks = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
];

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  const setMobileOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    setOpenPath((prev) => {
      const currentOpen = prev === pathname;
      const next = typeof value === "function" ? value(currentOpen) : value;
      return next ? pathname : null;
    });
  };

  const handleContactClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    closeMobile = false
  ) => {
    if (closeMobile) {
      setMobileOpen(false);
      document.documentElement.style.overflow = "";
    }
    if (pathname === "/" && scrollToSection("contact")) {
      e.preventDefault();
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-[100] flex justify-center">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto flex w-full items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen
              ? "mt-0 h-[64px] max-w-full rounded-none border-b border-white/10 bg-black px-[16px]"
              : scrolled
                ? "mt-0 h-[64px] max-w-full rounded-none border-b border-white/[0.08] bg-black/65 px-[16px] backdrop-blur-[16px] lg:h-[77px] lg:pr-[5.291vw] lg:pl-[6.019vw]"
                : "mx-4 mt-4 h-[56px] max-w-5xl rounded-full border border-white/[0.14] bg-black/55 px-3 pl-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_12px_40px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:mx-6 sm:h-[60px] sm:px-3.5 sm:pl-5"
          }`}
        >
          {/* Left Wordmark */}
          <Link
            href="/"
            className={`inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-bold tracking-[-0.03em] text-white transition-all duration-300 ${
              scrolled
                ? "text-[17px] lg:text-[24px]"
                : "text-[15px] sm:text-[18px]"
            }`}
          >
            {!scrolled ? (
              <span
                aria-hidden="true"
                className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-white/25 bg-black ring-1 ring-[#ff6a1a]/25 transition-transform duration-300 sm:h-8 sm:w-8"
              >
                <Image
                  src={profile.avatarImage}
                  alt=""
                  fill
                  sizes="32px"
                  className="object-cover object-top"
                  priority
                />
              </span>
            ) : null}
            <span>{profile.wordmark}</span>
          </Link>

          {/* Center Nav Links — Sliding Pill Hover at Top, Dim-Others Hover on Full-Width Scroll */}
          <ul
            onMouseLeave={() => setHoveredIdx(null)}
            className={`hidden items-center transition-all duration-300 lg:flex ${
              scrolled ? "group/menu gap-[min(110px,7.275vw)]" : "gap-1"
            }`}
          >
            {navLinks.map((item, idx) => (
              <li key={item.href} className="relative">
                <Link
                  href={item.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  className={`relative z-10 block transition-all duration-200 ${
                    scrolled
                      ? "text-[18px] leading-normal font-semibold text-white group-hover/menu:opacity-50 hover:!opacity-100"
                      : "px-5 py-2 text-sm font-medium text-neutral-300 hover:text-white"
                  }`}
                >
                  {!scrolled && hoveredIdx === idx ? (
                    <motion.span
                      layoutId="navbar-hero-hover-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.14]"
                    />
                  ) : null}
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Right CTA + Mobile Menu Button */}
          <div className="flex shrink-0 items-center">
            <Link
              href="/#contact"
              onClick={(e) => handleContactClick(e)}
              className={`group inline-flex shrink-0 items-center whitespace-nowrap leading-none font-semibold transition-all duration-300 ${
                scrolled
                  ? "askane-btn-gradient gap-[8px] rounded-[8px] px-[11px] py-[8px] text-[12px] text-white sm:gap-[10px] sm:px-[12px] sm:py-[9px] sm:text-[13px] lg:gap-[12px] lg:px-[18px] lg:py-[12px] lg:text-[14px]"
                  : "h-9 gap-1.5 rounded-full bg-white px-3.5 text-xs text-black shadow-[0_0_24px_rgba(255,255,255,0.16)] hover:scale-[1.03] hover:bg-neutral-200 sm:h-10 sm:gap-2 sm:px-5 sm:text-sm"
              }`}
            >
              <span>Let&apos;s talk</span>
              {scrolled ? (
                <span
                  aria-hidden="true"
                  className="h-[16px] w-[1px] bg-[#ffffff59]"
                />
              ) : null}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`relative ml-[8px] inline-flex items-center justify-center shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)] backdrop-blur-[10px] transition-all duration-300 lg:hidden ${
                scrolled ? "h-[34px] w-[34px] rounded-[8px]" : "h-9 w-9 rounded-full"
              } ${mobileOpen ? "bg-white/[0.14]" : "bg-white/[0.08]"}`}
            >
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-[14px] rounded-[2px] bg-[#f3f1ee] transition-all duration-300 ${
                  mobileOpen ? "rotate-45" : "-translate-y-[3.25px]"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-[14px] rounded-[2px] bg-[#f3f1ee] transition-all duration-300 ${
                  mobileOpen ? "-rotate-45" : "translate-y-[3.25px]"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Mobile Menu Panel */}
      <div
        id="mobile-nav-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        style={{
          clipPath: mobileOpen ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
          transition: "clip-path 0.7s cubic-bezier(0.76, 0, 0.24, 1)",
        }}
        className={`fixed top-[64px] right-0 left-0 z-[95] h-[calc(100svh-64px)] overflow-y-auto bg-black lg:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="relative flex min-h-full flex-col justify-between px-[16px] pt-[24px] pb-[28px]">
          <ul className="flex flex-col">
            {[...navLinks, { label: "Contact", href: "/#contact" }].map(
              (item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={(e) =>
                      item.href === "/#contact"
                        ? handleContactClick(e, true)
                        : setMobileOpen(false)
                    }
                    className="block border-b border-white/10 pt-[14px] pb-[12px] text-[44px] leading-[1.1] font-medium tracking-[-0.02em] text-[#f3f1ee]"
                  >
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>

          <div className="flex flex-col gap-[20px] pt-[40px]">
            <Link
              href="/#contact"
              onClick={(e) => handleContactClick(e, true)}
              className="text-[24px] leading-[1.4] font-medium text-[#f3f1ee]"
            >
              Got an idea?{" "}
              <span className="font-serif text-[1.12em] font-normal italic accent-gradient-text">
                Let&apos;s talk.
              </span>
            </Link>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="text-[13px] text-[#8d8a8f]"
            >
              github.com/SahilSinhaX01
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
