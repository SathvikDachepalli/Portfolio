import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { EASE, frame } from "./ui";
import { orbitPath } from "./space";
import { cn } from "../util";

const PRINCIPLES = ["> building things", "> learning every day", "> open to interesting ideas", "> shipping, not just planning"];

// The portrait's orbit, in a 500 x 600 box laid over the figure (with bleed on every side).
const ORBIT = { cx: 250, cy: 318, rx: 262, ry: 96, tilt: -14 };

/**
 * The hero portrait. A straight photo of the person, not a project screenshot: project proof
 * follows immediately below. One fine orbit circles the frame with a small moon on it; the moon
 * passes behind the photo, which is the only "space" gesture the hero makes.
 */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [fine, setFine] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), { stiffness: 150, damping: 20 });

  useEffect(() => {
    setFine(window.matchMedia("(pointer: fine)").matches && !reduced);
  }, [reduced]);

  const onMouseMove = (e: React.MouseEvent) => {
    if (!fine || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const path = orbitPath(ORBIT.cx, ORBIT.cy, ORBIT.rx, ORBIT.ry, 200);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
      className="relative mx-auto w-full max-w-[22rem] sm:max-w-sm md:mr-16 lg:ml-auto lg:mr-0 lg:max-w-none"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-10 rounded-full bg-accent-fill/[0.08] blur-[80px]"
      />
      <svg
        aria-hidden
        viewBox="0 0 500 600"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[118%] w-[150%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
      >
        <g transform={`rotate(${ORBIT.tilt} ${ORBIT.cx} ${ORBIT.cy})`}>
          <path d={path} fill="none" style={{ stroke: "rgb(var(--line))" }} strokeOpacity={0.2} strokeWidth={1} vectorEffect="non-scaling-stroke" />
          {reduced ? (
            <circle cx={ORBIT.cx + ORBIT.rx * Math.cos(Math.PI * 1.11)} cy={ORBIT.cy + ORBIT.ry * Math.sin(Math.PI * 1.11)} r={5} style={{ fill: "rgb(var(--accent-fill))" }} />
          ) : (
            <circle r={5} style={{ fill: "rgb(var(--accent-fill))" }}>
              <animateMotion dur="56s" repeatCount="indefinite" path={path} />
            </circle>
          )}
        </g>
      </svg>

      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={{ rotateX: fine ? rotateX : 0, rotateY: fine ? rotateY : 0, transformPerspective: 1000 }}
        className={cn(frame, "relative aspect-[4/5] shadow-lift")}
      >
        <img
          src="/portrait.webp"
          alt="Dachepalli Sathvik, full-stack and AI engineer"
          width={717}
          height={896}
          loading="eager"
          {...{ fetchpriority: "high" }}
          decoding="async"
          className="pointer-events-none block h-full w-full object-cover object-top"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
        className="absolute -bottom-8 -left-4 hidden w-56 rounded-xl border border-line/15 bg-elev/90 p-4 shadow-frame backdrop-blur-md sm:block lg:-left-10"
      >
        <p className="font-mono text-[11px] text-soft/80">~/sathvik</p>
        <ul className="mt-2 space-y-1 font-mono text-[11px] leading-relaxed text-soft">
          {PRINCIPLES.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </motion.div>
    </motion.figure>
  );
}
