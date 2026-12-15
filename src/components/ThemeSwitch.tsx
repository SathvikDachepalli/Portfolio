import React, { useRef } from "react";
import { motion } from "framer-motion";
import { TbDeviceDesktop, TbMoon, TbSun } from "react-icons/tb";
import type { ThemeMode } from "../hooks/useTheme";
import { cn } from "../util";

const OPTIONS: { mode: ThemeMode; label: string; icon: typeof TbSun }[] = [
  { mode: "system", label: "System theme", icon: TbDeviceDesktop },
  { mode: "dark", label: "Dark theme", icon: TbMoon },
  { mode: "light", label: "Light theme", icon: TbSun },
];

/** Three-way theme control. A radio group: one tab stop, arrow keys move between options. */
export function ThemeSwitch({
  mode,
  onChange,
  className,
}: {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
  className?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + OPTIONS.length) % OPTIONS.length;
    onChange(OPTIONS[next].mode);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={cn("relative inline-flex items-center rounded-full border border-line/15 p-0.5", className)}
    >
      {OPTIONS.map(({ mode: option, label, icon: Icon }, i) => {
        const checked = mode === option;
        return (
          <button
            key={option}
            ref={(el) => (refs.current[i] = el)}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={label}
            title={label}
            tabIndex={checked ? 0 : -1}
            onClick={() => onChange(option)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "relative grid h-7 w-7 place-items-center rounded-full text-[15px] transition-colors duration-200 focus-visible:outline-offset-1",
              checked ? "text-ink" : "text-soft hover:text-ink"
            )}
          >
            {checked && (
              <motion.span
                layoutId="theme-indicator"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-full bg-elev-2 ring-1 ring-line/10"
              />
            )}
            <Icon aria-hidden className="relative" />
          </button>
        );
      })}
    </div>
  );
}
