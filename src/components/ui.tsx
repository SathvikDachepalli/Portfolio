import React from "react";
import { motion } from "framer-motion";
import { TbArrowRight } from "react-icons/tb";
import { cn } from "../util";

export const EASE = [0.16, 1, 0.3, 1] as const;

/*
 * Visual grammar, kept deliberately small:
 * - Label: the only small uppercase label style on the page. Used sparingly (at most one section
 *   in three carries one); headlines carry the rest.
 * - Section: every section after the hero opens with a hairline rule and generous top space.
 * - frame: every screenshot and photo sits in the same 1px hairline, 16px radius, no padding.
 *   A shadow is added only where one image overlaps another.
 * - Meta: technology lists as a quiet spaced mono row, never pills or dot chains.
 * - ArrowLink: the one text-link style for "Explore project" and friends.
 * - Button: pill buttons, used only for the hero and contact calls to action.
 */

export const frame = "overflow-hidden rounded-2xl border border-line/10 bg-elev";

/** Fades content up once as it enters the viewport. MotionConfig in App drops the movement for reduced-motion users. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Numbered mono prefix (`01 Work`), used by the nav. */
export function NumberedLabel({
  index,
  children,
  active = false,
  className,
}: {
  index: number;
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em]", className)}>
      <span className={cn("tabular-nums", active ? "text-accent" : "text-soft")}>
        {String(index).padStart(2, "0")}
      </span>
      <span className={active ? "text-ink" : "text-soft"}>{children}</span>
    </span>
  );
}

export function Label({
  children,
  as: Tag = "p",
  className,
}: {
  children: React.ReactNode;
  as?: "p" | "h2" | "h3";
  className?: string;
}) {
  return <Tag className={cn("font-mono text-xs uppercase tracking-[0.18em] text-accent", className)}>{children}</Tag>;
}

export function Section({
  id,
  label,
  labelAs,
  rule = true,
  className,
  children,
}: {
  id?: string;
  label?: string;
  labelAs?: "p" | "h2";
  rule?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("mx-auto max-w-6xl px-4 pt-28 md:px-8 md:pt-44", className)}>
      <div className={cn(rule && "border-t border-line/10 pt-6 md:pt-8")}>
        {label && <Label as={labelAs}>{label}</Label>}
        {children}
      </div>
    </section>
  );
}

export function Meta({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm text-soft", className)}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ArrowLink({
  href,
  children,
  external = false,
  className,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "group inline-flex w-fit items-center gap-2 text-base font-medium text-ink transition-colors hover:text-accent",
        className
      )}
    >
      {children}
      <TbArrowRight className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
    </a>
  );
}

type ButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary";
};

export function Button({ variant = "primary", className, children, ...rest }: ButtonProps) {
  return (
    <a
      {...rest}
      className={cn(
        "inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-medium",
        "transition-[background-color,border-color,transform] duration-200 active:scale-[0.98]",
        variant === "primary"
          ? "bg-accent text-on-accent hover:bg-accent/90"
          : "border border-line/15 text-ink hover:border-line/25 hover:bg-elev-2",
        className
      )}
    >
      {children}
    </a>
  );
}
