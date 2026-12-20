"use client";

import React, { useEffect } from "react";
import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

/**
 * Scrolls to an element on the current page via the active Lenis instance
 * (canceling wheel momentum) or native scrollIntoView fallback.
 */
export function scrollToSection(sectionId: string): boolean {
  if (typeof window === "undefined") return false;
  const target = document.getElementById(sectionId);
  if (!target) return false;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (activeLenis) {
    activeLenis.scrollTo(target, {
      immediate: prefersReduced,
      force: true,
    });
  } else {
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  }

  const targetHash = `#${sectionId}`;
  if (window.location.hash !== targetHash) {
    window.history.replaceState(null, "", targetHash);
  }
  return true;
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isCoarsePointer || window.innerWidth < 1024) return;

    let rafId = 0;
    let disposed = false;
    let destroyLenis: (() => void) | undefined;

    const start = async () => {
      if (disposed) return;
      const { default: Lenis } = await import("lenis");
      if (disposed) return;

      const lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      activeLenis = lenis;

      const raf = (time: number) => {
        if (disposed) return;
        if (document.visibilityState === "visible") {
          lenis.raf(time);
        }
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      destroyLenis = () => {
        cancelAnimationFrame(rafId);
        if (activeLenis === lenis) {
          activeLenis = null;
        }
        lenis.destroy();
      };
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(() => void start(), { timeout: 600 });
    } else {
      timerId = setTimeout(() => void start(), 300);
    }

    return () => {
      disposed = true;
      if (idleId !== undefined && win.cancelIdleCallback) {
        win.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) clearTimeout(timerId);
      destroyLenis?.();
    };
  }, []);

  return <>{children}</>;
}
