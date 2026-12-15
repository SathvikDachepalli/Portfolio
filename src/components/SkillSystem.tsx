import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SKILLS } from "../data";
import { cn } from "../util";
import { EASE } from "./ui";

/*
 * Layout in a 100 x 80 unit box (percent of width on both axes, so circles stay round).
 * Technologies ride the two flanks of an outer orbit, evenly spaced top to bottom so labels
 * never collide; categories sit on an inner ring, pulled toward their own technologies.
 * Groups alternate between the right and left flank, with one empty slot between groups.
 */
const W = 100;
const H = 80;
const C = { x: 50, y: 40 };
const OUTER = { rx: 28, ry: 40 };
const SPACING = 6.8;
const INNER_PULL = 0.42;

type Side = "left" | "right";

const LAYOUT = (() => {
  const groups = SKILLS.groups;
  // Alternate flanks in data order so both columns carry a similar number of items.
  const flanks: Record<Side, typeof groups> = {
    right: groups.filter((_, i) => i % 2 === 0),
    left: groups.filter((_, i) => i % 2 === 1),
  };
  const out: {
    group: (typeof groups)[number];
    side: Side;
    node: { x: number; y: number };
    items: { label: string; x: number; y: number }[];
  }[] = [];

  (Object.keys(flanks) as Side[]).forEach((side) => {
    const list = flanks[side];
    const slots = list.reduce((n, g) => n + g.items.length, 0) + list.length - 1;
    let y = C.y - ((slots - 1) * SPACING) / 2;
    list.forEach((g) => {
      const items = g.items.map((label) => {
        const dy = (y - C.y) / OUTER.ry;
        const x = C.x + (side === "right" ? 1 : -1) * OUTER.rx * Math.sqrt(Math.max(0, 1 - dy * dy));
        const item = { label, x, y };
        y += SPACING;
        return item;
      });
      y += SPACING; // gap between groups on the same flank
      const mx = items.reduce((s, it) => s + it.x, 0) / items.length;
      const my = items.reduce((s, it) => s + it.y, 0) / items.length;
      out.push({ group: g, side, node: { x: C.x + (mx - C.x) * INNER_PULL, y: C.y + (my - C.y) * INNER_PULL }, items });
    });
  });

  // Keep data order so tab order and the detail panel match the source.
  return groups.map((g) => out.find((o) => o.group.id === g.id)!);
})();

const pct = (x: number, y: number) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

function SkillMap({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const n = LAYOUT.length;
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = (map[e.key] + n) % n;
    onSelect(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
      <div aria-hidden className="orbit-nebula pointer-events-none absolute -inset-[6%]" />
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
        <ellipse
          cx={C.x}
          cy={C.y}
          rx={OUTER.rx * INNER_PULL}
          ry={OUTER.ry * INNER_PULL * 0.9}
          fill="none"
          style={{ stroke: "rgb(var(--line))" }}
          strokeOpacity={0.1}
          vectorEffect="non-scaling-stroke"
        />
        <ellipse
          cx={C.x}
          cy={C.y}
          rx={OUTER.rx}
          ry={OUTER.ry}
          fill="none"
          style={{ stroke: "rgb(var(--line))" }}
          strokeOpacity={0.1}
          strokeDasharray="2 4"
          className="skill-ring"
          vectorEffect="non-scaling-stroke"
        />
        {LAYOUT.map(({ group, node, items }, gi) => {
          const on = gi === active;
          const stroke = on ? "rgb(var(--accent))" : "rgb(var(--line))";
          return (
            <g key={group.id} style={{ transition: "opacity 400ms" }}>
              {on && (
                <line
                  x1={C.x}
                  y1={C.y}
                  x2={node.x}
                  y2={node.y}
                  className="dark-only"
                  style={{ stroke: "rgb(var(--accent-fill))", filter: "blur(3px)" }}
                  strokeOpacity={0.5}
                  strokeWidth={4}
                  vectorEffect="non-scaling-stroke"
                />
              )}
              <line
                x1={C.x}
                y1={C.y}
                x2={node.x}
                y2={node.y}
                className={on ? "skill-flow" : undefined}
                style={{ stroke, transition: "stroke 400ms, stroke-opacity 400ms" }}
                strokeOpacity={on ? 0.85 : 0.14}
                strokeWidth={on ? 1.5 : 1}
                strokeDasharray={on ? "3 4" : undefined}
                vectorEffect="non-scaling-stroke"
              />
              {items.map((it, ii) => (
                <line
                  key={it.label}
                  x1={node.x}
                  y1={node.y}
                  x2={it.x}
                  y2={it.y}
                  className={on ? "skill-flow" : undefined}
                  style={{ stroke, transition: `stroke 400ms ${ii * 40}ms, stroke-opacity 400ms ${ii * 40}ms` }}
                  strokeOpacity={on ? 0.6 : 0.1}
                  strokeDasharray={on ? "2 4" : undefined}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          );
        })}
      </svg>

      {/* Core: a pulsing seed that the active area radiates from */}
      <span aria-hidden className="absolute" style={pct(C.x, C.y)}>
        <span className="skill-ripple absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/60" />
        <span className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-fill shadow-[0_0_24px_6px_rgb(var(--accent-fill)/0.45)]" />
      </span>

      {/* Technologies */}
      {LAYOUT.map(({ group, items, side }, gi) =>
        items.map((it) => {
          const on = gi === active;
          return (
            <span key={`${group.id}-${it.label}`} aria-hidden className="absolute" style={pct(it.x, it.y)}>
              <span
                className={cn(
                  "absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[background-color,transform,box-shadow] duration-500",
                  on ? "scale-150 bg-accent-fill shadow-[0_0_10px_2px_rgb(var(--accent-fill)/0.5)]" : "bg-soft/40"
                )}
              />
              <span
                className={cn(
                  "absolute whitespace-nowrap text-[13px] leading-none transition-colors duration-500",
                  on ? "font-medium text-ink" : "text-soft",
                  "top-0 -translate-y-1/2",
                  side === "right" ? "left-3" : "right-3"
                )}
              >
                {it.label}
              </span>
            </span>
          );
        })
      )}

      {/* Categories: the interactive nodes */}
      <div role="tablist" aria-label="Skill categories">
        {LAYOUT.map(({ group, node }, gi) => {
          const on = gi === active;
          return (
            <button
              key={group.id}
              ref={(el) => (tabs.current[gi] = el)}
              type="button"
              role="tab"
              id={`skill-tab-${group.id}`}
              aria-selected={on}
              aria-controls="skill-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => onSelect(gi)}
              onKeyDown={(e) => onKeyDown(e, gi)}
              style={pct(node.x, node.y)}
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em]",
                "transition-[background-color,border-color,color,transform,box-shadow] duration-300 active:scale-95",
                on
                  ? "border-accent bg-accent text-on-accent shadow-[0_0_28px_2px_rgb(var(--accent-fill)/0.4)]"
                  : "border-line/15 bg-bg text-soft hover:-translate-y-[55%] hover:border-accent/50 hover:text-ink"
              )}
            >
              <span className={cn("mr-2 tabular-nums", on ? "opacity-70" : "text-accent")}>{String(gi + 1).padStart(2, "0")}</span>
              {group.short}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Technical skills as connected systems. Desktop and tablet: an interactive map with a detail
 * panel. Phones: the same groups as a readable stacked list, nothing hidden behind interaction.
 */
export function SkillSystem() {
  const [active, setActive] = useState(0);
  const group = SKILLS.groups[active];

  return (
    <div>
      <div className="hidden gap-10 md:grid lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-8 lg:pr-6">
          <SkillMap active={active} onSelect={setActive} />
        </div>
        <div
          role="tabpanel"
          id="skill-panel"
          aria-labelledby={`skill-tab-${group.id}`}
          className="relative min-h-[22rem] overflow-hidden rounded-2xl border border-line/10 bg-elev p-7 lg:col-span-4"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-fill/10 blur-2xl"
          />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="relative"
            >
              <p className="font-mono text-sm tabular-nums text-accent">
                {String(active + 1).padStart(2, "0")}
                <span className="text-soft"> / {String(SKILLS.groups.length).padStart(2, "0")}</span>
              </p>
              <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-ink">{group.title}</h3>
              <p className="mt-3 max-w-[38ch] text-base leading-relaxed text-ink/75">{group.summary}</p>
              <ul className="mt-6 space-y-3.5">
                {group.work.map((line, i) => (
                  <motion.li
                    key={line}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.07, ease: EASE }}
                    className="max-w-[40ch] border-l border-accent/40 pl-3.5 text-sm leading-relaxed text-ink/85"
                  >
                    {line}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <ol className="relative space-y-9 border-l border-line/15 pl-6 md:hidden">
        {SKILLS.groups.map((g) => (
          <li key={g.id} className="relative">
            <span aria-hidden className="absolute -left-[1.84rem] top-1.5 h-2.5 w-2.5 rounded-full border border-accent bg-bg" />
            <h3 className="text-lg font-semibold tracking-tight text-ink">{g.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-soft">{g.summary}</p>
            <ul className="mt-3 space-y-2.5">
              {g.work.map((line) => (
                <li key={line} className="border-l border-accent/40 pl-3 text-sm leading-relaxed text-ink/85">
                  {line}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
