import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiNodedotjs,
  SiGithub,
  SiLinkedin,
} from "react-icons/si";
import Typed from "typed.js";
import { GoDownload, GoArrowRight, GoMoon, GoSun } from "react-icons/go";
import {
  TbBulb,
  TbListCheck,
  TbHammer,
  TbRefresh,
  TbRocket,
  TbBrain,
  TbDeviceDesktop,
  TbServer2,
  TbArrowUpRight,
} from "react-icons/tb";
import { cn } from "./util";

const PROJECTS = [
  {
    title: "Meetpoint",
    desc: "A live chatroom for up to 10 people where the room itself is run by an LLM — define characters, storyline, and gameplay rules in a system prompt, and the AI stays in character, tracks HP and inventory, and streams the story back to everyone in real time.",
    tech: ["React", "WebSockets", "LLM API", "Node.js"],
    href: "https://ai-mmo-web.vercel.app/",
    external: true,
    tag: "AI Engineering",
  },
  {
    title: "Sign Language Recognition (CNN)",
    desc: "Real-time ASL translator built using Python + CNN.",
    tech: ["Python", "CNN", "ML"],
    href: "https://github.com/SathvikDachepalli",
    external: true,
    tag: "Machine Learning",
  },
  {
    title: "Internet Vehicle Interface",
    desc: "ESP32-CAM IoT system enabling remote vehicle control using real-time streaming.",
    tech: ["Python", "Arduino", "HTTP"],
    href: "https://github.com/SathvikDachepalli",
    external: true,
    tag: "IoT",
  },
];

const PROCESS_STEPS = [
  {
    icon: TbBulb,
    title: "Understand",
    desc: "Before writing code I pin down what actually has to be true when this is done — the real constraint, not the assumed one.",
  },
  {
    icon: TbListCheck,
    title: "Decompose",
    desc: "Split the problem into the smallest pieces that can be built and verified independently — data flow, state, UI, edge cases.",
  },
  {
    icon: TbHammer,
    title: "Build",
    desc: "Ship the thinnest version that proves the hardest piece works first, then layer the rest on top of something already running.",
  },
  {
    icon: TbRefresh,
    title: "Iterate",
    desc: "Test against real input, not the happy path. Fix what breaks, cut what doesn't earn its complexity.",
  },
  {
    icon: TbRocket,
    title: "Ship",
    desc: "Deploy, watch it run for real, and fold what I learn back into the next thing I build.",
  },
];

const CAPABILITIES = [
  {
    icon: TbBrain,
    title: "AI & Machine Learning",
    desc: "Prompt engineering and LLM integration — systems that stay stateful, in-character, and coherent across many concurrent users, not just single-shot API calls.",
    tools: [
      { icon: SiPython, name: "Python" },
    ],
  },
  {
    icon: TbDeviceDesktop,
    title: "Frontend Engineering",
    desc: "Interfaces built with motion, accessibility, and a design system that still holds together once it's full of real content instead of placeholders.",
    tools: [
      { icon: SiReact, name: "React" },
      { icon: SiTypescript, name: "TypeScript" },
      { icon: SiTailwindcss, name: "Tailwind CSS" },
    ],
  },
  {
    icon: TbServer2,
    title: "Backend & Infrastructure",
    desc: "APIs, WebSocket infrastructure, and the state management that keeps every room, player, and session consistent under real concurrent load.",
    tools: [
      { icon: SiNodedotjs, name: "Node.js" },
      { icon: SiJavascript, name: "JavaScript" },
    ],
  },
];

const EASE = [0.32, 0.72, 0, 1] as const;

const PillButton: React.FC<{
  children: React.ReactNode;
  href: string;
  target?: string;
  download?: boolean;
  variant?: "filled" | "outline" | "white" | "dark";
  trailing?: boolean;
}> = ({ children, href, target, download = false, variant = "filled", trailing = false }) => {
  const styles: Record<string, string> = {
    filled: "bg-accent text-white border border-accent",
    outline: "bg-transparent text-accent border border-accent",
    white: "bg-white text-accent border border-white",
    dark: "bg-black text-white border border-black",
  };
  const iconWrap: Record<string, string> = {
    filled: "bg-white/15",
    outline: "bg-accent/10",
    white: "bg-accent/10",
    dark: "bg-white/15",
  };
  return (
    <motion.a
      href={href}
      download={download}
      target={target}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={cn(
        "group pill-btn font-semibold flex items-center gap-3 text-sm md:text-base",
        trailing ? "pl-6 pr-2 py-2" : "px-6 py-3",
        styles[variant]
      )}
    >
      {children}
      {trailing && (
        <span
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-500 flex-shrink-0",
            "group-hover:translate-x-1 group-hover:-translate-y-[1px] group-hover:scale-105",
            iconWrap[variant]
          )}
          style={{ transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)" }}
        >
          <GoArrowRight />
        </span>
      )}
    </motion.a>
  );
};

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    const handle = () => {
      const heroHeight = window.innerHeight * 0.6;
      setShowNav(window.scrollY > heroHeight);
    };
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);

  useEffect(() => {
    const el = document.getElementById("typed");
    if (!el) return;
    const typed = new (Typed as any)("#typed", {
      strings: ["AI Developer", "Full-Stack Engineer", "UI/UX-minded Builder"],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 1000,
      loop: true,
    });
    return () => typed.destroy();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="min-h-screen font-sans" style={{ background: "var(--bg)", color: "var(--text)" }}>
      {/* Film-grain texture, fixed, non-interactive */}
      <div
        className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Sticky nav */}
      <motion.nav
        initial={false}
        animate={{ y: showNav ? 0 : -80 }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 right-0 z-40 flex justify-between items-center px-6 md:px-10 py-4 backdrop-blur-md"
        style={{
          background: dark ? "rgba(20,33,29,0.85)" : "rgba(242,240,235,0.85)",
          borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,98,65,0.15)"}`,
        }}
      >
        <span className="text-lg font-bold text-starbucks">Dachepalli Sathvik</span>
        <div className="flex items-center gap-3">
          <a href="#projects" className="hidden sm:inline text-sm font-semibold hover:text-accent transition-colors">
            Projects
          </a>
          <a href="#contact" className="hidden sm:inline text-sm font-semibold hover:text-accent transition-colors">
            Contact
          </a>
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
            className="pill-btn w-9 h-9 flex items-center justify-center border border-accent text-accent"
          >
            {dark ? <GoSun /> : <GoMoon />}
          </button>
        </div>
      </motion.nav>

      {/* Name band — bold dark statement */}
      <section className="bg-house overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-sans font-black uppercase leading-[0.85] whitespace-nowrap text-white select-none pl-4 pt-8"
          style={{ letterSpacing: "-0.03em", fontSize: "min(8vw, 7rem)" }}
        >
          Dachepalli Sathvik
        </motion.h1>
        <div className="flex justify-between items-center px-6 md:px-10 py-5 border-t border-white/10 text-white/60 text-xs font-bold uppercase tracking-[0.2em] mt-8">
          <div className="flex gap-8">
            <a href="#projects" className="hover:text-gold transition-colors">
              Work
            </a>
            <a href="#contact" className="hover:text-gold transition-colors">
              Contact
            </a>
          </div>
          <a
            href="https://github.com/SathvikDachepalli"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gold transition-colors"
          >
            Socials ↗
          </a>
        </div>
      </section>

      {/* Hero — editorial, cream canvas */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-10 max-w-6xl mx-auto relative">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-6"
        >
          01 · Portfolio
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.05] max-w-4xl"
          style={{ color: "var(--text)" }}
        >
          Software that feels
          <br />
          <span className="italic text-starbucks">considered.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-10 flex flex-col md:flex-row md:items-end justify-between gap-10"
        >
          <div>
            <div className="flex items-center gap-4">
              <img
                src="/portrait.png"
                alt="Sathvik portrait"
                className="w-14 h-14 rounded-full object-cover shadow-soft"
              />
              <div>
                <p className="font-bold text-lg leading-none">Dachepalli Sathvik</p>
                <p className="text-sm mt-1 h-5 text-accent font-semibold">
                  <span id="typed"></span>
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-base leading-relaxed" style={{ color: "var(--text-soft)" }}>
              Building visually pleasing, high-performance interfaces — one warm,
              considered screen at a time.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <PillButton href="./resume.pdf" download variant="filled">
              <GoDownload /> Resume
            </PillButton>
            <PillButton href="https://github.com/SathvikDachepalli" target="_blank" variant="outline">
              <SiGithub /> GitHub
            </PillButton>
            <PillButton href="https://www.linkedin.com/in/sathvik-dachepalli" target="_blank" variant="outline">
              <SiLinkedin /> LinkedIn
            </PillButton>
          </div>
        </motion.div>
      </section>

      {/* About — content section */}
      <section style={{ background: "var(--surface)" }}>
        <div className="px-6 md:px-10 py-24 md:py-32 max-w-4xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="block text-xs font-bold tracking-[0.2em] uppercase text-accent mb-6"
          >
            02 · About
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif italic text-4xl md:text-6xl leading-tight mb-8"
            style={{ color: "var(--text)" }}
          >
            Interfaces that feel like they belong.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg leading-relaxed max-w-xl mb-8"
            style={{ color: "var(--text-soft)" }}
          >
            I'm Sathvik — an AI developer and full-stack engineer who builds
            the whole thing: the model behind it, the API that serves it, and
            the interface people actually touch. I care about the seam
            between them being invisible.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-2"
          >
            {["AI Systems", "Full-Stack Development", "UI/UX Design", "Solutions Engineering"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-accent/30 text-accent text-xs font-semibold px-3 py-1.5"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process — how complex problems get broken down */}
      <section className="border-t" style={{ background: "var(--surface)", borderColor: "var(--surface-2)" }}>
        <div className="px-6 md:px-10 py-24 md:py-28 max-w-5xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="block text-xs font-bold tracking-[0.2em] uppercase text-accent mb-6"
          >
            03 · Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif italic text-4xl md:text-5xl leading-tight mb-4"
            style={{ color: "var(--text)" }}
          >
            How I break a problem down.
          </motion.h2>
          <p className="text-base max-w-lg mb-14" style={{ color: "var(--text-soft)" }}>
            The same five steps whether it's a UI bug or a multi-user AI
            system — the scale changes, the method doesn't.
          </p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
            }}
            className="relative grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4"
          >
            <motion.div
              variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
              transition={{ duration: 1.1, ease: EASE }}
              className="hidden md:block absolute top-6 left-[10%] right-[10%] h-px origin-left"
              style={{ background: "var(--surface-2)" }}
            />
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.title}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                }}
                whileHover={{ y: -4 }}
                className="relative flex flex-col gap-3"
              >
                <motion.div
                  variants={{
                    hidden: { scale: 0, rotate: -90 },
                    visible: {
                      scale: 1,
                      rotate: 0,
                      transition: { type: "spring", stiffness: 260, damping: 18 },
                    },
                  }}
                  className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold border-2"
                  style={{ background: "var(--surface)", borderColor: "currentColor" }}
                >
                  <span className="text-accent">{idx + 1}</span>
                </motion.div>
                <step.icon className="text-2xl text-accent" />
                <h3 className="font-bold text-base" style={{ color: "var(--text)" }}>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-soft)" }}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Capabilities — what I actually do with the stack */}
      <section className="border-t" style={{ background: "var(--surface)", borderColor: "var(--surface-2)" }}>
        <div className="px-6 md:px-10 py-24 md:py-28 max-w-5xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="block text-xs font-bold tracking-[0.2em] uppercase text-accent mb-6"
          >
            04 · Capabilities
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif italic text-4xl md:text-5xl leading-tight mb-14"
            style={{ color: "var(--text)" }}
          >
            Where I actually go deep.
          </motion.h2>

          <div className="border-t" style={{ borderColor: "var(--surface-2)" }}>
            {CAPABILITIES.map((cap, idx) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: EASE }}
                className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-4 md:gap-10 py-10 border-b items-start"
                style={{ borderColor: "var(--surface-2)" }}
              >
                <div className="flex items-center gap-4 md:w-56 flex-shrink-0">
                  <cap.icon className="text-3xl text-accent flex-shrink-0" />
                  <h3 className="font-bold text-lg" style={{ color: "var(--text)" }}>
                    {cap.title}
                  </h3>
                </div>
                <div>
                  <p className="text-base leading-relaxed max-w-2xl mb-4" style={{ color: "var(--text-soft)" }}>
                    {cap.desc}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    {cap.tools.map((tool) => (
                      <span
                        key={tool.name}
                        className="flex items-center gap-1.5 text-xs font-semibold"
                        style={{ color: "var(--text-soft)" }}
                      >
                        <tool.icon className="text-accent" /> {tool.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects — cream utility zone */}
      <section id="projects" className="px-6 md:px-10 py-24 md:py-28 max-w-5xl mx-auto">
        <span className="block text-xs font-bold tracking-[0.2em] uppercase text-accent mb-6">
          05 · Work
        </span>
        <h2 className="font-serif italic text-4xl md:text-5xl leading-tight mb-12" style={{ color: "var(--text)" }}>
          Selected projects.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <motion.a
              key={project.title}
              href={project.href}
              target={project.external ? "_blank" : undefined}
              rel={project.external ? "noreferrer" : undefined}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
              whileHover={{ y: -6 }}
              className={cn("group block rounded-[2rem] p-2", idx === 0 && "md:col-span-2")}
              style={{ background: "var(--surface-2)" }}
            >
              <div
                className="relative rounded-[calc(2rem-0.375rem)] p-6 h-full flex flex-col justify-between gap-6 shadow-soft"
                style={{
                  background: "var(--surface)",
                  boxShadow: "inset 0 1px 1px rgba(255,255,255,0.4)",
                }}
              >
                <TbArrowUpRight
                  className="absolute top-6 right-6 text-xl text-accent opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
                />
                <div className="space-y-3 pr-6">
                  <span className="text-xs font-bold tracking-[0.15em] uppercase text-accent">
                    {project.tag}
                  </span>
                  <h3 className="text-xl font-bold" style={{ color: "var(--text)" }}>
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-soft)" }}>
                    {project.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-mint text-starbucks text-xs font-semibold px-3 py-1"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Dark-green feature band */}
      <section className="bg-house">
        <div className="px-6 md:px-10 py-28 md:py-32 max-w-4xl mx-auto text-center">
          <span className="inline-block text-gold text-xs font-bold tracking-widest uppercase mb-4">
            Let's build something
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Have a project in mind?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            I'm always open to discussing new ideas, collaborations, or
            opportunities.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <PillButton href="mailto:dachepallisathvik@gmail.com" variant="white" trailing>
              Get in touch
            </PillButton>
            <PillButton href="https://github.com/SathvikDachepalli" target="_blank" variant="outline">
              <SiGithub /> View GitHub
            </PillButton>
          </div>
        </div>
      </section>

      {/* Contact — cream utility zone */}
      <section id="contact" className="px-6 md:px-10 py-24 md:py-28 max-w-4xl mx-auto">
        <span className="block text-xs font-bold tracking-[0.2em] uppercase text-accent mb-6">
          06 · Contact
        </span>
        <h2 className="font-serif italic text-4xl md:text-5xl leading-tight mb-8" style={{ color: "var(--text)" }}>
          Let's talk shop.
        </h2>
        <p className="text-lg leading-relaxed max-w-md mb-8" style={{ color: "var(--text-soft)" }}>
          Open to new roles, collaborations, and interesting problems. The
          fastest way to reach me is email.
        </p>
        <PillButton href="mailto:dachepallisathvik@gmail.com" variant="filled" trailing>
          dachepallisathvik@gmail.com
        </PillButton>
      </section>

      {/* Dark-green footer — mirrors the name band */}
      <footer className="bg-house overflow-hidden pt-16">
        <div className="flex justify-between items-center px-6 md:px-10 pb-5 border-b border-white/10 text-white/60 text-xs font-bold uppercase tracking-[0.2em]">
          <div className="flex gap-8">
            <a href="#projects" className="hover:text-gold transition-colors">
              Work
            </a>
            <a href="#contact" className="hover:text-gold transition-colors">
              Contact
            </a>
          </div>
          <div className="flex gap-8">
            <a
              href="https://github.com/SathvikDachepalli"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sathvik-dachepalli"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <h2
          className="font-sans font-black uppercase leading-[0.85] whitespace-nowrap text-white select-none pl-4 pt-8"
          style={{ letterSpacing: "-0.03em", fontSize: "min(8vw, 7rem)" }}
        >
          Dachepalli Sathvik
        </h2>

        <p className="text-center text-xs text-white/40 py-6">
          © {new Date().getFullYear()} Sathvik Dachepalli. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
