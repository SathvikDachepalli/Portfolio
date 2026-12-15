import React from "react";
import { cn } from "../util";

/*
 * The astronomical vocabulary, drawn in native SVG. Colors come from CSS variables
 * (`--p1-*`, `--p2-*`, `--p3-*`, `--star`, `--accent-fill`) so every body re-themes with the page.
 */

/** Deterministic pseudo-random sequence, so star fields render identically on every load. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** A field of small stars. A few twinkle (CSS only, disabled for reduced motion). */
export function Stars({
  width,
  height,
  count,
  seed = 7,
  avoid,
  className,
}: {
  width: number;
  height: number;
  count: number;
  seed?: number;
  /** Keep a clear ellipse around this point (e.g. the central star). */
  avoid?: { x: number; y: number; rx: number; ry: number };
  className?: string;
}) {
  const rand = seeded(seed);
  const stars: { x: number; y: number; r: number; o: number; twinkle: boolean; delay: number }[] = [];
  let guard = 0;
  while (stars.length < count && guard++ < count * 10) {
    const x = rand() * width;
    const y = rand() * height;
    const r = 0.5 + rand() * 1.1;
    const o = 0.25 + rand() * 0.55;
    const twinkle = rand() > 0.82;
    const delay = rand() * 4;
    if (avoid && ((x - avoid.x) / avoid.rx) ** 2 + ((y - avoid.y) / avoid.ry) ** 2 < 1) continue;
    stars.push({ x, y, r, o, twinkle, delay });
  }
  return (
    <g aria-hidden className={className}>
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          style={{ fill: "rgb(var(--ink))", opacity: s.o, animationDelay: `${s.delay}s` }}
          className={s.twinkle ? "motion-safe:animate-twinkle" : undefined}
        />
      ))}
    </g>
  );
}

export type PlanetKind = "rocky" | "banded" | "ringed";

const TONE: Record<PlanetKind, string> = { rocky: "p1", banded: "p2", ringed: "p3" };

/**
 * One planet: a shaded sphere plus a surface treatment that carries meaning in the process
 * diagram (craters for exploring, layered bands for building, rings for iterating in loops).
 * `id` must be unique in the document; it namespaces the gradients and clip paths.
 */
export function Planet({ id, kind, cx, cy, r }: { id: string; kind: PlanetKind; cx: number; cy: number; r: number }) {
  const tone = TONE[kind];
  const hi = `rgb(var(--${tone}-hi))`;
  const lo = `rgb(var(--${tone}-lo))`;
  const ringTilt = -16;

  const ring = (part: "back" | "front") => (
    <g transform={`rotate(${ringTilt} ${cx} ${cy})`} clipPath={`url(#${id}-ring-${part})`}>
      <ellipse cx={cx} cy={cy} rx={r * 2} ry={r * 0.5} fill="none" style={{ stroke: hi }} strokeOpacity={0.7} strokeWidth={r * 0.14} />
      <ellipse cx={cx} cy={cy} rx={r * 1.62} ry={r * 0.39} fill="none" style={{ stroke: hi }} strokeOpacity={0.35} strokeWidth={r * 0.06} />
    </g>
  );

  return (
    <g>
      <defs>
        <radialGradient id={`${id}-body`} cx="38%" cy="32%" r="78%">
          <stop offset="0%" style={{ stopColor: hi }} />
          <stop offset="100%" style={{ stopColor: lo }} />
        </radialGradient>
        <radialGradient id={`${id}-vol`} cx="36%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#fff" stopOpacity={0.28} />
          <stop offset="42%" stopColor="#fff" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.42} />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
        {kind === "ringed" && (
          <>
            {/* Ring halves in the ring's own (tilted) frame: back above the equator, front below. */}
            <clipPath id={`${id}-ring-back`} clipPathUnits="userSpaceOnUse">
              <rect x={cx - r * 2.2} y={cy - r} width={r * 4.4} height={r} />
            </clipPath>
            <clipPath id={`${id}-ring-front`} clipPathUnits="userSpaceOnUse">
              <rect x={cx - r * 2.2} y={cy} width={r * 4.4} height={r} />
            </clipPath>
          </>
        )}
      </defs>

      {kind === "ringed" && ring("back")}

      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-body)`} />
      <g clipPath={`url(#${id}-clip)`}>
        {kind === "rocky" && (
          <>
            <circle cx={cx + r * 0.32} cy={cy + r * 0.12} r={r * 0.22} style={{ fill: lo }} fillOpacity={0.35} />
            <circle cx={cx - r * 0.28} cy={cy + r * 0.42} r={r * 0.13} style={{ fill: lo }} fillOpacity={0.3} />
            <circle cx={cx - r * 0.1} cy={cy - r * 0.45} r={r * 0.09} style={{ fill: lo }} fillOpacity={0.3} />
          </>
        )}
        {kind === "banded" && (
          <g transform={`rotate(-12 ${cx} ${cy})`}>
            {[
              [-0.62, 0.16, 0.22],
              [-0.28, 0.1, 0.3],
              [0.08, 0.2, 0.2],
              [0.46, 0.12, 0.28],
            ].map(([dy, h, o], i) => (
              <rect key={i} x={cx - r * 1.2} y={cy + r * dy} width={r * 2.4} height={r * h} style={{ fill: lo }} fillOpacity={o} />
            ))}
          </g>
        )}
      </g>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-vol)`} />
      <circle cx={cx} cy={cy} r={r - 0.4} fill="none" style={{ stroke: hi }} strokeOpacity={0.25} strokeWidth={0.8} />

      {kind === "ringed" && ring("front")}
      {kind === "rocky" && (
        <circle cx={cx + r * 1.65} cy={cy - r * 0.95} r={Math.max(1.6, r * 0.16)} style={{ fill: hi }} fillOpacity={0.85} />
      )}
    </g>
  );
}

/** A luminous point: soft glow plus a bright core. */
export function Sun({ id, cx, cy, r, className }: { id: string; cx: number; cy: number; r: number; className?: string }) {
  return (
    <g aria-hidden className={cn(className)}>
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0%" style={{ stopColor: "rgb(var(--accent-fill))" }} stopOpacity={0.32} />
          <stop offset="40%" style={{ stopColor: "rgb(var(--accent-fill))" }} stopOpacity={0.1} />
          <stop offset="100%" style={{ stopColor: "rgb(var(--accent-fill))" }} stopOpacity={0} />
        </radialGradient>
        {/* A lit sphere: bright upper-left, limb darkening toward the rim. */}
        <radialGradient id={`${id}-body`} cx="0.36" cy="0.32" r="0.85">
          <stop offset="0%" stopColor="#fff" stopOpacity={0.95} />
          <stop offset="22%" style={{ stopColor: "rgb(var(--star))" }} />
          <stop offset="70%" style={{ stopColor: "rgb(var(--accent-fill))" }} />
          <stop offset="100%" style={{ stopColor: "rgb(var(--accent-fill))" }} />
        </radialGradient>
        <radialGradient id={`${id}-limb`} cx="0.4" cy="0.36" r="0.75">
          <stop offset="55%" style={{ stopColor: "rgb(var(--bg))" }} stopOpacity={0} />
          <stop offset="100%" style={{ stopColor: "rgb(var(--bg))" }} stopOpacity={0.55} />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r * 3.4} fill={`url(#${id}-glow)`} />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-body)`} />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-limb)`} />
      <circle cx={cx} cy={cy} r={r} fill="none" strokeWidth={1.2} style={{ stroke: "rgb(var(--star))" }} strokeOpacity={0.35} />
    </g>
  );
}

/** Point on an ellipse centered at (cx, cy) at parametric angle `deg`, then rotated by `tilt` degrees. */
export function orbitPoint(cx: number, cy: number, rx: number, ry: number, deg: number, tilt = 0) {
  const t = (deg * Math.PI) / 180;
  const a = (tilt * Math.PI) / 180;
  const x = rx * Math.cos(t);
  const y = ry * Math.sin(t);
  return { x: cx + x * Math.cos(a) - y * Math.sin(a), y: cy + x * Math.sin(a) + y * Math.cos(a) };
}

/** Closed elliptical path (unrotated) that starts at parametric angle `deg`. */
export function orbitPath(cx: number, cy: number, rx: number, ry: number, deg = 0) {
  const t = (deg * Math.PI) / 180;
  const x0 = cx + rx * Math.cos(t);
  const y0 = cy + ry * Math.sin(t);
  const x1 = cx - rx * Math.cos(t);
  const y1 = cy - ry * Math.sin(t);
  return `M ${x0} ${y0} A ${rx} ${ry} 0 1 1 ${x1} ${y1} A ${rx} ${ry} 0 1 1 ${x0} ${y0}`;
}
