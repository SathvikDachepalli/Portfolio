import React, { useMemo, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, motionOK } from "./gsap";

/**
 * Splits text into words and scrubs each from the secondary text color to the primary one as
 * the paragraph crosses the viewport. Tweens a per-word `--w` (see `.scrub-word` in index.css),
 * so every intermediate step still passes contrast and follows theme switches live.
 * Reduced-motion users get the finished state.
 */
export function ScrubText({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = useMemo(() => children.split(" "), [children]);

  useGSAP(
    () => {
      if (!motionOK() || !ref.current) return;
      const spans = ref.current.querySelectorAll("span");
      gsap.fromTo(
        spans,
        { "--w": 0 },
        {
          "--w": 1,
          stagger: 0.03,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 80%",
            end: "bottom 50%",
            scrub: true,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} className="scrub-word">
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
