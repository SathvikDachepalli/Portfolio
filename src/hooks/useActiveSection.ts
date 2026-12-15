import { useEffect, useState } from "react";

/**
 * Scroll-spy for the nav. A section is active once its top has passed a line 35% down the
 * viewport, and stays active until the next listed section passes it. Sections that are not
 * listed (e.g. the process) keep the previous item active.
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join(",");

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const pick = () => {
      const line = window.innerHeight * 0.35;
      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      setActive(current);
    };

    // Observers only signal "something crossed"; `pick` reads positions once per crossing.
    const thresholds = Array.from({ length: 21 }, (_, i) => i / 20);
    const observer = new IntersectionObserver(pick, { threshold: thresholds });
    elements.forEach((el) => observer.observe(el));
    pick();
    return () => observer.disconnect();
  }, [key]);

  return active;
}
