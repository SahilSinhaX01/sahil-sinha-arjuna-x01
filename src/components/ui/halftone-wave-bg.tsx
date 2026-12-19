"use client";

import React, { useEffect, useRef } from "react";

export function HalftoneWaveBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let reducedMotion = mq?.matches ?? false;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = false;
    let hasDrawnStatic = false;
    let lastDrawMs = 0;
    const frameStepMs = 1000 / 24;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#ffffff";

      const spacing = 16;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const twoPi = Math.PI * 2;

      for (let row = 0; row < rows; row++) {
        const y = row * spacing + 8;
        const ny = row * 0.16;

        for (let col = 0; col < cols; col++) {
          const x = col * spacing + 8;
          const nx = col * 0.14;

          // Multi-wave interference matching monochrome halftone dot clusters
          const w1 = Math.sin(nx * 0.85 + timeSec * 1.05) * Math.cos(ny * 0.9 - timeSec * 0.72);
          const w2 = Math.sin((nx + ny) * 0.55 - timeSec * 0.82);
          const w3 = Math.cos(nx * 0.42 - ny * 0.68 + timeSec * 0.55);

          const raw = (w1 * 0.48 + w2 * 0.34 + w3 * 0.24 + 1.06) / 2.12;
          const clamped = raw < 0 ? 0 : raw > 1 ? 1 : raw;
          const energy = Math.pow(clamped, 1.55);

          const radius = 0.65 + energy * 2.45;
          ctx.globalAlpha = 0.06 + energy * 0.72;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, twoPi);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const startTime = performance.now();

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible || document.visibilityState !== "visible" || reducedMotion) {
        return;
      }
      if (now - lastDrawMs >= frameStepMs) {
        lastDrawMs = now;
        drawFrame((now - startTime) * 0.001);
      }
      rafId = requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      if (!isVisible) return;
      if (reducedMotion) {
        if (!hasDrawnStatic) {
          drawFrame(1.4);
          hasDrawnStatic = true;
        }
        return;
      }
      if (document.visibilityState === "visible") {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleMotionChange = () => {
      reducedMotion = mq?.matches ?? false;
      hasDrawnStatic = false;
      syncLoop();
    };

    const observer = new ResizeObserver(() => {
      resize();
      hasDrawnStatic = false;
      if (isVisible && reducedMotion) {
        drawFrame(1.4);
        hasDrawnStatic = true;
      }
    });

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              syncLoop();
            },
            { rootMargin: "200px" }
          )
        : null;

    resize();
    observer.observe(parent);
    if (io) {
      io.observe(parent);
    } else {
      isVisible = true;
      syncLoop();
    }
    mq?.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", syncLoop);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      io?.disconnect();
      mq?.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", syncLoop);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="h-full w-full opacity-90" />
      {/* Soft top/bottom vignette blending cleanly into adjacent black sections */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/20 to-black" />
    </div>
  );
}
