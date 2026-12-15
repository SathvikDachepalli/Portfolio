import React from "react";
import type { ThemedShot } from "../data";
import { cn } from "../util";
import { frame } from "./ui";

/** A screenshot that exists in both themes: renders both and lets CSS show the one matching the page. */
export function ThemedImg({ shot, className, eager = false }: { shot: ThemedShot; className?: string; eager?: boolean }) {
  const img = "block h-auto w-full";
  return (
    <div className={cn(frame, className)}>
      <img
        src={shot.dark}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn(img, "theme-dark-only")}
      />
      <img
        src={shot.light}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading="lazy"
        decoding="async"
        className={cn(img, "theme-light-only")}
      />
    </div>
  );
}
