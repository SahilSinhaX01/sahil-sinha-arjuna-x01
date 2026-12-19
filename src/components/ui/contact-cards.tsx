"use client";

import {
  Fragment,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type ContributionDay = {
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  count: number;
  /** Intensity level 0–4; inferred from count when omitted. */
  level?: 0 | 1 | 2 | 3 | 4;
};

export type ContactLink = {
  label: string;
  href: string;
  icon: ReactNode;
  /** Preview card shown above the row while hovered or focused. */
  card: ReactNode;
};

type ContactCardsProps = {
  /** Email address copied in place via the copy button. */
  email?: string;
  /** GitHub configuration used to display the interactive contribution card. */
  github?: {
    username: string;
    url?: string;
    days?: ContributionDay[];
    avatar?: ReactNode;
  };
  /** Additional social or channel links rendered beside GitHub. */
  links?: ContactLink[];
  labels?: { copy?: string; copied?: string; contributions?: string };
  locale?: string;
  className?: string;
};

const CONTRIBUTIONS_API = "https://github-contributions-api.jogruber.de/v4";

const LEVEL_CLASSES = [
  "bg-zinc-900/10 dark:bg-zinc-100/10",
  "bg-green-600/20 dark:bg-green-400/20",
  "bg-green-600/40 dark:bg-green-400/40",
  "bg-green-600/65 dark:bg-green-400/65",
  "bg-green-600/90 dark:bg-green-400/90",
];

const CARD_KEYFRAMES = `
@keyframes cc-in {
  from { opacity: 0; transform: translateX(calc(var(--cc-dir, 1) * 64px)) scale(0.97); filter: blur(6px); }
}
@keyframes cc-out {
  to { opacity: 0; transform: translateX(calc(var(--cc-dir, 1) * -64px)) scale(0.97); filter: blur(6px); }
}`;

export default function ContactCards({
  email,
  github,
  links = [],
  labels,
  locale,
  className = "",
}: ContactCardsProps) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [outgoing, setOutgoing] = useState<{
    index: number;
    direction: number;
    key: number;
  }>();
  const [entryKey, setEntryKey] = useState(0);
  const [box, setBox] = useState({ left: 0, width: 0, height: 0 });
  const [morphing, setMorphing] = useState(false);
  const [nearViewport, setNearViewport] = useState(false);

  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rowRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNearViewport(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearViewport(true);
          io.disconnect();
        }
      },
      { rootMargin: "500px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const contentRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const items: ContactLink[] = [
    ...(github
      ? [
          {
            label: "GitHub",
            href: github.url ?? `https://github.com/${github.username}`,
            icon: <GithubIcon />,
            card: (
              <GithubCard
                github={github}
                enabled={nearViewport || open}
                locale={locale}
                contributionsLabel={
                  labels?.contributions ?? "contributions in the last year"
                }
              />
            ),
          },
        ]
      : []),
    ...links,
  ];

  useLayoutEffect(() => {
    const content = contentRef.current;
    const link = linkRefs.current[index];
    const row = rowRef.current;
    if (!open || !content || !link || !row) return;

    const updateBox = () => {
      const cardWidth = content.offsetWidth;
      const cardHeight = content.offsetHeight;
      const rowRect = row.getBoundingClientRect();
      const rawLeft = link.offsetLeft + link.offsetWidth / 2;

      // Keep centered floating popup safely inside the viewport edges on all screen widths.
      const margin = 12;
      const minLeft = margin - rowRect.left + cardWidth / 2;
      const maxLeft = window.innerWidth - margin - rowRect.left - cardWidth / 2;
      const clampedLeft =
        minLeft <= maxLeft
          ? Math.min(Math.max(rawLeft, minLeft), maxLeft)
          : rawLeft;

      setBox({
        left: clampedLeft,
        width: cardWidth,
        height: cardHeight,
      });
    };

    updateBox();

    const ro = new ResizeObserver(updateBox);
    ro.observe(content);
    window.addEventListener("resize", updateBox);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateBox);
    };
  }, [open, index, entryKey]);

  useEffect(() => {
    if (!outgoing) return;
    const timeout = setTimeout(() => setOutgoing(undefined), 400);
    return () => clearTimeout(timeout);
  }, [outgoing]);

  function handleEnter(next: number) {
    if (open && next === index) return;
    if (open) {
      setOutgoing({
        index,
        direction: Math.sign(next - index) || 1,
        key: entryKey,
      });
      setDirection(Math.sign(next - index) || 1);
    }
    setMorphing(open);
    setIndex(next);
    setEntryKey((key) => key + 1);
    setOpen(true);
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <style>{CARD_KEYFRAMES}</style>

      {email ? <CopyEmailButton email={email} labels={labels} /> : null}

      <div
        ref={rowRef}
        className="relative flex items-center"
        onMouseLeave={() => {
          setOpen(false);
          setOutgoing(undefined);
          setMorphing(false);
        }}
      >
        {items.map((item, itemIndex) => (
          <a
            key={item.label}
            ref={(node) => {
              linkRefs.current[itemIndex] = node;
            }}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            onMouseEnter={() => handleEnter(itemIndex)}
            onFocus={() => handleEnter(itemIndex)}
            className="relative z-10 p-2 text-zinc-400 transition-colors hover:text-white focus-visible:text-white"
          >
            {item.icon}
          </a>
        ))}

        <div
          aria-hidden={!open}
          style={{
            left: box.left,
            width: box.width,
            height: box.height,
            contain: "paint",
          }}
          className={`absolute bottom-[calc(100%+0.5rem)] z-40 flex origin-bottom items-end overflow-hidden rounded-3xl bg-white shadow-2xl ring ring-zinc-900/10 dark:bg-zinc-900 dark:ring-zinc-100/15 ${
            morphing
              ? "transition-[left,width,height,opacity,transform] duration-400 ease-[cubic-bezier(0.32,0.72,0,1)]"
              : "transition-[opacity,transform] duration-200 ease-out"
          } ${
            open
              ? "-translate-x-1/2 scale-100 opacity-100"
              : "pointer-events-none -translate-x-1/2 translate-y-1 scale-[0.97] opacity-0"
          }`}
        >
          {outgoing ? (
            <div
              key={`out-${outgoing.key}`}
              onAnimationEnd={(event) => {
                if (event.target === event.currentTarget) {
                  setOutgoing(undefined);
                }
              }}
              style={
                {
                  "--cc-dir": outgoing.direction,
                  animation:
                    "cc-out 0.35s cubic-bezier(0.32,0.72,0,1) forwards",
                } as React.CSSProperties
              }
              className="absolute"
            >
              {items[outgoing.index]?.card}
            </div>
          ) : null}

          <div
            key={`in-${entryKey}`}
            ref={contentRef}
            style={
              {
                "--cc-dir": direction,
                animation: morphing
                  ? "cc-in 0.4s cubic-bezier(0.32,0.72,0,1) backwards"
                  : undefined,
              } as React.CSSProperties
            }
            className="absolute"
          >
            {items[index]?.card}
          </div>
        </div>

        {/* Pointer bridge keeps the popover open while moving from icons to the card. */}
        <div className="absolute inset-0 -top-2" />
      </div>
    </div>
  );
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fall back to execCommand when Clipboard API is restricted.
  }

  try {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.append(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  } catch {
    return false;
  }
}

export function CopyEmailButton({
  email,
  labels,
  className = "",
}: {
  email: string;
  labels?: { copy?: string; copied?: string };
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  async function handleCopy() {
    const copied = await copyText(email);
    setState(copied ? "copied" : "manual");
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setState("idle"), copied ? 3000 : 8000);
  }

  const idleLabel = labels?.copy ?? "Copy my email";
  const copiedLabel = labels?.copied ?? "Email copied!";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={idleLabel}
      className={`relative flex cursor-pointer items-center justify-center rounded-2xl bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 transition-all hover:bg-zinc-900/90 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-100/90 ${className}`}
    >
      <span
        className={`transition-all duration-500 ${
          state === "idle" ? "" : "opacity-0 blur-[2px]"
        }`}
      >
        {idleLabel}
      </span>
      <span
        aria-live="polite"
        className={`absolute transition-all duration-500 ${
          state === "idle" ? "opacity-0 blur-[2px]" : ""
        }`}
      >
        {state === "manual" ? email : copiedLabel}
      </span>
    </button>
  );
}

function GithubCard({
  github,
  enabled,
  locale,
  contributionsLabel,
}: {
  github: NonNullable<ContactCardsProps["github"]>;
  enabled: boolean;
  locale?: string;
  contributionsLabel: string;
}) {
  const [fetched, setFetched] = useState<ContributionDay[]>();

  useEffect(() => {
    if (!enabled || github.days || fetched !== undefined) return;
    let cancelled = false;

    fetch(`${CONTRIBUTIONS_API}/${encodeURIComponent(github.username)}?y=last`)
      .then((response) =>
        response.ok ? response.json() : Promise.reject(response.status),
      )
      .then((data: { contributions: ContributionDay[] }) => {
        if (!cancelled) setFetched(data.contributions);
      })
      .catch(() => {
        if (!cancelled) setFetched([]);
      });

    return () => {
      cancelled = true;
    };
  }, [enabled, fetched, github.days, github.username]);

  const days = github.days ?? fetched ?? [];
  const total = days.reduce((sum, day) => sum + day.count, 0);

  return (
    <div className="flex w-[min(22rem,calc(100vw-3rem))] flex-col gap-3 p-3.5 text-zinc-900 dark:text-zinc-100">
      <div className="flex items-center gap-3">
        {github.avatar ?? (
          <span className="block size-10 shrink-0 rounded-full bg-gradient-to-br from-orange-300 to-red-500" />
        )}
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-medium">{github.username}</span>
          <span className="text-xs text-zinc-400">
            {total.toLocaleString(locale)} {contributionsLabel}
          </span>
        </div>
      </div>
      <ContributionGraph days={days} locale={locale} />
    </div>
  );
}

type HoveredDayState = {
  day: ContributionDay;
  left: number;
  top: number;
  containerWidth: number;
};

/** Year of activity in a 7-row grid with clamped hover tooltip. */
export function ContributionGraph({
  days,
  locale,
  className = "",
}: {
  days: ContributionDay[];
  locale?: string;
  className?: string;
}) {
  const [hovered, setHovered] = useState<HoveredDayState>();
  const containerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const weeks = useMemo(() => {
    if (days.length === 0) return [];
    const result: (ContributionDay | undefined)[][] = [];
    let week: (ContributionDay | undefined)[] = Array.from({
      length: new Date(`${days[0].date}T00:00:00Z`).getUTCDay(),
    });

    for (const day of days) {
      week.push(day);
      if (week.length === 7) {
        result.push(week);
        week = [];
      }
    }

    if (week.length > 0) {
      result.push([
        ...week,
        ...Array.from<undefined>({ length: 7 - week.length }),
      ]);
    }

    return result;
  }, [days]);

  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "long",
        timeZone: "UTC",
      }),
    [locale],
  );

  useLayoutEffect(() => {
    const el = tooltipRef.current;
    if (!el || !hovered) return;
    const halfWidth = el.offsetWidth / 2;
    const clampedLeft = Math.min(
      Math.max(hovered.left, halfWidth),
      Math.max(halfWidth, hovered.containerWidth - halfWidth),
    );
    el.style.left = `${clampedLeft}px`;
  }, [hovered]);

  return (
    <div
      ref={containerRef}
      onPointerOver={(event) => {
        const target = event.target as HTMLElement;
        const { date, count } = target.dataset;
        if (!date) {
          setHovered(undefined);
          return;
        }
        setHovered({
          day: { date, count: Number(count) },
          left: target.offsetLeft + target.offsetWidth / 2,
          top: target.offsetTop,
          containerWidth: containerRef.current?.clientWidth ?? 0,
        });
      }}
      onPointerLeave={() => setHovered(undefined)}
      className={`relative flex w-full flex-col gap-2 ${className}`}
    >
      <div
        className="grid grid-flow-col grid-rows-7 gap-[1.5px]"
        style={{
          gridTemplateColumns: `repeat(${Math.max(1, weeks.length)}, minmax(0, 1fr))`,
        }}
      >
        {weeks.map((week, weekIndex) => (
          <Fragment key={weekIndex}>
            {week.map((day, dayIndex) => (
              <div
                key={dayIndex}
                data-date={day?.date}
                data-count={day?.count}
                className={`aspect-square w-full rounded-[1.5px] ${
                  day ? LEVEL_CLASSES[day.level ?? levelOf(day.count)] : ""
                }`}
              />
            ))}
          </Fragment>
        ))}
      </div>

      <div
        ref={tooltipRef}
        style={{ left: hovered?.left ?? 0, top: hovered?.top ?? 0 }}
        className={`pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+0.25rem)] rounded-xl bg-zinc-900 px-2 py-1 text-xs whitespace-nowrap text-zinc-100 shadow-lg transition-opacity duration-100 dark:bg-zinc-950 ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
      >
        {hovered
          ? `${hovered.day.count} contribution${
              hovered.day.count === 1 ? "" : "s"
            } · ${formatter.format(new Date(hovered.day.date))}`
          : ""}
      </div>
    </div>
  );
}

function levelOf(count: number): 0 | 1 | 2 | 3 | 4 {
  return count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 9 ? 3 : 4;
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}
