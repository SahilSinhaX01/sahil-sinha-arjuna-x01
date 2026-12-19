"use client";

import * as React from "react";
import { Briefcase, ChevronLeft, ChevronRight } from "lucide-react";

export interface IsthmusMilestone {
  id: string;
  year: string;
  rulerLabel: string;
  title: string;
  subtitle: string;
  caption: string;
  tags?: string[];
  imageUrl?: string;
  imageAlt?: string;
  videoUrl?: string;
  posterUrl?: string;
  badgeLogos?: Array<{ src: string; alt: string; lightBg?: boolean }>;
  isPlaceholder?: boolean;
}

interface IsthmusTimelineProps {
  items: IsthmusMilestone[];
  background?: string;
  openWidth?: number;
  shutWidth?: number;
  height?: number;
  spacing?: number;
  radius?: number;
}

const PLACEHOLDER_TONES = [
  ["#191b22", "#101217", "#262a34"],
  ["#1b1820", "#121016", "#2c2633"],
  ["#161b1e", "#0e1214", "#222b30"],
] as const;

function bound(v: number, lo = 0, hi = 1): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function soften(t: number): number {
  return t * t * (3 - 2 * t);
}

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

function measureRow(
  count: number,
  focus: number,
  open: number,
  shut: number,
  spacing: number
) {
  const widths: number[] = [];
  const starts: number[] = [];
  let run = 0;

  for (let i = 0; i < count; i++) {
    const nearness = 1 - Math.min(1, Math.abs(i - focus));
    widths[i] = shut + (open - shut) * soften(nearness);
    starts[i] = run;
    run += widths[i] + spacing;
  }

  const lo = Math.max(0, Math.min(count - 1, Math.floor(focus)));
  const hi = Math.min(count - 1, lo + 1);
  const frac = focus - lo;
  const midLo = starts[lo] + widths[lo] / 2;
  const midHi = starts[hi] + widths[hi] / 2;

  return {
    widths,
    starts,
    middle: midLo + (midHi - midLo) * frac,
  };
}

function fitStage(
  stageWidth: number,
  openWidth: number,
  shutWidth: number,
  trackHeight: number,
  spacing: number
) {
  const phone = stageWidth < 640;
  const tablet = !phone && stageWidth < 1024;
  const edge = phone ? 16 : tablet ? 24 : 32;
  const shut = phone
    ? Math.min(shutWidth, Math.max(36, stageWidth * 0.11))
    : tablet
      ? Math.min(shutWidth, 64)
      : shutWidth;
  const gap = phone
    ? Math.min(spacing, 8)
    : tablet
      ? Math.min(spacing, 10)
      : spacing;
  const sides = phone ? shut * 1.4 + gap * 2 : shut * 2.2 + gap * 3;
  const open = Math.max(240, Math.min(openWidth, stageWidth - edge * 2 - sides));
  const height = phone
    ? Math.max(240, Math.min(open * 0.82, trackHeight + 20))
    : trackHeight;
  const textScale = bound(open / Math.max(1, openWidth), phone ? 0.86 : 0.92, 1);
  const step = phone ? 112 : tablet ? 128 : 156;

  return { open, shut, height, gap, step, textScale, edge };
}

function rulerMarks(count: number, step: number) {
  const reach = Math.ceil(1600 / Math.max(40, step));
  const marks: Array<{ x: number; major: boolean; index: number }> = [];

  for (let k = -reach * 4; k <= (count - 1 + reach) * 4; k++) {
    const major = k % 4 === 0;
    const rawIdx = major ? k / 4 : -1;
    marks.push({
      x: (k * step) / 4,
      major,
      index: rawIdx >= 0 && rawIdx < count ? rawIdx : -1,
    });
  }
  return marks;
}

export function IsthmusTimeline({
  items,
  background = "#090a0d",
  openWidth = 540,
  shutWidth = 88,
  height = 250,
  spacing = 14,
  radius = 18,
}: IsthmusTimelineProps) {
  const count = items.length;
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [prefersReduced, setPrefersReduced] = React.useState(false);
  const [nearViewport, setNearViewport] = React.useState(false);
  const [inView, setInView] = React.useState(false);

  const stageRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const imgRefs = React.useRef<Array<HTMLElement | null>>([]);
  const veilRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const scrimRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const noteRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const badgeRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const stripRef = React.useRef<HTMLDivElement>(null);
  const labelRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const counterRef = React.useRef<HTMLSpanElement>(null);

  const [fit, setFit] = React.useState(() =>
    fitStage(1088, openWidth, shutWidth, height, spacing)
  );

  const engine = React.useRef({
    shown: 0,
    aim: 0,
    speed: 0,
    frame: 0,
    stamp: 0,
  });

  const liveRef = React.useRef({
    count,
    fit,
    radius,
    prefersReduced,
  });

  React.useEffect(() => {
    liveRef.current = { count, fit, radius, prefersReduced };
  }, [count, fit, radius, prefersReduced]);

  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const draw = React.useCallback((focus: number) => {
    const { count: n, fit: F, radius: baseRadius } = liveRef.current;
    if (n === 0) return;

    const row = measureRow(n, focus, F.open, F.shut, F.gap);
    const between = focus - Math.floor(focus);
    const morph = Math.sin(Math.PI * between) * 0.6;
    const squeeze = morph * F.height * 0.08;
    const cardRound = baseRadius + morph * Math.min(F.open, 200) * 0.18;

    for (let i = 0; i < n; i++) {
      const card = cardRefs.current[i];
      if (!card) continue;

      const far = Math.min(1, Math.abs(i - focus));
      const cut = Math.max(0, (F.open - row.widths[i]) / 2);
      const centre = row.starts[i] + row.widths[i] / 2 - row.middle;
      const lift = squeeze * (0.6 + 0.4 * (1 - far));

      card.style.transform = `translate3d(${centre}px, 0, 0)`;
      card.style.clipPath = `inset(${lift}px ${cut}px ${lift}px ${cut}px round ${cardRound}px)`;

      const veil = veilRefs.current[i];
      if (veil) veil.style.opacity = String(far * 0.58);

      const scrim = scrimRefs.current[i];
      if (scrim) scrim.style.opacity = String(1 - far * 0.85);

      const note = noteRefs.current[i];
      if (note) note.style.setProperty("--show", String(bound(1 - far * 1.8)));

      const badge = badgeRefs.current[i];
      if (badge) badge.style.opacity = String(bound(1 - far * 1.8));

      const pic = imgRefs.current[i];
      if (pic) {
        const drift = Math.max(-1, Math.min(1, i - focus)) * F.open * 0.06;
        pic.style.transform = `translate3d(${drift}px, 0, 0) scale(${1 + far * 0.05 + morph * 0.08})`;
      }
    }

    if (stripRef.current) {
      stripRef.current.style.transform = `translate3d(${-focus * F.step}px, 0, 0)`;
    }

    for (let i = 0; i < n; i++) {
      const tag = labelRefs.current[i];
      if (!tag) continue;
      const near = 1 - Math.min(1, Math.abs(i - focus));
      tag.style.color = near > 0.5 ? "#ffffff" : "#6a6a68";
    }

    if (counterRef.current) {
      const at = Math.round(focus) + 1;
      counterRef.current.textContent = `${pad2(at)} / ${pad2(n)}`;
    }
  }, []);

  React.useEffect(() => {
    const e = engine.current;
    e.aim = activeIndex;
    if (prefersReduced) {
      e.shown = activeIndex;
      e.speed = 0;
      draw(e.shown);
      return;
    }

    const tick = (now: number) => {
      e.frame = 0;
      const dt = e.stamp ? Math.min(0.05, (now - e.stamp) / 1000) : 1 / 60;
      e.stamp = now;

      if (liveRef.current.prefersReduced) {
        e.shown = e.aim;
        e.speed = 0;
      } else {
        const stiff = 198;
        const damp = 2 * Math.sqrt(stiff);
        let left = dt;
        while (left > 0) {
          const h = Math.min(left, 1 / 240);
          e.speed += ((e.aim - e.shown) * stiff - e.speed * damp) * h;
          e.shown += e.speed * h;
          left -= h;
        }
      }

      if (Math.abs(e.aim - e.shown) < 8e-5 && Math.abs(e.speed) < 4e-4) {
        e.shown = e.aim;
        e.speed = 0;
      }

      draw(e.shown);

      if (e.shown !== e.aim) {
        e.frame = requestAnimationFrame(tick);
      } else {
        e.stamp = 0;
      }
    };

    if (!e.frame) {
      e.frame = requestAnimationFrame(tick);
    }
  }, [activeIndex, draw, prefersReduced]);

  React.useEffect(() => {
    const e = engine.current;
    const refit = () => {
      if (!stageRef.current) return;
      const w = stageRef.current.clientWidth || window.innerWidth;
      const next = fitStage(w, openWidth, shutWidth, height, spacing);
      setFit(next);
      liveRef.current.fit = next;
      draw(e.shown);
    };

    refit();
    window.addEventListener("resize", refit);
    return () => {
      window.removeEventListener("resize", refit);
      if (e.frame) {
        cancelAnimationFrame(e.frame);
        e.frame = 0;
      }
    };
  }, [draw, height, openWidth, shutWidth, spacing]);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNearViewport(true);
      setInView(true);
      return;
    }

    const nearObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearViewport(true);
          nearObserver.disconnect();
        }
      },
      { rootMargin: "350px" }
    );
    nearObserver.observe(el);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    viewObserver.observe(el);

    return () => {
      nearObserver.disconnect();
      viewObserver.disconnect();
    };
  }, []);

  React.useEffect(() => {
    if (!nearViewport) return;
    items.forEach((item, idx) => {
      const node = imgRefs.current[idx];
      if (!node || !(node instanceof HTMLVideoElement)) return;
      if (inView && idx === activeIndex) {
        void node.play().catch(() => {});
      } else {
        node.pause();
      }
    });
  }, [activeIndex, inView, items, nearViewport]);

  const marks = React.useMemo(
    () => rulerMarks(count, fit.step),
    [count, fit.step]
  );

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(count - 1, index));
    setActiveIndex(clamped);
  };

  if (count === 0) return null;

  return (
    <div
      ref={stageRef}
      style={{ background }}
      className="relative w-full overflow-hidden rounded-[26px] border border-white/10 py-4 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] sm:py-5"
      tabIndex={0}
      aria-label="Research and internships interactive timeline"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          goTo(activeIndex + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          goTo(activeIndex - 1);
        }
      }}
    >
      {/* Top Bar: Isthmus Counter & Prev/Next Controls */}
      <div
        style={{ paddingLeft: fit.edge, paddingRight: fit.edge }}
        className="mb-3.5 flex items-center justify-between"
      >
        <span
          ref={counterRef}
          className="font-mono text-xs tracking-[0.14em] text-[#8a8a88] tabular-nums"
        >
          {pad2(activeIndex + 1)} / {pad2(count)}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            disabled={activeIndex <= 0}
            aria-label="Previous milestone"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 transition-colors hover:border-white/35 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            disabled={activeIndex >= count - 1}
            aria-label="Next milestone"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 transition-colors hover:border-white/35 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Isthmus Morphing Milestone Track */}
      <div
        className="relative flex-shrink-0"
        style={{ height: fit.height }}
      >
        {items.map((item, i) => {
          const tone = PLACEHOLDER_TONES[i % PLACEHOLDER_TONES.length];
          const isCurrent = activeIndex === i;

          return (
            <div
              key={item.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isCurrent}
              aria-label={`${item.year}: ${item.title} — ${item.subtitle}`}
              onClick={() => goTo(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  goTo(i);
                }
              }}
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                width: fit.open,
                marginLeft: -fit.open / 2,
                height: fit.height,
                willChange: "transform, clip-path",
              }}
              className="cursor-pointer focus-visible:outline-none"
            >
              <div
                style={{ borderRadius: radius, background: tone[0] }}
                className="relative h-full w-full overflow-hidden border border-white/12"
              >
                {item.videoUrl ? (
                  <video
                    ref={(el) => {
                      imgRefs.current[i] = el;
                    }}
                    src={nearViewport ? item.videoUrl : undefined}
                    poster={item.posterUrl || item.imageUrl}
                    autoPlay={nearViewport && isCurrent}
                    loop
                    muted
                    playsInline
                    preload="none"
                    aria-label={item.imageAlt || item.title}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "50%",
                      width: fit.open * 1.14,
                      maxWidth: "none",
                      marginLeft: -fit.open * 0.57,
                      height: "100%",
                      objectFit: "cover",
                      transformOrigin: "50% 50%",
                      willChange: "transform",
                    }}
                  />
                ) : item.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    ref={(el) => {
                      imgRefs.current[i] = el;
                    }}
                    src={item.imageUrl}
                    alt={item.imageAlt || item.title}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "50%",
                      width: fit.open * 1.14,
                      maxWidth: "none",
                      marginLeft: -fit.open * 0.57,
                      height: "100%",
                      objectFit: "cover",
                      transformOrigin: "50% 50%",
                      willChange: "transform",
                    }}
                  />
                ) : (
                  <div
                    ref={(el) => {
                      imgRefs.current[i] = el;
                    }}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "50%",
                      width: fit.open * 1.14,
                      maxWidth: "none",
                      marginLeft: -fit.open * 0.57,
                      height: "100%",
                      background: tone[0],
                      willChange: "transform",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        right: "22%",
                        top: "16%",
                        width: 34,
                        height: 34,
                        borderRadius: "50%",
                        background: tone[2],
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        left: "-35%",
                        right: "-35%",
                        bottom: "-30%",
                        height: "62%",
                        borderRadius: "50%",
                        background: tone[1],
                      }}
                    />
                  </div>
                )}

                {/* Bottom Readability Scrim */}
                <div
                  ref={(el) => {
                    scrimRefs.current[i] = el;
                  }}
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: "88%",
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.78) 58%, rgba(0,0,0,0.18) 100%)",
                  }}
                />

                {/* Dim Veil When Collapsed */}
                <div
                  ref={(el) => {
                    veilRefs.current[i] = el;
                  }}
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "#0d0e11",
                  }}
                />

                {/* Top-Right Organization Emblem Badges (blended on expanded card) */}
                {item.badgeLogos && item.badgeLogos.length > 0 ? (
                  <div
                    ref={(el) => {
                      badgeRefs.current[i] = el;
                    }}
                    style={{ opacity: i === 0 ? 1 : 0 }}
                    className="pointer-events-none absolute right-4 top-4 z-10 flex items-center gap-2"
                  >
                    {item.badgeLogos.map((logo) => (
                      <div
                        key={logo.src}
                        className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-white/20 p-1 shadow-lg backdrop-blur-md ${
                          logo.lightBg ? "bg-white/90" : "bg-black/65"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={logo.src}
                          alt={logo.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                ) : null}

                {/* Active Card Overlay Content */}
                <div
                  ref={(el) => {
                    noteRefs.current[i] = el;
                  }}
                  style={
                    {
                      position: "absolute",
                      left: fit.open < 280 ? 16 : 22,
                      bottom: fit.open < 280 ? 14 : 18,
                      width:
                        (fit.open - (fit.open < 280 ? 32 : 44)) /
                        fit.textScale,
                      transform: `scale(${fit.textScale})`,
                      transformOrigin: "0% 100%",
                      "--show": i === 0 ? 1 : 0,
                    } as React.CSSProperties
                  }
                >
                  <div
                    style={{
                      opacity: "calc(var(--show) * 1.6)",
                      transform:
                        "translate3d(0, calc((1 - var(--show)) * 22px), 0)",
                    }}
                    className="flex flex-wrap items-center gap-2"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ffb27a]">
                      {item.year}
                    </span>
                    {item.isPlaceholder ? (
                      <span className="rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-300">
                        Placeholder
                      </span>
                    ) : null}
                  </div>

                  <h3
                    style={{
                      opacity: "calc(var(--show) * 1.6 - 0.25)",
                      transform:
                        "translate3d(0, calc((1 - var(--show)) * 28px), 0)",
                    }}
                    className="mt-1 text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl"
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      opacity: "calc(var(--show) * 1.6 - 0.35)",
                      transform:
                        "translate3d(0, calc((1 - var(--show)) * 32px), 0)",
                    }}
                    className="mt-1 flex items-center gap-1.5 text-xs font-medium text-white/85"
                  >
                    <Briefcase
                      className="h-3.5 w-3.5 shrink-0 text-[#ff6a1a]"
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.subtitle}</span>
                  </p>

                  <p
                    style={{
                      opacity: "calc(var(--show) * 1.6 - 0.5)",
                      transform:
                        "translate3d(0, calc((1 - var(--show)) * 36px), 0)",
                    }}
                    className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/75"
                  >
                    {item.caption}
                  </p>

                  {item.tags && item.tags.length > 0 ? (
                    <div
                      style={{
                        opacity: "calc(var(--show) * 1.6 - 0.6)",
                        transform:
                          "translate3d(0, calc((1 - var(--show)) * 40px), 0)",
                      }}
                      className="mt-2.5 flex flex-wrap gap-1.5"
                    >
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[9.5px] text-white/80 backdrop-blur-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edge-to-Edge Calibrated Timeline Ruler */}
      <div className="relative mt-4 h-11 w-full flex-shrink-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-[#2b2c30]" />
        <div
          aria-hidden="true"
          className="accent-gradient absolute left-1/2 top-0 z-10 h-5 w-[1.5px] -translate-x-1/2"
        />

        <div className="absolute left-1/2 top-0 h-12">
          <div
            ref={stripRef}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              height: 48,
              willChange: "transform",
            }}
          >
            {marks.map((t, k) => (
              <React.Fragment key={k}>
                <div
                  style={{
                    position: "absolute",
                    left: t.x,
                    top: 0,
                    width: 1,
                    height: t.index >= 0 ? 12 : t.major ? 8 : 5,
                    background: t.index >= 0 ? "#5a5a5c" : "#2e2f33",
                  }}
                />
                {t.index >= 0 ? (
                  <button
                    type="button"
                    ref={(el) => {
                      labelRefs.current[t.index] = el;
                    }}
                    onClick={() => goTo(t.index)}
                    style={{
                      position: "absolute",
                      left: t.x - 50,
                      width: 100,
                      top: 22,
                    }}
                    className="cursor-pointer whitespace-nowrap text-center font-mono text-[10px] tracking-tight transition-colors hover:text-white sm:text-[11px] sm:tracking-wider"
                  >
                    {items[t.index].rulerLabel}
                  </button>
                ) : null}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
