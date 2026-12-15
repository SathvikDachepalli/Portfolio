import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { TbArrowLeft, TbArrowRight } from "react-icons/tb";
import { PROCESS } from "../data";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { cn } from "../util";
import { Planet, type PlanetKind, Stars, Sun, orbitPath, orbitPoint } from "./space";
import { EASE, Reveal, Section } from "./ui";

type Geometry = {
  w: number;
  h: number;
  cx: number;
  cy: number;
  /** Rotation of the whole orbital plane, in degrees. */
  tilt: number;
  orbits: { rx: number; ry: number }[];
  /** One planet per stage, in stage order: which orbit it rides and where on it. */
  planets: { orbit: number; angle: number; r: number; label: "above" | "below" }[];
  stars: number;
  sun: number;
  font: number;
};

// Wide, flat system for desktop and tablet; rounder and tighter on phones so planets stay tappable.
const WIDE: Geometry = {
  w: 800,
  h: 440,
  cx: 400,
  cy: 220,
  tilt: -9,
  orbits: [
    { rx: 150, ry: 30 },
    { rx: 250, ry: 90 },
    { rx: 355, ry: 134 },
  ],
  planets: [
    { orbit: 0, angle: 198, r: 18, label: "below" },
    { orbit: 1, angle: 68, r: 29, label: "below" },
    { orbit: 2, angle: -24, r: 22, label: "above" },
  ],
  stars: 54,
  sun: 40,
  font: 12.5,
};

const COMPACT: Geometry = {
  w: 360,
  h: 360,
  cx: 180,
  cy: 182,
  tilt: -14,
  orbits: [
    { rx: 74, ry: 22 },
    { rx: 116, ry: 74 },
    { rx: 160, ry: 112 },
  ],
  planets: [
    { orbit: 0, angle: 200, r: 12, label: "above" },
    { orbit: 1, angle: 62, r: 18, label: "below" },
    { orbit: 2, angle: -40, r: 15, label: "above" },
  ],
  stars: 26,
  sun: 26,
  font: 11,
};

const KINDS: PlanetKind[] = ["rocky", "banded", "ringed"];
/** Background-colored outline behind label glyphs, so orbit lines never cut through text. */
const HALO: React.CSSProperties = { paintOrder: "stroke", stroke: "rgb(var(--bg))", strokeWidth: 4, strokeLinejoin: "round" };
const STAGES = PROCESS.stages;
/** Degrees per second along each orbit: inner planets move faster. */
const ORBIT_SPEED = [14, 9, 6];
/** Seconds for a planet to settle most of the way to a stop or back to full speed. */
const SPEED_EASE = 0.45;
const pad = (n: number) => String(n + 1).padStart(2, "0");

function OrbitalSystem({
  geo,
  active,
  onSelect,
}: {
  geo: Geometry;
  active: number;
  onSelect: (i: number, focus?: boolean) => void;
}) {
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root);
  const [angles, setAngles] = useState(() => geo.planets.map((p) => p.angle));
  const [hovered, setHovered] = useState<number | null>(null);
  const speed = useRef<number[]>(geo.planets.map((_, i) => (i === active ? 0 : 1)));
  const still = useRef({ active, hovered });
  still.current = { active, hovered };

  // Planets drift along their orbits. The selected planet is parked, and a hovered one pauses.
  useEffect(() => {
    if (reduced || !inView) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      // Each planet has a speed factor that eases toward 1 (moving) or 0 (parked or hovered),
      // so it glides to a stop and glides back up instead of snapping.
      const ease = 1 - Math.exp(-dt / SPEED_EASE);
      const step = speed.current.map((v, i) => {
        const target = i === still.current.active || i === still.current.hovered ? 0 : 1;
        speed.current[i] = v + (target - v) * ease;
        return ORBIT_SPEED[geo.planets[i].orbit] * speed.current[i] * dt;
      });
      setAngles((prev) => prev.map((a, i) => a + step[i]));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, inView, geo]);

  const points = geo.planets.map((p, i) => {
    const o = geo.orbits[p.orbit];
    return orbitPoint(geo.cx, geo.cy, o.rx, o.ry, angles[i], geo.tilt);
  });
  const activePlanet = geo.planets[active];
  const activeOrbit = geo.orbits[activePlanet.orbit];
  const activePath = orbitPath(geo.cx, geo.cy, activeOrbit.rx, activeOrbit.ry, angles[active]);

  /** Parametric sine of the angle: negative on the far side of the sun. */
  const depth = (i: number) => Math.sin((angles[i] * Math.PI) / 180);
  const sunNode = (
    <>
        <circle cx={geo.cx} cy={geo.cy} r={geo.sun * 4.2} fill={`url(#${uid}-corona)`} className="dark-only corona" />
        <Sun id={`${uid}-sun`} cx={geo.cx} cy={geo.cy} r={geo.sun} />
        <g className="dark-only shooter" style={{ transformBox: "view-box" }}>
          <line x1={geo.w * 0.78} y1={geo.h * 0.1} x2={geo.w * 0.78 + 36} y2={geo.h * 0.1 - 16} strokeLinecap="round" strokeWidth={1.4} style={{ stroke: "rgb(var(--star))" }} />
        </g>
    </>
  );
  const drawPlanet = (p: Geometry["planets"][number], i: number) => {
          const pt = points[i];
          const selected = i === active;
          const withNote = geo === WIDE;
          // Planets travel, so the label sits on whichever side of the sun the planet is on.
          const above = pt.y < geo.cy;
          // Stack, outward from the planet: tick, title, note (note sits closest to the tick when above).
          const titleY = above ? pt.y - p.r - 24 - (withNote ? 15 : 0) : pt.y + p.r + 32;
          const noteY = above ? pt.y - p.r - 24 : titleY + 15;
          const tickFrom = above ? pt.y - p.r - 11 : pt.y + p.r + 11;
          const tickTo = above ? pt.y - p.r - 17 : pt.y + p.r + 17;
          return (
            <g key={i} transform={`translate(${pt.x} ${pt.y}) scale(${1 + depth(i) * 0.1}) translate(${-pt.x} ${-pt.y})`}>
              {selected && (
                <>
                  <circle cx={pt.x} cy={pt.y} r={p.r * 2.6} fill={`url(#${uid}-aura)`} />
                  {!reduced && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={p.r + 8}
                      fill="none"
                      style={{ stroke: "rgb(var(--accent))", transformBox: "fill-box", transformOrigin: "center" }}
                      strokeWidth={1}
                      className="animate-halo"
                    />
                  )}
                  <circle cx={pt.x} cy={pt.y} r={p.r + 8} fill="none" style={{ stroke: "rgb(var(--accent))" }} strokeWidth={1.2} />
                </>
              )}
              <g
                className="transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)]"
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "center",
                  transform: selected ? "scale(1.1)" : "scale(1)",
                  opacity: selected ? 1 : 0.82,
                }}
              >
                <Planet id={`${uid}-p${i}`} kind={KINDS[i]} cx={pt.x} cy={pt.y} r={p.r} />
              </g>
              <line
                x1={pt.x}
                x2={pt.x}
                y1={tickFrom}
                y2={tickTo}
                style={{ stroke: selected ? "rgb(var(--accent))" : "rgb(var(--line))" }}
                strokeOpacity={selected ? 0.9 : 0.25}
              />
              <text
                x={pt.x}
                y={titleY}
                textAnchor="middle"
                className="font-mono uppercase"
                style={{
                  ...HALO,
                  fontSize: geo.font,
                  letterSpacing: "0.14em",
                  fill: selected ? "rgb(var(--ink))" : "rgb(var(--soft))",
                  transition: "fill 300ms",
                }}
              >
                <tspan style={{ fill: selected ? "rgb(var(--accent))" : "rgb(var(--soft))" }}>{pad(i)}</tspan>
                {"  "}
                {STAGES[i].title}
              </text>
              {withNote && (
                <text
                  x={pt.x}
                  y={noteY}
                  textAnchor="middle"
                  className="font-mono"
                  style={{ ...HALO, fontSize: geo.font - 1.5, fill: "rgb(var(--soft))", opacity: selected ? 1 : 0.8 }}
                >
                  {STAGES[i].note}
                </text>
              )}
            </g>
          );
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const map: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: STAGES.length - 1,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = (map[e.key] + STAGES.length) % STAGES.length;
    onSelect(next);
    tabs.current[next]?.focus();
  };

  return (
    <div ref={root} className="relative w-full" style={{ aspectRatio: `${geo.w} / ${geo.h}` }}>
      <div aria-hidden className="orbit-nebula pointer-events-none absolute -inset-x-[8%] -inset-y-[14%]" />
      <svg viewBox={`0 0 ${geo.w} ${geo.h}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <Stars
          className="starfield"
          width={geo.w}
          height={geo.h}
          count={Math.round(geo.stars * 1.7)}
          seed={geo.w}
          avoid={{ x: geo.cx, y: geo.cy, rx: geo.orbits[0].rx * 0.8, ry: geo.orbits[0].ry * 1.1 }}
        />

        {/* Orbital plane. Paths are drawn unrotated and the group carries the tilt. */}
        <g transform={`rotate(${geo.tilt} ${geo.cx} ${geo.cy})`}>
          {geo.orbits.map((o, i) => (
            <ellipse
              key={i}
              cx={geo.cx}
              cy={geo.cy}
              rx={o.rx}
              ry={o.ry}
              fill="none"
              style={{ stroke: "rgb(var(--line))" }}
              strokeOpacity={i === activePlanet.orbit ? 0.08 : 0.14}
              strokeWidth={1}
              strokeDasharray={i === 2 ? "2 5" : undefined}
            />
          ))}
          {/* The selected orbit glows softly under its accent trace (dark only). */}
          <path
            d={activePath}
            fill="none"
            className="dark-only"
            style={{ stroke: "rgb(var(--accent-fill))", filter: "blur(4px)" }}
            strokeOpacity={0.35}
            strokeWidth={6}
          />
          {/* The selected orbit draws itself in from the planet. */}
          <path
            key={`trace-${active}`}
            d={activePath}
            fill="none"
            pathLength={1}
            strokeDasharray="1"
            style={{ stroke: "rgb(var(--accent))" }}
            strokeOpacity={0.75}
            strokeWidth={1.2}
            className="orbit-trace"
          />
        </g>


        {geo.planets.map((p, i) => (depth(i) < 0 ? drawPlanet(p, i) : null))}
        {sunNode}
        {geo.planets.map((p, i) => (depth(i) >= 0 ? drawPlanet(p, i) : null))}

        <defs>
          <radialGradient id={`${uid}-corona`}>
            <stop offset="0%" style={{ stopColor: "rgb(var(--accent-fill))" }} stopOpacity={0.3} />
            <stop offset="45%" style={{ stopColor: "rgb(var(--accent-fill))" }} stopOpacity={0.08} />
            <stop offset="100%" style={{ stopColor: "rgb(var(--accent-fill))" }} stopOpacity={0} />
          </radialGradient>
          <radialGradient id={`${uid}-aura`}>
            <stop offset="0%" style={{ stopColor: "rgb(var(--accent-fill))" }} stopOpacity={0.28} />
            <stop offset="100%" style={{ stopColor: "rgb(var(--accent-fill))" }} stopOpacity={0} />
          </radialGradient>
        </defs>
      </svg>

      {/* Real buttons over each planet: native focus, keyboard and touch handling. */}
      <div role="tablist" aria-label="Process stages" aria-orientation="horizontal">
        {geo.planets.map((p, i) => {
          const pt = points[i];
          const selected = i === active;
          return (
            <button
              key={i}
              ref={(el) => (tabs.current[i] = el)}
              type="button"
              role="tab"
              id={`process-tab-${i}`}
              aria-selected={selected}
              aria-controls="process-panel"
              aria-label={`${pad(i)} ${STAGES[i].title}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onSelect(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              onPointerEnter={() => setHovered(i)}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              style={{ left: `${(pt.x / geo.w) * 100}%`, top: `${(pt.y / geo.h) * 100}%` }}
              className="absolute h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-offset-4"
            />
          );
        })}
      </div>
    </div>
  );
}

/**
 * "From idea to something real": three stages as planets on widening orbits. Selecting a planet
 * selects its stage; arrow keys move between them, and the previous/next controls cover touch.
 */
export function ProcessOrbit() {
  const [active, setActive] = useState(0);
  const wide = useMediaQuery("(min-width: 768px)");
  const stage = STAGES[active];
  const step = (d: number) => setActive((a) => (a + d + STAGES.length) % STAGES.length);

  return (
    <Section id="process">
      <Reveal>
        <h2 className="mt-2 max-w-[18ch] text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
          {PROCESS.heading}
        </h2>
        <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-ink/75 md:text-lg">{PROCESS.intro}</p>
      </Reveal>

      <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:items-center lg:gap-8">
        <Reveal className="lg:col-span-8">
          <OrbitalSystem key={wide ? "wide" : "compact"} geo={wide ? WIDE : COMPACT} active={active} onSelect={setActive} />
        </Reveal>

        <div className="lg:col-span-4">
          <div
            role="tabpanel"
            id="process-panel"
            aria-labelledby={`process-tab-${active}`}
            className="relative min-h-[11rem] border-t border-line/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <p className="font-mono text-sm tabular-nums text-accent">{pad(active)}</p>
                <h3 className="mt-2 text-4xl font-semibold tracking-tight text-ink md:text-5xl">{stage.title}</h3>
                <p className="mt-4 max-w-[34ch] text-lg leading-relaxed text-ink/80">{stage.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center gap-3 lg:pl-8">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous stage"
              className="grid h-11 w-11 place-items-center rounded-full border border-line/15 text-ink transition-[background-color,transform] duration-200 hover:bg-elev-2 active:scale-95"
            >
              <TbArrowLeft aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next stage"
              className="grid h-11 w-11 place-items-center rounded-full border border-line/15 text-ink transition-[background-color,transform] duration-200 hover:bg-elev-2 active:scale-95"
            >
              <TbArrowRight aria-hidden />
            </button>
            <div aria-hidden className="ml-2 flex items-center gap-1.5">
              {STAGES.map((s, i) => (
                <span
                  key={s.title}
                  className={cn(
                    "h-px transition-all duration-500",
                    i === active ? "w-8 bg-accent" : "w-4 bg-line/25"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .orbit-trace { stroke-dashoffset: 1; animation: orbit-draw 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes orbit-draw { to { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .orbit-trace { animation: none; stroke-dashoffset: 0; } }
      `}</style>
    </Section>
  );
}
