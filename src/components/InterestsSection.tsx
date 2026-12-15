import React, { useRef } from "react";
import { TbArrowLeft, TbArrowRight } from "react-icons/tb";
import { INTERESTS, type InterestArt } from "../data";
import { BikeArt, CafeArt, CharminarArt, ControllerArt } from "./art";
import { cn } from "../util";
import { Reveal, Section } from "./ui";

// Desktop rhythm: each tile gets its own crop and drop, so the row reads as a contact sheet.
const SHAPES = [
  { aspect: "aspect-[4/5]", offset: "lg:mt-0" },
  { aspect: "aspect-[3/4]", offset: "lg:mt-24" },
  { aspect: "aspect-square", offset: "lg:mt-10" },
  { aspect: "aspect-[4/5]", offset: "lg:mt-32" },
];

const ART: Record<InterestArt, React.ComponentType<{ className?: string; title: string }>> = {
  controller: ControllerArt,
  bike: BikeArt,
  cafe: CafeArt,
  charminar: CharminarArt,
};

function Tile({ item, index, className }: { item: (typeof INTERESTS)[number]; index: number; className?: string }) {
  const shape = SHAPES[index % SHAPES.length];
  const Art = ART[item.art];
  return (
    <figure className={cn("group", className)}>
      <div className={cn("overflow-hidden rounded-2xl border border-line/10 bg-elev", shape.aspect)}>
        <Art title={item.alt} className="block h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" />
      </div>
      <figcaption className="mt-4">
        <h3 className="text-base font-semibold text-ink">{item.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-soft">{item.caption}</p>
      </figcaption>
    </figure>
  );
}

/** Beyond code: the personal counterweight to the technical sections above. */
export function InterestsSection() {
  const rail = useRef<HTMLUListElement>(null);
  const scrollBy = (dir: number) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 280) + 16), behavior: "smooth" });
  };

  return (
    <Section id="interests">
      <Reveal>
        <h2 className="mt-2 text-4xl font-semibold tracking-tight text-ink md:text-6xl">Things I enjoy.</h2>
      </Reveal>

      {/* Tablet and up: staggered grid. */}
      <div className="mt-14 hidden gap-6 md:grid md:grid-cols-2 md:items-start lg:grid-cols-4">
        {INTERESTS.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.07} className={SHAPES[i % SHAPES.length].offset}>
            <Tile item={item} index={i} />
          </Reveal>
        ))}
      </div>

      {/* Phones: a swipeable rail with explicit controls. */}
      <div className="mt-10 md:hidden">
        <ul
          ref={rail}
          tabIndex={0}
          aria-label="Interests"
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2"
        >
          {INTERESTS.map((item, i) => (
            <li key={item.title} className="w-[72%] shrink-0 snap-start">
              <Tile item={item} index={i} />
            </li>
          ))}
        </ul>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Previous interest"
            className="grid h-11 w-11 place-items-center rounded-full border border-line/15 text-ink transition-[background-color,transform] duration-200 hover:bg-elev-2 active:scale-95"
          >
            <TbArrowLeft aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Next interest"
            className="grid h-11 w-11 place-items-center rounded-full border border-line/15 text-ink transition-[background-color,transform] duration-200 hover:bg-elev-2 active:scale-95"
          >
            <TbArrowRight aria-hidden />
          </button>
        </div>
      </div>
    </Section>
  );
}
