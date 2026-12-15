import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, motionOK } from "./gsap";
import { cn } from "../util";

/**
 * Wraps a project screenshot: starts slightly small and dim, grows to full scale/opacity as it
 * enters the viewport, then dims again as it scrolls past. Desktop only — on small screens the
 * scrub distance is too short to read as anything but a flash, so it's skipped below `md`.
 */
export function ScrollScale({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!motionOK() || !ref.current || window.innerWidth < 768) return;
      gsap.fromTo(
        ref.current,
        { scale: 0.9, opacity: 0.45 },
        {
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            end: "top 35%",
            scrub: true,
          },
        }
      );
      gsap.to(ref.current, {
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "bottom 55%",
          end: "bottom 5%",
          scrub: true,
        },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
