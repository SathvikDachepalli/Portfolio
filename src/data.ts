export const LINKS = {
  email: "dachepallisathvik@gmail.com",
  github: "https://github.com/SathvikDachepalli",
  linkedin: "https://www.linkedin.com/in/sathvik-dachepalli",
  resume: "/resume.pdf",
};

export type Shot = { src: string; alt: string; width: number; height: number };
export type ThemedShot = { dark: string; light: string; alt: string; width: number; height: number };

type ProjectBase = {
  title: string;
  /** Short category line under the title. */
  kind?: string;
  /** What it is. */
  summary: string;
  /** Why it exists. Optional second paragraph. */
  why?: string;
  stack: string[];
  /** Repo or live URL. Leave unset until a real one exists. */
  href?: string;
  hrefLabel?: string;
};

/**
 * Each project picks the composition that suits its material, so the list can be reordered or
 * extended without touching components:
 * - "screens": a themed product screenshot with a second capture layered over it.
 * - "frames": a contact strip of real image frames (datasets, model output).
 * - "notebook": a code-style card for work that has no UI to screenshot.
 */
export type Project =
  | (ProjectBase & { layout: "screens"; primary: ThemedShot; detail?: ThemedShot; mobile?: ThemedShot })
  | (ProjectBase & { layout: "frames"; frames: { src: string; label: string; width: number; height: number }[] })
  | (ProjectBase & { layout: "notebook"; lines: string[] });

// Meetpoint captures come from its own landing page (~/Programming/MultiChatBot/ai-mmo, run locally):
// the demo rooms there render with the product's real room components.
export const PROJECTS: Project[] = [
  {
    layout: "screens",
    title: "Meetpoint",
    kind: "AI / Engineering",
    summary:
      "Group chat rooms where the AI is a participant. It recaps what the room decided, runs the games, and keeps the conversation moving.",
    stack: ["Next.js", "FastAPI", "LangGraph", "Socket.IO"],
    href: "https://github.com/SathvikDachepalli/ai-mmo",
    hrefLabel: "Explore project",
    primary: {
      dark: "/projects/meetpoint/room-dark.webp",
      light: "/projects/meetpoint/room-light.webp",
      alt: "A Meetpoint room: a latecomer asks what the group landed on, and the AI recaps the decision and who proposed it",
      width: 1600,
      height: 996,
    },
    /** Meetpoint's own phone layout of the same room, legible at small widths. */
    mobile: {
      dark: "/projects/meetpoint/room-mobile-dark.webp",
      light: "/projects/meetpoint/room-mobile-light.webp",
      alt: "A Meetpoint room on a phone: a latecomer asks what the group landed on, and the AI recaps the decision",
      width: 780,
      height: 1409,
    },
    detail: {
      dark: "/projects/meetpoint/expressions-dark.webp",
      light: "/projects/meetpoint/expressions-light.webp",
      alt: "Meetpoint's AI replying with a mad expression, above the row of expression sprites it picks from",
      width: 900,
      height: 594,
    },
  },
  // TODO: AI applications (RAG chatbots, PDF summarization, local LLM pipelines). Add each as a
  // { layout: "notebook", ... } entry with a real repo link. In development a slot marks the gap;
  // production renders nothing until a real entry exists.
];

export const ABOUT = {
  heading: "Close to the problem, close to the people.",
  intro:
    "I'm Sathvik, an AI engineer and software developer who works forward-deployed: close to real users, turning complicated technology into something clear, useful, and human.",
  approach:
    "I'm design-minded at two levels. In the LLD, that means types, boundaries and data models that keep a system honest. In the LLM, it means retrieval, model integration, and the words and states people actually see. At Trundl I've shipped that kind of work to real customers on Atlassian products.",
  meta: ["Based in Hyderabad, India", "AI Engineer", "Forward-Deployed Engineering", "Software Developer"],
};

export type SkillGroup = {
  id: string;
  title: string;
  /** Label on the node in the skill map. */
  short: string;
  /** What the category covers. Describes the work, claims no levels or results. */
  summary: string;
  items: string[];
};

export const SKILLS: { intro: string; groups: SkillGroup[] } = {
  intro:
    "Python, TypeScript and React, with LLM integrations and the product engineering around them.",
  groups: [
    {
      id: "web",
      title: "Full-Stack Engineering",
      short: "Full-stack",
      summary: "Typed full-stack applications, from the database schema to the API to the React that renders it. The LLD that keeps an AI feature maintainable.",
      items: ["React", "TypeScript", "Next.js", "Node.js", "APIs", "PostgreSQL"],
    },
    {
      id: "ai",
      title: "AI & LLM Systems",
      short: "AI & LLM",
      summary: "Language and vision models wired into working software, with the retrieval and Python plumbing around them.",
      items: ["LLM applications", "RAG pipelines", "Embeddings", "Computer vision", "Model integration", "Python"],
    },
    {
      id: "design",
      title: "Design & Interfaces",
      short: "Interface",
      summary: "Interfaces that stay accessible and consistent because they are built from shared parts, and the words and states that tell people what the system is doing.",
      items: ["Low-level design", "Accessibility", "Interaction design", "Design systems"],
    },
    {
      id: "devops",
      title: "Tools & DevOps",
      short: "DevOps",
      // Git and Docker are listed under Tools on the resume.
      summary: "Version control, containers and the path from a working branch to a running deployment.",
      items: ["Git", "Docker", "Infrastructure", "Deployment"],
    },
  ],
};

export const PROCESS = {
  heading: "How I work, close to users.",
  intro: "Forward-deployed means working next to the people who use the thing. Here's how that usually goes.",
  stages: [
    { title: "Explore", body: "Sit with the users and the problem before choosing a model or a stack.", note: "problem space" },
    { title: "Build", body: "Ship a working version early, with the types and boundaries right.", note: "first version" },
    { title: "Iterate", body: "Put it in front of real users, learn what breaks, and tighten it.", note: "feedback loop" },
  ],
};

/*
 * Stand-in photography for the interests: CC0 photos chosen to match each topic, self-hosted.
 * Swap any of them for a personal photo by replacing the file and the alt text.
 * gaming: rawpixel.com/image/5908241 · bikes: stocksnap.io/photo/vintage-motorbike-H7ULFKICLW
 * cafes: stocksnap.io/photo/coffee-cafe-UY7IYN9SMB · hyderabad: rawpixel.com/image/3296519
 */
export const INTERESTS: { title: string; caption: string; image: Shot; focus?: string }[] = [
  {
    title: "Gaming",
    caption: "Unwinding with a good single-player story.",
    image: { src: "/interests/gaming.webp", alt: "A dark game controller resting on a leather surface", width: 1024, height: 683 },
    focus: "30% 50%",
  },
  {
    title: "Bikes",
    caption: "Exploring roads on two wheels.",
    image: { src: "/interests/bikes.webp", alt: "A vintage motorbike parked on a gravel path lined with plants", width: 760, height: 1162 },
  },
  {
    title: "Cafes",
    caption: "Good coffee, better thinking.",
    image: { src: "/interests/cafes.webp", alt: "A latte with leaf art in a black cup on a dark table", width: 960, height: 1438 },
    focus: "50% 62%",
  },
  {
    title: "Hyderabad",
    caption: "Home base.",
    image: { src: "/interests/hyderabad.webp", alt: "The Charminar in Hyderabad, seen from below against a cloudy sky", width: 1024, height: 683 },
    focus: "62% 50%",
  },
];

export const EXPERIENCE = {
  company: "Trundl",
  logo: { src: "/logos/trundl.svg", width: 127, height: 23 },
  role: "Software Developer, Products",
  period: "2023 - Present",
  summary: "Building Atlassian apps across Data Center, Connect and Forge.",
  // Both figures come from the resume.
  metrics: [
    { value: "20-30%", label: "less compute time in SARJ's assignment engine" },
    { value: "~25%", label: "faster load times on redesigned dashboards" },
  ],
  points: [
    "Engineered SARJ on Data Center (Java), Atlassian Connect (Node.js, PostgreSQL) and Forge (TypeScript, tRPC, Drizzle, MySQL).",
    "Built SPM on the T3 stack, improving workflow stability and data accuracy.",
    "Refactored performance bottlenecks and ran end-to-end testing to cut post-release issues.",
  ],
};

export const EDUCATION = {
  degree: "B.Tech, Computer Science and Engineering",
  school: "Sreyas Institute of Engineering & Technology",
  period: "2019 - 2023",
};

export const CERTIFICATIONS = [
  "Atlassian ACP-620, Managing Jira Projects for Cloud",
  "NPTEL, Python for Data Science & ML",
];
