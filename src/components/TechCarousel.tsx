"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Bot, Cloud, Network, Sparkles } from "lucide-react";
import {
  SiDotnet,
  SiFigma,
  SiGit,
  SiGithubactions,
  SiGoogleanalytics,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSanity,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import type { TechGroup } from "@/data/tech";

const ICONS: Record<string, ComponentType<{ className?: string; style?: CSSProperties }>> = {
  react: SiReact,
  next: SiNextdotjs,
  ts: SiTypescript,
  js: SiJavascript,
  tailwind: SiTailwindcss,
  node: SiNodedotjs,
  php: SiPhp,
  laravel: SiLaravel,
  dotnet: SiDotnet,
  python: SiPython,
  sparkles: Sparkles,
  bot: Bot,
  network: Network,
  cloud: Cloud,
  vercel: SiVercel,
  actions: SiGithubactions,
  mysql: SiMysql,
  postgres: SiPostgresql,
  sanity: SiSanity,
  ga: SiGoogleanalytics,
  git: SiGit,
  figma: SiFigma,
};

export interface CarouselTech {
  id: string;
  name: string;
  group: TechGroup;
  color: string;
  icon: string;
  desc: string;
  count: number;
  examples: string[];
}

interface Labels {
  all: string;
  prev: string;
  next: string;
  usedIn: string; // "Used in {n} projects"
  carousel: string;
  groups: Record<TechGroup, string>;
}

/** Auto-glide speed in pixels per millisecond (~38px per second). */
const SPEED = 0.038;
const GAP = 16; // matches mr-4 on each card

function Card({ t, labels, rtl }: { t: CarouselTech; labels: Labels; rtl: boolean }) {
  const Icon = ICONS[t.icon] ?? Sparkles;
  return (
    <div
      dir={rtl ? "rtl" : "ltr"}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-6 [box-shadow:inset_0_1px_0_rgba(255,255,255,0.08)] transition duration-300 hover:-translate-y-1 hover:border-accent/35 hover:[box-shadow:inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(0,0,0,0.35)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -end-12 -top-12 h-36 w-36 rounded-full opacity-[0.16] blur-2xl transition-opacity duration-300 group-hover:opacity-35"
        style={{ backgroundColor: t.color }}
      />
      <div className="relative flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10" style={{ backgroundColor: `${t.color}14` }}>
          <Icon className="h-6 w-6" style={{ color: t.color }} aria-hidden="true" />
        </span>
        <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-gray-400">{labels.groups[t.group]}</span>
      </div>
      <h3 dir="ltr" className={`dm-sans relative mt-5 text-lg font-bold text-white ${rtl ? "text-right" : ""}`}>
        {t.name}
      </h3>
      <p className="relative mt-1.5 text-sm leading-relaxed text-gray-400">{t.desc}</p>
      <div className="relative mt-auto pt-5">
        {t.count > 0 ? (
          <div className="border-t border-white/10 pt-4">
            <p className="text-xs font-medium text-gray-400">{labels.usedIn.replace("{n}", String(t.count))}</p>
            <p dir="ltr" className={`mt-1 truncate text-xs text-gray-500 ${rtl ? "text-right" : ""}`}>
              {t.examples.join(" · ")}
            </p>
          </div>
        ) : (
          <div className="border-t border-white/10 pt-4">
            <p className="text-xs text-gray-500">{labels.groups[t.group]}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Endless technology carousel.
 * The list is rendered three times and the visible window is kept inside the
 * middle copy, so the motion never jumps. Hover pauses; drag / swipe, arrow
 * buttons and ←/→ keys move it; category tabs filter it.
 */
export function TechCarousel({ items, labels, rtl }: { items: CarouselTech[]; labels: Labels; rtl: boolean }) {
  const [group, setGroup] = useState<TechGroup | "all">("all");
  const [loop, setLoop] = useState(true);

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pos = useRef(0);
  const copyWidth = useRef(0);
  const target = useRef<number | null>(null);
  const hovered = useRef(false);
  const pausedUntil = useRef(0);
  const drag = useRef<{ x: number; start: number } | null>(null);

  const visible = group === "all" ? items : items.filter((i) => i.group === group);
  const groupsPresent = Array.from(new Set(items.map((i) => i.group)));
  const copies = loop ? 3 : 1;

  const apply = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const c = copyWidth.current;
    if (loop && c > 0) {
      // keep the position inside the middle copy
      while (pos.current >= 2 * c) {
        pos.current -= c;
        if (target.current !== null) target.current -= c;
      }
      while (pos.current < c) {
        pos.current += c;
        if (target.current !== null) target.current += c;
      }
    }
    track.style.transform = `translate3d(${-pos.current}px,0,0)`;
    if (barRef.current) {
      const pct = loop && c > 0 ? ((pos.current - c) / c) * 100 : 100;
      barRef.current.style.width = `${Math.max(6, Math.min(100, pct))}%`;
    }
  }, [loop]);

  // Measure: does one copy overflow the viewport? If not, show the cards static and centred.
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      const single = track.scrollWidth / copies;
      const needsLoop = single > viewport.clientWidth + 1;
      if (needsLoop !== loop) {
        setLoop(needsLoop);
        return;
      }
      copyWidth.current = single;
      pos.current = loop ? single : 0;
      target.current = null;
      apply();
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [group, loop, copies, apply]);

  // Animation loop
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (loop && !drag.current) {
        if (target.current !== null) {
          const diff = target.current - pos.current;
          pos.current += diff * Math.min(1, dt * 0.012);
          if (Math.abs(diff) < 0.5) {
            pos.current = target.current;
            target.current = null;
          }
          apply();
        } else if (!reduce && !hovered.current && now > pausedUntil.current && document.visibilityState === "visible") {
          pos.current += SPEED * dt;
          apply();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [loop, apply]);

  const pauseFor = (ms: number) => {
    pausedUntil.current = performance.now() + ms;
  };

  const step = (dir: 1 | -1) => {
    if (!loop) return;
    const first = trackRef.current?.querySelector("li");
    const w = first ? first.getBoundingClientRect().width + GAP : 300;
    target.current = (target.current ?? pos.current) + dir * w;
    pauseFor(3500);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!loop) return;
    drag.current = { x: e.clientX, start: pos.current };
    target.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    pos.current = drag.current.start - (e.clientX - drag.current.x);
    apply();
  };
  const endDrag = () => {
    if (!drag.current) return;
    drag.current = null;
    pauseFor(2500);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  return (
    <div className="mt-10">
      {/* Category tabs + arrows */}
      <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
        <div role="tablist" aria-label={labels.carousel} className="flex flex-wrap justify-center gap-2">
          {(["all", ...groupsPresent] as const).map((g) => {
            const selected = group === g;
            return (
              <button
                key={g}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setGroup(g)}
                className={`min-h-[38px] rounded-full px-4 text-sm font-medium transition ${
                  selected ? "glass-pill-btn text-white" : "border border-white/12 text-gray-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {g === "all" ? labels.all : labels.groups[g]}
              </button>
            );
          })}
        </div>
        {loop && (
          <div className="flex gap-2" dir="ltr">
            <button
              type="button"
              aria-label={labels.prev}
              onClick={() => step(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-accent/50 hover:bg-white/10"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={labels.next}
              onClick={() => step(1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-accent/50 hover:bg-white/10"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Viewport */}
      <div
        ref={viewportRef}
        dir="ltr"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={labels.carousel}
        onMouseEnter={() => (hovered.current = true)}
        onMouseLeave={() => {
          hovered.current = false;
          endDrag();
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
        className={`relative mt-6 overflow-hidden rounded-2xl py-3 outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
          loop ? "cursor-grab touch-pan-y select-none active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]" : ""
        }`}
      >
        <ul ref={trackRef} className={`flex w-max will-change-transform ${loop ? "" : "mx-auto"}`}>
          {Array.from({ length: copies }).flatMap((_, c) =>
            visible.map((t) => (
              <li
                key={`${c}-${t.id}`}
                aria-hidden={loop && c !== 1 ? true : undefined}
                className="mr-4 w-[270px] shrink-0 sm:w-[290px] lg:w-[300px]"
              >
                <Card t={t} labels={labels} rtl={rtl} />
              </li>
            ))
          )}
        </ul>
      </div>

      {/* Progress through one full loop */}
      {loop && (
        <div className="mx-auto mt-6 h-1 w-56 overflow-hidden rounded-full bg-white/10" aria-hidden="true" dir="ltr">
          <div ref={barRef} className="h-full rounded-full bg-gradient-to-r from-accent/60 to-accent" style={{ width: "6%" }} />
        </div>
      )}
    </div>
  );
}
