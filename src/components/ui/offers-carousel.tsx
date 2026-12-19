"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Compass } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export interface CarouselItem {
  id: number | string;
  imageUrl: string;
  imageAlt?: string;
  title: string;
  subtitle: string;
  badge?: string;
  highlight?: string;
  tags?: string[];
  ctaLabel?: string;
  topicPrompt?: string;
}

export interface OffersCarouselProps {
  offerIcon?: React.ReactNode;
  offerEyebrow?: string;
  offerTitle: string;
  offerAccentWord?: string;
  offerSubtitle: string;
  ctaText: string;
  onCtaClick: () => void;
  onItemClick?: (item: CarouselItem) => void;
  items: CarouselItem[];
  className?: string;
}

const ItemCard = ({
  item,
  onItemClick,
  prefersReduced,
}: {
  item: CarouselItem;
  onItemClick?: (item: CarouselItem) => void;
  prefersReduced: boolean | null;
}) => (
  <motion.article
    className="group flex w-[256px] flex-shrink-0 sm:w-[300px]"
    whileHover={prefersReduced ? undefined : { y: -5 }}
    transition={{ type: "spring", stiffness: 300, damping: 24 }}
  >
    <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] shadow-[var(--shadow-soft)] transition-colors duration-300 group-hover:border-[var(--border-strong)]">
      <div className="relative h-32 w-full overflow-hidden bg-[var(--surface-muted)] sm:h-40">
        <Image
          src={item.imageUrl}
          alt={item.imageAlt || item.title}
          fill
          sizes="300px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
        />
        {item.badge ? (
          <div className="accent-gradient absolute bottom-3 right-3 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-white shadow-sm">
            {item.badge}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold leading-snug tracking-tight text-[var(--text)]">
              {item.title}
            </h3>
            {item.highlight ? (
              <span className="flex-shrink-0 rounded-full border border-[#ff6a1a]/35 bg-[#ff6a1a]/12 px-2 py-0.5 font-mono text-[10px] font-medium text-[#ffb27a]">
                {item.highlight}
              </span>
            ) : null}
          </div>

          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            {item.subtitle}
          </p>

          {item.tags && item.tags.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        {onItemClick ? (
          <div className="mt-3.5 border-t border-[var(--border)] pt-3 sm:mt-5 sm:pt-4">
            <button
              type="button"
              onClick={() => onItemClick(item)}
              className="group/btn inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--text)] transition-colors hover:text-[#ff6a1a]"
            >
              <span>{item.ctaLabel || "Collaborate on this"}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  </motion.article>
);

export const OffersCarousel = React.forwardRef<
  HTMLDivElement,
  OffersCarouselProps
>(
  (
    {
      offerIcon,
      offerEyebrow = "Focus & Research",
      offerTitle,
      offerAccentWord,
      offerSubtitle,
      ctaText,
      onCtaClick,
      onItemClick,
      items,
      className,
    },
    ref
  ) => {
    const carouselRef = React.useRef<HTMLDivElement>(null);
    const prefersReduced = useReducedMotion();
    const [isAtStart, setIsAtStart] = React.useState(true);
    const [isAtEnd, setIsAtEnd] = React.useState(false);

    const scroll = (direction: "left" | "right") => {
      if (!carouselRef.current) return;
      const scrollAmount = Math.max(carouselRef.current.clientWidth * 0.78, 280);
      const newScrollLeft =
        carouselRef.current.scrollLeft +
        (direction === "right" ? scrollAmount : -scrollAmount);
      carouselRef.current.scrollTo({
        left: newScrollLeft,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    };

    const checkScrollPosition = React.useCallback(() => {
      if (!carouselRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setIsAtStart(scrollLeft < 10);
      setIsAtEnd(scrollWidth - scrollLeft - clientWidth < 10);
    }, []);

    React.useEffect(() => {
      const currentCarousel = carouselRef.current;
      if (!currentCarousel) return;

      checkScrollPosition();
      currentCarousel.addEventListener("scroll", checkScrollPosition, {
        passive: true,
      });
      window.addEventListener("resize", checkScrollPosition);

      return () => {
        currentCarousel.removeEventListener("scroll", checkScrollPosition);
        window.removeEventListener("resize", checkScrollPosition);
      };
    }, [checkScrollPosition, items]);

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-6xl rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-soft)] sm:p-7 lg:p-8",
          className
        )}
      >
        <div className="grid grid-cols-1 items-center gap-5 sm:gap-7 lg:grid-cols-12">
          {/* Left: Domain Summary & CTA Rail */}
          <div className="flex flex-col items-start text-left lg:col-span-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1">
              {offerIcon || (
                <Compass className="h-3.5 w-3.5 text-[#ff6a1a]" aria-hidden="true" />
              )}
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                {offerEyebrow}
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
              {offerTitle}{" "}
              {offerAccentWord ? (
                <span className="font-serif italic font-normal accent-gradient-text">
                  {offerAccentWord}
                </span>
              ) : null}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {offerSubtitle}
            </p>

            <Button
              variant="outline"
              className="mt-4 w-full max-w-xs sm:mt-6 lg:w-auto"
              onClick={onCtaClick}
            >
              <span>{ctaText}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          {/* Right: Horizontal Cards Carousel */}
          <div className="relative min-w-0 lg:col-span-9">
            <div
              ref={carouselRef}
              className="scrollbar-hide overflow-x-auto pb-1"
            >
              <div className="flex gap-4 px-0.5 py-2">
                {items.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    onItemClick={onItemClick}
                    prefersReduced={prefersReduced}
                  />
                ))}
              </div>
            </div>

            {!isAtStart ? (
              <Button
                variant="outline"
                size="icon"
                className="absolute left-0 top-1/2 z-10 hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/85 shadow-lg backdrop-blur-md md:flex"
                onClick={() => scroll("left")}
                aria-label="Scroll domains left"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            ) : null}

            {!isAtEnd ? (
              <Button
                variant="outline"
                size="icon"
                className="absolute right-0 top-1/2 z-10 hidden h-9 w-9 translate-x-1/2 -translate-y-1/2 rounded-full bg-black/85 shadow-lg backdrop-blur-md md:flex"
                onClick={() => scroll("right")}
                aria-label="Scroll domains right"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    );
  }
);

OffersCarousel.displayName = "OffersCarousel";
