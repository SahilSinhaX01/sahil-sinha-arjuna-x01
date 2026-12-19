"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Transition,
} from "framer-motion";
import { Squircle } from "@/components/ui/github-activity-utils/squircle";
import { cn } from "@/lib/utils";

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export type Contribution = {
  date: string;
  count: number;
  level: ContributionLevel;
};

export type RepoContribution = {
  name: string;
  count: number;
  logo?: React.ReactNode;
  href?: string;
};

export type GitHubActivityVariant = "white" | "calamansi" | "slate" | "citrus";

const DEFAULT_CELL_SIZE = 12;
const DEFAULT_MONTHS = 12;
const DEFAULT_LABEL = "Top contributions in:";
const WEEKS_PER_MONTH = 365.25 / 12 / 7;
const TOP_REPOS_LIMIT = 3;
const MIN_WIDTH_PX = 300;
const CHROME_HORIZONTAL_PX = 40;
const MIN_MONTH_LABEL_SPAN = 3;

const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const VARIANT_THEMES: Record<
  GitHubActivityVariant,
  { surface: string; ink: string; accent: string[] }
> = {
  white: {
    surface: "bg-white dark:bg-[#111216]",
    ink: "text-[#161616] dark:text-white",
    accent: [
      "rgba(255, 255, 255, 0.16)",
      "rgba(255, 255, 255, 0.36)",
      "rgba(255, 255, 255, 0.62)",
      "rgba(255, 255, 255, 0.94)",
    ],
  },
  calamansi: {
    surface:
      "bg-gradient-to-br from-[#8fa37d] via-[#5c7a67] to-[#39564a] dark:from-[#18241c] dark:via-[#111b15] dark:to-[#0a100d]",
    ink: "text-white",
    accent: ["#d9f2a6", "#b4e84c", "#8fc22f", "#5f8a14"],
  },
  slate: {
    surface:
      "bg-gradient-to-br from-[#a79cb7] via-[#687396] to-[#4a5a7f] dark:from-[#1a1839] dark:via-[#131a2b] dark:to-[#0b101b]",
    ink: "text-white",
    accent: ["#cfc7e0", "#a79cb7", "#7a83a8", "#5f729f"],
  },
  citrus: {
    surface:
      "bg-gradient-to-br from-[#d69f7e] via-[#b87152] to-[#7d4128] dark:from-[#26140c] dark:via-[#190e09] dark:to-[#0d0705]",
    ink: "text-white",
    accent: ["#ffdcb4", "#ffbc80", "#ff9e3d", "#e46a20"],
  },
};

const LEVEL_STEPS: readonly ContributionLevel[] = [0, 1, 2, 3, 4];
const OPACITY_BY_LEVEL: Record<ContributionLevel, number> = {
  0: 0,
  1: 0.32,
  2: 0.54,
  3: 0.78,
  4: 1,
};

const SPRING_MAIN: Transition = { type: "spring", bounce: 0.2, duration: 0.6 };
const SPRING_HEADER: Transition = {
  type: "spring",
  bounce: 0.42,
  duration: 0.6,
};
const SPRING_ROWS: Transition = {
  type: "spring",
  bounce: 0.24,
  duration: 0.6,
  delay: 0.08,
};

const DAY_DATE_FMT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

function calcGap(cellSize: number): number {
  return Math.max(2, Math.round(cellSize / 4));
}

function calcWeekCount(months: number): number {
  return Math.max(1, Math.ceil(months * WEEKS_PER_MONTH));
}

function formatContributionTooltip(entry: Contribution): string {
  const unit = entry.count === 1 ? "contribution" : "contributions";
  const parsed = new Date(`${entry.date}T00:00:00`);
  const formatted = Number.isNaN(parsed.getTime())
    ? entry.date
    : DAY_DATE_FMT.format(parsed);
  return `${entry.count} ${unit} on ${formatted}`;
}

function buildPlaceholderCalendar(weekCount: number): Contribution[] {
  const totalDays = weekCount * 7;
  return Array.from({ length: totalDays }, (_, idx) => ({
    date: `placeholder-${idx}`,
    count: 0,
    level: 0 as ContributionLevel,
  }));
}

function buildMonthHeaders(weeks: Contribution[][]): (string | null)[] {
  const headers: (string | null)[] = weeks.map(() => null);
  const readMonth = (weekIdx: number) => weeks[weekIdx]?.[0]?.date.slice(5, 7);

  let runStart = 0;
  for (let i = 1; i <= weeks.length; i += 1) {
    if (i < weeks.length && readMonth(i) === readMonth(runStart)) continue;
    if (i - runStart >= MIN_MONTH_LABEL_SPAN) {
      const token = readMonth(runStart);
      if (token && /^\d{2}$/.test(token)) {
        headers[runStart] = MONTHS_SHORT[Number(token) - 1] ?? null;
      }
    }
    runStart = i;
  }

  return headers;
}

function groupByWeeks(days: Contribution[]): Contribution[][] {
  const result: Contribution[][] = [];
  for (let idx = 0; idx < days.length; idx += 7) {
    result.push(days.slice(idx, idx + 7));
  }
  return result;
}

function resolveColorScale(accent: string | string[]) {
  if (typeof accent === "string") {
    return LEVEL_STEPS.map((lvl) => ({
      backgroundColor: accent,
      opacity: OPACITY_BY_LEVEL[lvl],
    }));
  }

  const palette = accent.length > 4 ? accent : ["transparent", ...accent];
  return LEVEL_STEPS.map((lvl) => {
    const swatch = palette[lvl] ?? palette[palette.length - 1] ?? "transparent";
    return {
      backgroundColor: swatch,
      opacity: swatch === "transparent" ? 0 : 1,
    };
  });
}

type RawContributionDay = { date: string; count: number; level: number };
type RawGitHubEvent = {
  type: string;
  repo?: { name: string };
  payload?: { commits?: unknown[] };
};

async function loadContributions(username: string): Promise<Contribution[] | null> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
  );
  if (!res.ok) return null;

  const body = (await res.json()) as { contributions?: RawContributionDay[] };
  const days = body?.contributions ?? [];
  if (!days.length) return null;

  const firstSunday = days.findIndex(
    (d) => new Date(`${d.date}T00:00:00Z`).getUTCDay() === 0,
  );

  return days.slice(firstSunday < 0 ? 0 : firstSunday).map((d) => ({
    date: d.date,
    count: d.count,
    level: Math.min(4, Math.max(0, d.level)) as ContributionLevel,
  }));
}

async function loadTopRepos(username: string): Promise<RepoContribution[]> {
  const res = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=100`,
  );
  if (!res.ok) return [];

  const events = (await res.json()) as RawGitHubEvent[];
  const countsByRepo = new Map<string, number>();

  for (const ev of events) {
    if (ev.type !== "PushEvent" || !ev.repo?.name) continue;
    const commits = ev.payload?.commits?.length ?? 1;
    countsByRepo.set(ev.repo.name, (countsByRepo.get(ev.repo.name) ?? 0) + commits);
  }

  return [...countsByRepo.entries()]
    .sort(([, a], [, b]) => b - a)
    .slice(0, TOP_REPOS_LIMIT)
    .map(([fullName, count]) => {
      const [owner, repoName] = fullName.split("/");
      return {
        name: repoName || fullName,
        count,
        href: `https://github.com/${fullName}`,
        logo:
          owner && owner.toLowerCase() === username.toLowerCase() ? undefined : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`https://github.com/${owner}.png?size=64`}
              alt={`${owner} avatar`}
            />
          ),
      };
    });
}

function useGitHubData(username?: string) {
  const [payload, setPayload] = React.useState<{
    contributions: Contribution[];
    repos: RepoContribution[];
  }>();

  React.useEffect(() => {
    if (!username) return;
    let mounted = true;

    Promise.all([loadContributions(username), loadTopRepos(username)])
      .then(([contributions, repos]) => {
        if (mounted && contributions) {
          setPayload({ contributions, repos });
        }
      })
      .catch(() => {
        // Keep graceful fallback grid if network is unavailable.
      });

    return () => {
      mounted = false;
    };
  }, [username]);

  return payload;
}

function useAvailableColumns(cellSize: number, gap: number) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [columns, setColumns] = React.useState<number>();

  useIsoLayoutEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? node.clientWidth;
      const fitted = Math.max(1, Math.floor((width + gap) / (cellSize + gap)));
      setColumns(fitted);
    });

    ro.observe(node);
    return () => ro.disconnect();
  }, [cellSize, gap]);

  return [containerRef, columns] as const;
}

interface HoveredCell {
  day: Contribution;
  x: number;
  y: number;
}

function DayTooltip({
  hovered,
  reduceMotion,
}: {
  hovered: HoveredCell;
  reduceMotion: boolean | null;
}) {
  const tipRef = React.useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = tipRef.current;
    if (!el) return;
    const half = el.offsetWidth / 2;
    const minEdge = 8 + half;
    const clampedX = Math.min(
      Math.max(hovered.x, minEdge),
      window.innerWidth - minEdge,
    );
    el.style.left = `${clampedX}px`;
  }, [hovered]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={tipRef}
      className="pointer-events-none fixed z-50"
      style={{
        left: hovered.x,
        top: hovered.y,
        transform: "translate(-50%, calc(-100% - 8px))",
      }}
    >
      <motion.div
        className="whitespace-nowrap rounded-lg border border-white/15 bg-[#121318]/95 px-2.5 py-1 text-[11px] font-medium text-white shadow-xl backdrop-blur-md"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.14, ease: [0.22, 1, 0.36, 1] }
        }
      >
        {formatContributionTooltip(hovered.day)}
      </motion.div>
    </div>,
    document.body,
  );
}

function RepoAvatar({
  repo,
  layoutId,
  transition,
  className,
}: {
  repo: RepoContribution;
  layoutId: string;
  transition: Transition;
  className?: string;
}) {
  return (
    <motion.span
      layoutId={layoutId}
      transition={transition}
      className={cn(
        "grid size-7 shrink-0 place-items-center overflow-hidden rounded-full bg-white/20 text-[11px] font-semibold uppercase text-white ring-2 ring-white/20",
        "[&_img]:size-full [&_img]:object-cover [&_svg]:size-full",
        className,
      )}
    >
      {repo.logo ?? repo.name.charAt(0)}
    </motion.span>
  );
}

export type GitHubActivityProps = React.ComponentProps<"div"> & {
  /** GitHub handle whose contribution history is displayed. */
  username?: string;
  /** Optional static dataset that bypasses network requests. */
  contributions?: Contribution[];
  /** Optional static repository summary rows. */
  repos?: RepoContribution[];
  /** Override displayed year label. */
  year?: number;
  /** Card color palette. Default: "calamansi". */
  variant?: GitHubActivityVariant;
  /** Custom single color or 4-step intensity ramp. */
  accent?: string | string[];
  /** Grid square width/height in pixels. */
  cellSize?: number;
  /** Number of trailing months to render when horizontal space permits. */
  months?: number;
  /** Toggle month labels above the heatmap columns. */
  showMonths?: boolean;
  /** Heading for the collapsible repositories drawer. */
  label?: string;
  /** Uncontrolled initial open state for the repositories drawer. */
  defaultOpen?: boolean;
  /** Controlled open state for the repositories drawer. */
  open?: boolean;
  /** Drawer toggle callback. */
  onOpenChange?: (open: boolean) => void;
};

/**
 * Displays a responsive GitHub contribution heatmap card with staggered column reveal,
 * interactive day tooltips, and an expandable drawer for recently pushed repositories.
 */
export function GitHubActivity({
  className,
  username,
  contributions: contributionsProp = [],
  repos: reposProp = [],
  year,
  variant = "calamansi",
  accent,
  cellSize = DEFAULT_CELL_SIZE,
  months = DEFAULT_MONTHS,
  showMonths = false,
  label = DEFAULT_LABEL,
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  style,
  ...props
}: GitHubActivityProps) {
  const reduceMotion = useReducedMotion();
  const instanceId = React.useId();
  const [drawerOpenState, setDrawerOpenState] = React.useState(defaultOpen);
  const [hovered, setHovered] = React.useState<HoveredCell>();

  const isDrawerOpen = openProp ?? drawerOpenState;
  const handleToggleDrawer = () => {
    if (openProp === undefined) setDrawerOpenState(!isDrawerOpen);
    onOpenChange?.(!isDrawerOpen);
  };

  const rootRef = React.useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = React.useState(false);

  React.useEffect(() => {
    const el = rootRef.current;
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

  const shouldFetch = nearViewport && (!contributionsProp.length || !reposProp.length);
  const remoteData = useGitHubData(shouldFetch ? username : undefined);

  const placeholderDays = React.useMemo(
    () => (username ? buildPlaceholderCalendar(calcWeekCount(months)) : []),
    [username, months],
  );

  const contributions = contributionsProp.length
    ? contributionsProp
    : (remoteData?.contributions ?? placeholderDays);
  const repos = reposProp.length ? reposProp : (remoteData?.repos ?? []);

  const gap = calcGap(cellSize);
  const [gridRef, fittedColumns] = useAvailableColumns(cellSize, gap);

  const weeks = React.useMemo(() => groupByWeeks(contributions), [contributions]);
  const maxWeekCap = Math.min(weeks.length, calcWeekCount(months));
  const visibleWeeks = weeks.slice(
    -Math.min(maxWeekCap, fittedColumns ?? maxWeekCap),
  );
  const sweepDuration = Math.max(
    0,
    (visibleWeeks.length - 1) * 0.012 + 0.2,
  );

  const colorScale = React.useMemo(
    () => resolveColorScale(accent ?? VARIANT_THEMES[variant].accent),
    [accent, variant],
  );

  const totalCount = React.useMemo(
    () => contributions.reduce((acc, day) => acc + day.count, 0),
    [contributions],
  );

  const lastYearStr = contributions.at(-1)?.date.slice(0, 4);
  const parsedYear =
    lastYearStr && /^\d{4}$/.test(lastYearStr) ? Number(lastYearStr) : NaN;
  const resolvedYear = year ?? (Number.isFinite(parsedYear) ? parsedYear : null);
  const titleText = `${totalCount} contributions${resolvedYear ? ` in ${resolvedYear}` : ""}`;

  const targetColumns = contributions.length
    ? Math.min(Math.ceil(contributions.length / 7), calcWeekCount(months))
    : username
      ? calcWeekCount(months)
      : 12;

  const computedWidth = Math.max(
    MIN_WIDTH_PX,
    targetColumns * (cellSize + gap) - gap + CHROME_HORIZONTAL_PX,
  );

  const mainTransition = reduceMotion ? { duration: 0 } : SPRING_MAIN;
  const headerTransition = reduceMotion ? { duration: 0 } : SPRING_HEADER;
  const rowTransition = reduceMotion ? { duration: 0 } : SPRING_ROWS;
  const theme = VARIANT_THEMES[variant];

  return (
    <div
      ref={rootRef}
      data-slot="github-activity"
      data-variant={variant}
      className={cn(
        "relative max-w-full select-none p-4 sm:p-5",
        theme.ink,
        className,
      )}
      style={{ width: computedWidth, maxWidth: "100%", ...style }}
      {...props}
    >
      <Squircle className={theme.surface} />

      <div
        className={cn(
          "relative z-10 flex flex-col",
          repos.length > 0 && "pb-[76px]",
        )}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-1">
          <p className="text-base font-bold tracking-tight">{titleText}</p>
          {username && (
            <a
              href={`https://github.com/${encodeURIComponent(username)}`}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] text-white/65 transition-colors hover:text-white"
            >
              @{username}
            </a>
          )}
        </div>

        <div
          ref={gridRef}
          data-slot="github-activity-grid"
          role="img"
          aria-label={titleText}
          className="relative"
        >
          {showMonths && visibleWeeks.length > 0 && (
            <motion.div
              className="flex justify-center"
              style={{ gap, marginBottom: gap }}
              initial={reduceMotion ? false : { opacity: 0, filter: "blur(6px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
                delay: reduceMotion ? 0 : sweepDuration,
              }}
            >
              {buildMonthHeaders(visibleWeeks).map((monthLabel, idx) => (
                <div
                  key={idx}
                  className="relative h-3 shrink-0"
                  style={{ width: cellSize }}
                >
                  {monthLabel && (
                    <span className="absolute top-0 left-0 text-[10px] leading-none text-current/55">
                      {monthLabel}
                    </span>
                  )}
                </div>
              ))}
            </motion.div>
          )}

          <div
            className="flex justify-center overflow-hidden"
            style={{ gap }}
            onPointerLeave={() => setHovered(undefined)}
          >
            {visibleWeeks.map((week, weekIdx) => (
              <div key={weekIdx} className="flex flex-col" style={{ gap }}>
                {week.map((day) => (
                  <div
                    key={day.date}
                    onPointerEnter={(ev) => {
                      if (day.date.startsWith("placeholder-")) return;
                      const rect = ev.currentTarget.getBoundingClientRect();
                      setHovered({
                        day,
                        x: rect.left + rect.width / 2,
                        y: rect.top,
                      });
                    }}
                    className="shrink-0 rounded-[3px] bg-white/10 transition-transform duration-150 hover:scale-110"
                    style={{ width: cellSize, height: cellSize }}
                  >
                    <div
                      className="h-full w-full rounded-[3px]"
                      style={colorScale[day.level] ?? colorScale[0]}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>

          <AnimatePresence>
            {hovered && (
              <DayTooltip
                key="tooltip"
                hovered={hovered}
                reduceMotion={reduceMotion}
              />
            )}
          </AnimatePresence>
        </div>

        {repos.length > 0 && (
          <motion.div
            layout
            id={`${instanceId}-panel`}
            data-slot="github-activity-panel"
            data-state={isDrawerOpen ? "open" : "closed"}
            className={cn(
              "absolute inset-x-2 bottom-2 overflow-hidden rounded-[18px] bg-black/70 shadow-[0_16px_36px_-16px_rgba(0,0,0,0.75)] ring-1 ring-white/25 backdrop-blur-xl",
              isDrawerOpen && "top-2",
            )}
            transition={mainTransition}
          >
            <motion.div
              layout="position"
              transition={headerTransition}
              className="flex items-center justify-between gap-3 px-4 py-3"
            >
              <span className="truncate text-sm font-medium text-white">
                {label}
              </span>

              <div className="flex items-center gap-3">
                {!isDrawerOpen && (
                  <div className="flex items-center">
                    {repos.slice(0, TOP_REPOS_LIMIT).map((repo, idx) => (
                      <RepoAvatar
                        key={idx}
                        repo={repo}
                        layoutId={`${instanceId}-${idx}`}
                        transition={mainTransition}
                        className="-ml-2 first:ml-0"
                      />
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleToggleDrawer}
                  aria-expanded={isDrawerOpen}
                  aria-controls={`${instanceId}-panel`}
                  aria-label={
                    isDrawerOpen
                      ? "Hide top repositories"
                      : "Show top repositories"
                  }
                  className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full bg-white/15 transition-colors hover:bg-white/25"
                >
                  <motion.svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                    className="size-7 text-white/75"
                    initial={false}
                    animate={{ rotate: isDrawerOpen ? 180 : 0 }}
                    transition={mainTransition}
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="m16 10-4 4-4-4" />
                  </motion.svg>
                </button>
              </div>
            </motion.div>

            <AnimatePresence initial={false} mode="popLayout">
              {isDrawerOpen && (
                <motion.ul
                  key="repo-list"
                  layout="position"
                  initial={reduceMotion ? false : { opacity: 0, x: 16, y: 16 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  exit={
                    reduceMotion ? { opacity: 0 } : { opacity: 0, x: 16, y: 16 }
                  }
                  transition={rowTransition}
                  className="px-0.5 pb-1"
                >
                  {repos.map((repo, idx) => {
                    const rowCls =
                      "mx-2 flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-white/[0.14]";
                    const inner = (
                      <>
                        <RepoAvatar
                          repo={repo}
                          layoutId={`${instanceId}-${idx}`}
                          transition={mainTransition}
                        />
                        <span className="flex-1 truncate text-sm text-white">
                          {repo.name}
                        </span>
                        <span className="text-sm tabular-nums text-white/85">
                          {repo.count}
                        </span>
                      </>
                    );

                    return (
                      <li key={idx}>
                        {repo.href ? (
                          <a
                            href={repo.href}
                            target="_blank"
                            rel="noreferrer"
                            className={rowCls}
                          >
                            {inner}
                          </a>
                        ) : (
                          <div className={rowCls}>{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default GitHubActivity;
