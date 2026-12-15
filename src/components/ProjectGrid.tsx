import React from "react";
import { motion } from "framer-motion";
import { PROJECTS, type Project } from "../data";
import { NagArt } from "./art";
import { ThemedImg } from "./media";
import { ArrowLink, EASE, Meta, Section, frame } from "./ui";
import { cn } from "../util";

const reveal = (delay: number, y = 20) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, delay, ease: EASE },
});

type Of<L extends Project["layout"]> = Extract<Project, { layout: L }>;

function ProjectText({ project, className }: { project: Project; className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">{project.title}</h3>
      {project.kind && (
        <p className="mt-2 font-mono text-sm text-accent">
          {project.kind}
          {project.status && <span className="text-soft"> · {project.status}</span>}
        </p>
      )}
      <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-ink/80 md:text-lg">{project.summary}</p>
      {project.why && <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-soft md:text-base">{project.why}</p>}
      <Meta items={project.stack} className="mt-6" />
      {project.href && (
        <ArrowLink href={project.href} external className="mt-6">
          {project.hrefLabel ?? "View project"}
        </ArrowLink>
      )}
    </div>
  );
}

/**
 * Screenshot-led: the main capture with a detail capture lifted under its lower-left corner,
 * low enough to leave the capture's key content uncovered. Phones get the product's own
 * phone layout instead (when there is one).
 */
function ScreensProject({ project }: { project: Of<"screens"> }) {
  const hover = "[&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-out group-hover:[&_img]:scale-[1.03]";
  const label = `${project.title}: ${project.hrefLabel ?? "View project"}`;
  return (
    <motion.article {...reveal(0)} className="group grid gap-10 md:grid-cols-12 md:items-center md:gap-10 lg:gap-14">
      <div className={cn("relative md:col-span-7", project.detail && "md:pb-[30%]")}>
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className={cn("ml-auto w-full md:w-[90%]", project.mobile ? "hidden md:block" : "block", hover)}
        >
          <ThemedImg shot={project.primary} className="shadow-frame transition-colors duration-500 group-hover:border-accent/30" />
        </a>
        {project.mobile && (
          <a href={project.href} target="_blank" rel="noreferrer" aria-label={label} className={cn("block w-[82%] md:hidden", hover)}>
            <ThemedImg shot={project.mobile} className="shadow-frame" />
          </a>
        )}
        {project.detail && (
          <motion.div {...reveal(0.25, 36)} className="absolute bottom-0 left-0 hidden w-[52%] md:block">
            <ThemedImg shot={project.detail} className="shadow-lift transition-transform duration-700 ease-out group-hover:-translate-y-2" />
          </motion.div>
        )}
      </div>
      <ProjectText project={project} className="md:col-span-5" />
    </motion.article>
  );
}

/** Frame-led: a contact strip of real frames. Hovering one brings it forward and quiets the rest. */
function FramesProject({ project }: { project: Of<"frames"> }) {
  return (
    <motion.article {...reveal(0.05)} className="grid gap-10 md:grid-cols-12 md:items-center md:gap-10 lg:gap-14">
      <ProjectText project={project} className="md:order-1 md:col-span-5" />
      <div className="md:order-2 md:col-span-7">
        {/* Frames keep their own proportions at a shared height: flex-grow follows each aspect ratio. */}
        <div className="group/strip flex items-end gap-3 md:gap-4">
          {project.frames.map((f, i) => (
            <figure
              key={f.src}
              style={{ flex: `${f.width / f.height} 1 0%` }}
              className={cn(
                "min-w-0 transition-[opacity,transform] duration-500 ease-out group-hover/strip:opacity-50 hover:!opacity-100 hover:-translate-y-1.5",
                i === 1 && "md:mb-10"
              )}
            >
              <div className={frame}>
                <img
                  src={f.src}
                  alt={`Training frame for the letter ${f.label}, with hand landmarks drawn by OpenCV`}
                  width={f.width}
                  height={f.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 font-mono text-xs text-soft">
                <span className="text-base text-ink">{f.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 font-mono text-xs text-soft">Training frames, hand landmarks drawn by OpenCV</p>
      </div>
    </motion.article>
  );
}

/** Illustration-led: for work with no public UI yet. The art keeps its own character on a quiet tile. */
function ArtProject({ project }: { project: Of<"art"> }) {
  return (
    <motion.article {...reveal(0.05)} className="grid gap-10 md:grid-cols-12 md:items-center md:gap-10 lg:gap-14">
      <ProjectText project={project} className="md:order-1 md:col-span-5" />
      <div className="md:order-2 md:col-span-7">
        <div className={cn(frame, "aspect-[4/3] md:aspect-[16/10]")}>
          <NagArt title={project.artAlt} className="block h-full w-full" />
        </div>
      </div>
    </motion.article>
  );
}

/** Code-led: for AI work with no interface to screenshot. `lines` should be a real excerpt. */
function NotebookProject({ project }: { project: Of<"notebook"> }) {
  return (
    <motion.article {...reveal(0.05)} className="group flex flex-col overflow-hidden rounded-2xl border border-line/10 bg-elev transition-colors duration-500 hover:border-accent/30">
      <pre className="overflow-x-auto border-b border-line/10 bg-bg/60 px-5 py-4 font-mono text-[12.5px] leading-6 text-soft">
        {project.lines.map((line, i) => (
          <div key={i} className="whitespace-pre">
            <span aria-hidden className="mr-4 inline-block w-4 text-right text-soft/40">
              {i + 1}
            </span>
            {line}
          </div>
        ))}
      </pre>
      <ProjectText project={project} className="p-6" />
    </motion.article>
  );
}

/** Development-only marker for the AI applications that still need real entries in data.ts. */
function MissingNotebookSlot() {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-line/25 bg-elev/40 p-10 text-center">
      <div>
        <p className="font-mono text-xs text-accent">Dev only: content needed</p>
        <p className="mt-2 text-sm text-ink">AI applications: RAG chatbots, PDF summarization, local LLM pipelines</p>
        <p className="mt-1 font-mono text-[11px] text-soft">Add {"{ layout: \"notebook\" }"} entries with real repo links to PROJECTS in src/data.ts</p>
      </div>
    </div>
  );
}

/** Other projects. Each entry's `layout` picks its composition; notebooks gather into one grid. */
export function ProjectGrid() {
  const featured = PROJECTS.filter((p): p is Of<"screens"> | Of<"frames"> | Of<"art"> => p.layout !== "notebook");
  const notebooks = PROJECTS.filter((p): p is Of<"notebook"> => p.layout === "notebook");
  const showSlot = import.meta.env.DEV && notebooks.length === 0;

  return (
    <Section id="projects">
      <motion.h2 {...reveal(0, 12)} className="mt-2 text-4xl font-semibold tracking-tight text-ink md:text-6xl">
        Selected work
      </motion.h2>
      <div className="mt-14 space-y-24 md:mt-20 md:space-y-36">
        {featured.map((p) =>
          p.layout === "screens" ? (
            <ScreensProject key={p.title} project={p} />
          ) : p.layout === "art" ? (
            <ArtProject key={p.title} project={p} />
          ) : (
            <FramesProject key={p.title} project={p} />
          )
        )}
        {(notebooks.length > 0 || showSlot) && (
          <div className="grid gap-6 md:grid-cols-2">
            {notebooks.map((p) => (
              <NotebookProject key={p.title} project={p} />
            ))}
            {showSlot && <MissingNotebookSlot />}
          </div>
        )}
      </div>
    </Section>
  );
}
