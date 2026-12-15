import React, { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { TbArrowRight, TbCheck, TbCopy, TbMail, TbMenu2, TbX } from "react-icons/tb";
import { ABOUT, CERTIFICATIONS, EDUCATION, JOBS, LINKS, PROJECTS, SKILLS } from "./data";
import { useTheme } from "./hooks/useTheme";
import { useActiveSection } from "./hooks/useActiveSection";
import { HeroVisual } from "./components/HeroVisual";
import { ProjectGrid } from "./components/ProjectGrid";
import { ProcessOrbit } from "./components/ProcessOrbit";
import { SkillSystem } from "./components/SkillSystem";
import { InterestsSection } from "./components/InterestsSection";
import { ScrubText } from "./components/ScrubText";
import { ThemeSwitch } from "./components/ThemeSwitch";
import { Stars } from "./components/space";
import { Button, EASE, Label, NumberedLabel, Reveal, Section, frame } from "./components/ui";
import { cn } from "./util";

const NAV = [
  { href: "#top", id: "top", label: "Home" },
  { href: "#work", id: "work", label: "Work" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#about", id: "about", label: "About" },
  { href: "#contact", id: "contact", label: "Contact" },
];

function Nav() {
  const { mode, setMode } = useTheme();
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(NAV.map((n) => n.id));
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md transition-colors duration-300",
        scrolled || menuOpen ? "border-line/10 bg-bg/80" : "border-transparent bg-transparent"
      )}
    >
      <motion.div className="absolute inset-x-0 top-0 h-px origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
        {/* One typeface, one weight: it scales down once you scroll. */}
        <a href="#top" aria-label="Dachepalli Sathvik, back to top" className="group relative leading-none text-ink">
          <span
            className={cn(
              "font-semibold tracking-[-0.04em] transition-[font-size] duration-500 ease-out",
              scrolled ? "text-[1.1rem] sm:text-[1.2rem]" : "text-[1.35rem] sm:text-[1.6rem]"
            )}
          >
            Dachepalli Sathvik
          </span>
          <span
            aria-hidden
            className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
          />
        </a>

        <div className="hidden items-center lg:flex">
          {NAV.map((item, i) => {
            const on = active === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={on ? "location" : undefined}
                className="relative rounded-full px-3 py-2"
              >
                <NumberedLabel index={i + 1} active={on} className="transition-colors">
                  {item.label}
                </NumberedLabel>
                {on && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-3 -bottom-px h-px bg-accent"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <span aria-hidden className="hidden h-5 w-px bg-line/15 lg:block" />
          <ThemeSwitch mode={mode} onChange={setMode} />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="grid h-9 w-9 place-items-center rounded-full border border-line/15 text-soft transition-colors hover:bg-elev-2 hover:text-ink lg:hidden"
          >
            {menuOpen ? <TbX /> : <TbMenu2 />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-line/10 px-4 py-3 lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col">
            {NAV.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active === item.id ? "location" : undefined}
                className="rounded-lg px-2 py-3"
              >
                <NumberedLabel index={i + 1} active={active === item.id}>
                  {item.label}
                </NumberedLabel>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

const heroItem = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const YEARS_EXPERIENCE = new Date().getFullYear() - 2023;
const PROJECTS_SHIPPED = PROJECTS.length;

const HERO_FACTS = [
  { value: `${YEARS_EXPERIENCE}+`, label: "Years experience" },
  { value: `${PROJECTS_SHIPPED}`, label: "Projects shipped" },
  { value: "AI + FDE", label: "Primary focus" },
  { value: "Hyderabad", label: "Based in India" },
];

function Hero() {
  return (
    <section id="top" className="relative">
      {/* One distant point of light. The hero's only other space gesture is the portrait's orbit. */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-[14%] top-[5.5rem] h-1.5 w-1.5 rounded-full bg-[rgb(var(--star))] shadow-[0_0_14px_5px_rgb(var(--accent-fill)/0.28)] motion-safe:animate-twinkle lg:right-auto lg:left-[46%] lg:top-32"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 pb-6 pt-28 md:px-8 md:pt-32 lg:min-h-[min(100dvh,58rem)] lg:grid-cols-12 lg:gap-x-8 lg:pb-16 lg:pt-24">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="lg:col-span-7"
        >
          <motion.h1
            variants={heroItem}
            className="text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[clamp(3.25rem,4.6vw,4.25rem)]"
          >
            From LLD
            <br />
            to{" "}
            <span className="inline-block pb-1 pr-1 font-display font-normal italic tracking-[-0.02em]">LLM.</span>
          </motion.h1>
          <motion.p variants={heroItem} className="mt-7 max-w-[44ch] text-base leading-relaxed text-soft md:text-lg">
            I'm Dachepalli Sathvik, an AI engineer and forward-deployed developer. I care about the low-level design
            underneath, the language-model systems on top, and the interface people actually touch.
          </motion.p>
          <motion.div variants={heroItem} className="mt-9 flex flex-wrap gap-3">
            <Button href="#work">
              View my work <TbArrowRight className="text-base" aria-hidden />
            </Button>
            <Button href="#about" variant="secondary">
              About me
            </Button>
          </motion.div>
          <motion.dl
            variants={heroItem}
            className="mt-14 grid max-w-xl grid-cols-2 gap-x-6 gap-y-6 border-t border-line/10 pt-6 sm:grid-cols-4"
          >
            {HERO_FACTS.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-soft">{fact.label}</dt>
                <dd className="font-mono text-base font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <div className="lg:col-span-5 lg:pl-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <Section id="experience">
      <Reveal>
        <Label>Experience</Label>
        <h2 className="mt-5 max-w-[15ch] text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
          {YEARS_EXPERIENCE}+ years shipping to real customers.
        </h2>
        <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-ink/75 md:text-lg">{SKILLS.intro}</p>
      </Reveal>

      <div className="mt-16 space-y-20 md:mt-20 md:space-y-28">
        {JOBS.map((job) => (
          <div key={job.company} className="grid gap-12 md:grid-cols-12 md:gap-10">
            <Reveal className="md:col-span-4">
              <div className="md:sticky md:top-28">
                {/* Brand logos are dark-on-transparent, so they sit on a light tile in both themes. */}
                <span className="mb-6 inline-flex h-14 items-center rounded-xl bg-[#F8F9F6] px-5 ring-1 ring-line/10">
                  <img
                    src={job.logo.src}
                    alt={job.company}
                    width={job.logo.width}
                    height={job.logo.height}
                    className="block h-8 w-auto max-w-[9rem]"
                  />
                </span>
                <p className="font-mono text-xs text-soft">{job.period}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight text-ink">{job.company}</h3>
                <p className="mt-1 text-sm text-soft">{job.role}</p>
                <p className="mt-5 max-w-[32ch] text-sm leading-relaxed text-soft">{job.summary}</p>
              </div>
            </Reveal>

            <div className="md:col-span-8">
              {job.metrics && (
                <div className="mb-12 grid gap-10 sm:grid-cols-2">
                  {job.metrics.map((metric, i) => (
                    <Reveal key={metric.label} delay={i * 0.08}>
                      <p className="font-mono text-5xl font-semibold tracking-tight text-accent md:text-6xl">{metric.value}</p>
                      <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-soft">{metric.label}</p>
                    </Reveal>
                  ))}
                </div>
              )}
              <Reveal delay={0.1}>
                <ul className="space-y-5">
                  {job.points.map((point) => (
                    <li key={point} className="max-w-[62ch] border-l border-accent/40 pl-4 text-base leading-relaxed text-ink/85">
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        ))}

        <Reveal delay={0.1}>
          <div className="grid gap-8 border-t border-line/10 pt-8 sm:grid-cols-2 md:ml-[calc(33.333%+1.25rem)]">
            <div>
              <h3 className="text-sm font-semibold text-ink">Education</h3>
              <p className="mt-3 text-sm text-ink/85">{EDUCATION.degree}</p>
              <p className="text-sm text-soft">{EDUCATION.school}</p>
              <p className="mt-1 font-mono text-xs text-soft">{EDUCATION.period}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-ink">Certifications</h3>
              <ul className="mt-3 space-y-2 text-sm text-soft">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>

      <div id="skills" className="mt-24 border-t border-line/10 pt-10 md:mt-36 md:pt-14">
        <Reveal>
          <h3 className="max-w-[18ch] text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
            What I've built, by area.
          </h3>
          <p className="mb-10 mt-5 max-w-[48ch] text-base leading-relaxed text-ink/75 md:mb-8 md:text-lg">
            <span className="md:hidden">Four areas, and the work in each.</span>
            <span className="hidden md:inline">Pick an area and its work lights up.</span>
          </p>
          <SkillSystem />
        </Reveal>
      </div>
    </Section>
  );
}

/** A live clock for Hyderabad: tells a recruiter or client in another timezone whether it's a good time to write. */
function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const time = now.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false });
  const day = now.toLocaleDateString("en-GB", { timeZone: "Asia/Kolkata", weekday: "long" });
  return (
    <div>
      <p className="flex items-center gap-2 font-mono text-xs text-soft">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-twinkle" />
        Local time
      </p>
      <p className="mt-3 font-mono text-5xl font-semibold tabular-nums tracking-tight text-ink" suppressHydrationWarning>
        {time}
      </p>
      <p className="mt-2 text-sm text-soft">
        {day}, Hyderabad (IST)
      </p>
    </div>
  );
}

function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-8">
          <Reveal>
            <h2 className="max-w-[20ch] text-4xl font-semibold leading-[1.1] tracking-tight text-ink md:text-6xl md:leading-[1.08]">
              Close to the problem,
              <span
                aria-hidden
                className="mx-3 inline-block h-[0.78em] w-[1.9em] translate-y-[0.06em] rounded-full bg-elev-2 align-baseline ring-1 ring-line/15"
              >
                {/* Problem on one end, people on the other, and a signal travelling between them. */}
                <svg viewBox="0 0 76 30" className="h-full w-full">
                  <line x1={14} y1={15} x2={62} y2={15} strokeWidth={1.5} strokeDasharray="2 3" style={{ stroke: "rgb(var(--soft))" }} />
                  <circle cx={14} cy={15} r={4.5} style={{ fill: "rgb(var(--soft))" }} />
                  <circle cx={62} cy={15} r={4.5} style={{ fill: "rgb(var(--accent-fill))" }} />
                  <circle r={2.6} cy={15} style={{ fill: "rgb(var(--accent-fill))" }}>
                    <animate attributeName="cx" values="14;62;14" dur="3.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.4 0 0.2 1;0.4 0 0.2 1" />
                  </circle>
                </svg>
              </span>
              close to the people.
            </h2>
          </Reveal>
          <div className="mt-10 space-y-6 md:mt-12">
            <ScrubText className="max-w-[54ch] text-lg leading-relaxed text-ink md:text-xl">{ABOUT.intro}</ScrubText>
            <Reveal delay={0.05}>
              <p className="max-w-[54ch] text-base leading-relaxed text-soft md:text-lg">{ABOUT.approach}</p>
            </Reveal>
          </div>
        </div>

        <Reveal className="md:col-span-4 md:col-start-9 md:pt-3" delay={0.1}>
          <div className={cn(frame, "p-6")}>
            <LocalTime />
            <ul className="mt-6 space-y-1.5 border-t border-line/10 pt-5 font-mono text-sm text-soft">
              {ABOUT.meta.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = () => {
    navigator.clipboard
      ?.writeText(LINKS.email)
      .then(() => setCopied(true))
      .catch(() => {});
  };

  return (
    <section id="contact" className="relative mt-32 overflow-hidden border-t border-line/10 md:mt-48">
      {/* A planet's limb rising out of the page: lit rim, atmosphere, then the surface falls into the background. */}
      <svg aria-hidden viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="starfield pointer-events-none absolute inset-0 h-full w-full">
        <Stars width={1200} height={460} count={40} seed={31} />
      </svg>
      <div
        aria-hidden
        className="pointer-events-none absolute left-[-80%] top-[64%] aspect-square w-[260%] rounded-full md:left-[-12%] md:top-[54%] md:w-[150%]"
        style={{
          background: "radial-gradient(70% 30% at 50% 0%, rgb(var(--elev-2)) 0%, rgb(var(--bg)) 100%)",
          boxShadow:
            "inset 0 1.5px 0 0 rgb(var(--accent-fill) / 0.55), 0 -20px 70px -10px rgb(var(--accent-fill) / 0.16), 0 -2px 24px 0 rgb(var(--accent-fill) / 0.12)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 pb-64 pt-28 md:px-8 md:pb-80 md:pt-40">
        <Reveal>
          <h2 className="max-w-[16ch] text-[clamp(2.75rem,6.4vw,5.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink">
            Have a project or{" "}
            <span className="inline-block pb-1 pr-1 font-display font-normal italic tracking-[-0.02em]">idea</span> in mind?
          </h2>
          <p className="mt-7 max-w-[46ch] text-base leading-relaxed text-soft md:text-lg">
            Open to AI engineering and forward-deployed roles, and to freelance builds. Email is the fastest way to reach me.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button href={`mailto:${LINKS.email}`} className="h-12 px-6 text-base">
              <TbMail className="text-lg" aria-hidden /> Email me
            </Button>
            <button
              type="button"
              onClick={copy}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line/15 bg-bg/60 px-5 font-mono text-sm text-ink backdrop-blur-sm transition-[background-color,transform] duration-200 hover:bg-elev-2 active:scale-[0.98]"
            >
              {copied ? <TbCheck className="text-accent" aria-hidden /> : <TbCopy className="text-soft" aria-hidden />}
              <span className="max-w-[60vw] truncate">{LINKS.email}</span>
              <span className="sr-only">{copied ? "Copied" : "Copy email address"}</span>
            </button>
            <span aria-live="polite" className="sr-only">
              {copied ? "Email address copied" : ""}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const links = [
    { href: LINKS.github, label: "GitHub", icon: SiGithub },
    { href: LINKS.linkedin, label: "LinkedIn", icon: SiLinkedin },
  ];
  return (
    <footer className="relative mx-auto flex max-w-6xl flex-col-reverse gap-4 px-4 pb-10 text-sm text-soft sm:flex-row sm:items-center sm:justify-between md:px-8">
      <p>&copy; {new Date().getFullYear()} Dachepalli Sathvik</p>
      <div className="flex items-center gap-5">
        {links.map(({ href, label, icon: Icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 transition-colors hover:text-ink">
            <Icon aria-hidden /> {label}
          </a>
        ))}
        <a href={LINKS.resume} download className="transition-colors hover:text-ink">
          Resume
        </a>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  return (
    <div className="min-h-[100dvh] w-full max-w-full overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        {/* Nav "Work" lands here. */}
        <div id="work">
          <ProjectGrid />
        </div>
        <ProcessOrbit />
        <Experience />
        <About />
        <InterestsSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
