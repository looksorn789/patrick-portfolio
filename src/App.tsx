import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import portrait from "./assets/patrick.jpg";
import courseHubAbout from "./assets/coursehub/about.png";
import courseHubChannel from "./assets/coursehub/channel.png";
import courseHubChatPopup from "./assets/coursehub/chat-popup.png";
import courseHubExplore from "./assets/coursehub/explore.png";
import courseHubFeed from "./assets/coursehub/home-feed.png";
import courseHubLanding from "./assets/coursehub/landing.png";
import courseHubMessages from "./assets/coursehub/messages.png";
import courseHubMessagesPopup from "./assets/coursehub/messages-popup.png";
import courseHubProfile from "./assets/coursehub/profile.png";
import tabliChat from "./assets/tabli/admin-chat.png";
import tabliPortal from "./assets/tabli/client-portal.png";
import tabliLanding from "./assets/tabli/landing.png";
import tabliWebsite from "./assets/tabli/my-website.png";
import tabliPortfolio from "./assets/tabli/portfolio.png";
import tabliPricing from "./assets/tabli/pricing.png";
import tabliSignUp from "./assets/tabli/sign-up.png";

type IconName =
  | "home"
  | "user"
  | "orbit"
  | "spark"
  | "grid"
  | "message"
  | "arrow"
  | "code"
  | "external"
  | "github"
  | "linkedin"
  | "mail"
  | "close"
  | "check";

const iconPaths: Record<IconName, React.ReactNode> = {
  home: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v10h14V10M9 20v-6h6v6" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  orbit: (
    <>
      <circle cx="12" cy="12" r="2.5" />
      <ellipse cx="12" cy="12" rx="9" ry="4.5" />
      <path d="M6.2 5.1c2.8-2.8 6.3-3.8 8-2.1 1.8 1.7.8 5.2-2 8-2.8 2.9-6.4 3.8-8.1 2.1" />
    </>
  ),
  spark: (
    <>
      <path d="m12 2 1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6L12 2Z" />
      <path d="m19 17 .7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7L19 17Z" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  message: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />,
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  code: (
    <>
      <path d="m9 18-6-6 6-6M15 6l6 6-6 6" />
    </>
  ),
  external: (
    <>
      <path d="M15 3h6v6M10 14 21 3" />
      <path d="M18 13v7H4V6h7" />
    </>
  ),
  github: (
    <path d="M15 22v-4c.1-1-.4-2-1-2.5 3 0 6-1.5 6-6.5a5 5 0 0 0-1.3-3.5A4.6 4.6 0 0 0 18.6 2S17.5 1.7 15 3.3a12 12 0 0 0-6 0C6.5 1.7 5.4 2 5.4 2a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 4 9c0 5 3 6.5 6 6.5-.5.4-.8 1-.9 1.6-.1.6-.1 1.3-.1 1.9v3" />
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v2" />
      <path d="M2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m5 12 4 4L19 6" />,
};

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

const navItems: { id: string; label: string; icon: IconName }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "user" },
  { id: "experience", label: "Experience", icon: "orbit" },
  { id: "projects", label: "Projects", icon: "grid" },
  { id: "skills", label: "Skills", icon: "spark" },
  { id: "contact", label: "Contact", icon: "message" },
];

const contact = {
  name: "Patrick Bootchot",
  email: "pbootchot2002@gmail.com",
  phone: "(323) 703-9533",
  phoneHref: "tel:+13237039533",
  github: "https://github.com/looksorn789",
  linkedin: "https://www.linkedin.com/in/pornthep-bootchot-35401225b/",
  location: "Bellflower, California",
};

const resumeUrl = `${import.meta.env.BASE_URL}Patrick_Bootchot_Resume.pdf`;

const heroStats = [
  { value: "650+", label: "Commits shipped at Office Dojo" },
  { value: "7,800+", label: "Automated tests maintained" },
  { value: "5", label: "Codebases contributed to" },
  { value: "B.S.", label: "Computer Science, CSULB" },
];

const experiences = [
  {
    period: "SEP 2026 — PRESENT",
    role: "Head Software Developer",
    company: "OFFICE DOJO CRM SYSTEMS · LOS ANGELES, CA · ON-SITE",
    points: [
      "Own development and production support for a real estate CRM, with a client portal that is fully responsive on every screen size.",
      "Built the full sales pipeline, from lead to booked appointment to paying subscriber, with Stripe payments closing deals automatically.",
      "Ship to AWS through GitHub Actions CI/CD, backed by 7,800+ automated tests.",
      "Built business-card lead capture that uses Amazon Textract to turn scanned cards into CRM leads.",
    ],
    feature: {
      title: "Sunny AI",
      label: "LEAD PROJECT",
      intro:
        "Rebuilt the CRM's read-only chat assistant into Sunny, an AI agent that does real work for real estate agents by chat or live voice.",
      stats: [
        { value: "95", label: "CRM tools it can use" },
        { value: "840+", label: "Automated tests" },
        { value: "600+", label: "Questions in its answer test" },
      ],
      items: [
        {
          title: "Does the work",
          text: "Handles contacts, leads, deals, showings, property searches, newsletters, and e-signature documents from a plain request.",
        },
        {
          title: "Live voice",
          text: "Holds real-time conversations over WebSockets. Users can interrupt mid-sentence, and canceled requests never run.",
        },
        {
          title: "Shows you on screen",
          text: "Moves a cursor through the real CRM to complete tasks, and teaches spoken, step-by-step lessons in a practice mode that saves nothing.",
        },
        {
          title: "Keeps people in control",
          text: "Prepares emails, messages, and signature requests, but only sends them when the user chooses to. Most confirmed changes can be undone.",
        },
        {
          title: "Respects permissions",
          text: "Checks every tool call against the user's own access and plan. Identity comes from the login, never from the AI.",
        },
        {
          title: "Tested answers",
          text: "Answers from a library of 290+ help entries. The test suite fails if fewer than 98% of its questions find the right one.",
        },
        {
          title: "One assistant, four places",
          text: "Runs in the CRM, the client portal, the marketing website, and open house check-in, where it fills in the form by voice.",
        },
        {
          title: "Built for production",
          text: "Tracks usage per account, applies limits, retries failed AI calls, and falls back to a backup voice when needed.",
        },
      ],
    },
    tech: ["React", "Node.js", "Express", "MySQL", "Redis", "AI Agents", "Tool Calling", "Realtime Voice", "Socket.IO", "Stripe", "AWS", "GitHub Actions", "Jest", "Vitest"],
  },
  {
    period: "DEC 2026 — PRESENT",
    role: "Founder & Full Stack Developer",
    company: "TABLI · STARTUP",
    points: [
      "Founded a web design studio that designs, builds, hosts, and maintains custom websites for small businesses.",
      "Built a client portal where customers follow their website's progress, share files, chat, open support tickets, and manage their plan.",
      "Developed an admin dashboard for leads, clients, support, and billing, with invoices created through the Wave API.",
      "Secured accounts with Amazon Cognito, Google sign-in, and short-lived JWT sessions with one-time refresh tokens.",
      "Defined the serverless AWS infrastructure as code with SAM: Lambda, API Gateway, DynamoDB, S3, CloudFront, and SES.",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "AWS Lambda", "DynamoDB", "AWS Cognito", "S3", "CloudFront", "AWS SAM"],
  },
  {
    period: "AUG 2024 — NOV 2024 · REVIVED NOV 2026",
    role: "Full Stack Developer",
    company: "COURSEHUB · TEAM PROJECT · CSULB",
    points: [
      "Built a full-stack platform where students manage courses, share resources, and collaborate.",
      "Secured sign-in with Supabase and JWT sessions that expire after 30 minutes of inactivity.",
      "Developed REST APIs for posts, comments, profiles, friendships, and messaging on Flask and MongoDB.",
      "Revived the project on my own in 2026, making it mobile-responsive and adding a personalized home feed and global search.",
      "Built real-time chat with Socket.IO, including typing indicators, unread badges, and posts shared inside messages.",
      "Sped up the app with MongoDB indexes, single-query post loading, and caching on both the server and client.",
      "Tightened permissions so only owners can edit channels, only authors can change post photos, and only recipients can answer friend requests.",
    ],
    tech: ["React", "Tailwind CSS", "Flask", "Socket.IO", "MongoDB", "Supabase Auth", "Supabase Storage", "JWT"],
  },
  {
    period: "JUL 2026 — PRESENT",
    role: "Full Stack Developer",
    company: "INTERVIEWPREPAI · PERSONAL PROJECT · IN PROGRESS",
    points: [
      "Building an interview prep platform with resume analysis, coding practice, and AI mock interviews.",
      "Developing the ASP.NET Core API with AWS Cognito sign-in and S3 resume storage.",
      "Designed a normalized PostgreSQL schema and documented the full architecture.",
    ],
    tech: ["React", "ASP.NET Core", "C#", "PostgreSQL", "AWS Cognito", "S3", "Docker"],
  },
];

const skillGroups = [
  {
    title: "Languages",
    code: "01",
    items: [
      [
        "JavaScript",
        "My primary language at Office Dojo, used across React frontends and Node.js/Express services and tested with Jest and Vitest.",
        "PROFESSIONAL",
      ],
      [
        "Python",
        "Flask services for Office Dojo's lead capture app and pay portal, the CourseHub API, and a socket-based distributed chat system.",
        "PROFESSIONAL + PROJECTS",
      ],
      [
        "C#",
        "ASP.NET Core Web APIs for InterviewPrepAI and Unity gameplay systems.",
        "PROJECTS",
      ],
      [
        "SQL",
        "Schema design, versioned migrations, and production queries in MySQL and PostgreSQL, including read-only audit queries for billing data.",
        "PROFESSIONAL",
      ],
      [
        "HTML & CSS",
        "Semantic, responsive layouts with Tailwind CSS and Sass, including a full mobile pass on Office Dojo's client portal.",
        "PROFESSIONAL",
      ],
    ],
  },
  {
    title: "Frameworks",
    code: "02",
    items: [
      [
        "React",
        "Used daily at Office Dojo for the CRM and client portal (Redux Toolkit, TanStack Query, Zustand, React Hook Form) and in every personal project.",
        "PROFESSIONAL",
      ],
      [
        "Node.js & Express",
        "REST APIs for the Office Dojo CRM with Sequelize, Socket.IO, BullMQ job queues, request validation, rate limiting, and Sentry monitoring.",
        "PROFESSIONAL",
      ],
      [
        "ASP.NET Core",
        "Web API backend for InterviewPrepAI with JWT authentication through AWS Cognito and a normalized PostgreSQL schema.",
        "PROJECTS",
      ],
      [
        "Flask",
        "Office Dojo's business-card lead capture app and pay portal backend, plus CourseHub's API with Supabase auth and JWT sessions.",
        "PROFESSIONAL + PROJECTS",
      ],
      [
        "Next.js",
        "Server-rendered React applications built with TypeScript and Tailwind CSS.",
        "TOOLKIT",
      ],
    ],
  },
  {
    title: "Cloud & DevOps",
    code: "03",
    items: [
      [
        "AWS",
        "EC2, S3, CloudFront, and Parameter Store for the CRM; Textract, DynamoDB, and SES for lead capture; Cognito and S3 for InterviewPrepAI.",
        "PROFESSIONAL",
      ],
      [
        "GitHub Actions",
        "CI/CD pipelines with automated tests, sharded Jest runs, database migrations, automatic staging deploys, and gated production releases.",
        "PROFESSIONAL",
      ],
      [
        "Testing",
        "Jest, Vitest, Supertest, and Testing Library. I extend Office Dojo's 7,800+ test suite with every change I ship.",
        "PROFESSIONAL",
      ],
      [
        "Docker",
        "Containerized development and deployment environments for InterviewPrepAI.",
        "PROJECTS",
      ],
    ],
  },
  {
    title: "Data & Integrations",
    code: "04",
    items: [
      [
        "MySQL",
        "The production database for the Office Dojo CRM, managed with Sequelize models and versioned migrations.",
        "PROFESSIONAL",
      ],
      [
        "PostgreSQL",
        "A normalized relational schema for InterviewPrepAI's users, interview sessions, and resume data.",
        "PROJECTS",
      ],
      [
        "Redis",
        "Caching, rate limiting, BullMQ job queues, and the Socket.IO adapter for real-time CRM features.",
        "PROFESSIONAL",
      ],
      [
        "MongoDB",
        "Document storage for CourseHub user profiles, friendships, and messaging.",
        "PROJECTS",
      ],
      [
        "Stripe & Payments",
        "Subscription billing, trials, and webhooks. Appointments close automatically when Stripe confirms payment, alongside Authorize.Net card processing.",
        "PROFESSIONAL",
      ],
    ],
  },
];

const projects = [
  // TODO(Tabli): placeholder. Fill in description, role, tech, and features.
  // Worth mentioning: it already earns revenue from client work.
  {
    name: "TABLI",
    kicker: "Web design startup",
    description:
      "A startup I founded that creates websites for clients. More details coming soon.",
    role: "Startup · Founder",
    tech: [],
    features: [],
    github: "https://github.com/looksorn789/Tabli",
    demo: "",
    live: "https://tabli.website",
    images: [
      { src: tabliLanding, alt: "Tabli landing page" },
      { src: tabliPortfolio, alt: "Tabli portfolio section with recent work" },
      { src: tabliPricing, alt: "Tabli pricing plans" },
      { src: tabliSignUp, alt: "Tabli client sign-up page" },
      { src: tabliPortal, alt: "Tabli client portal overview with website progress" },
      { src: tabliWebsite, alt: "Tabli client portal website page with a live preview" },
      { src: tabliChat, alt: "Tabli admin chat with a customer" },
    ],
    color: "#ffe27a",
    pos: ["6%", "10%"],
  },
  {
    name: "COURSEHUB",
    kicker: "Academic platform",
    description:
      "A full-stack academic platform that lets students manage courses, share resources, and collaborate with classmates. It began as a team project in 2024, and I revived it on my own in 2026 with new features and a faster, mobile-friendly interface.",
    role: "Team project, revived solo",
    tech: ["React", "Tailwind CSS", "Flask", "Socket.IO", "MongoDB", "Supabase", "JWT"],
    features: [
      "Supabase auth with 30-minute inactivity expiry",
      "Real-time chat with typing indicators",
      "Personalized home feed",
      "Search for people, channels & posts",
      "Course channels with pins & suggestions",
      "Posts with photos, tags & reactions",
    ],
    github: "https://github.com/looksorn789/CourseHub",
    demo: "https://youtu.be/SAqRzDYyfaU",
    live: "https://coursehub.blog",
    images: [
      { src: courseHubLanding, alt: "CourseHub landing page" },
      { src: courseHubAbout, alt: "CourseHub about page" },
      { src: courseHubFeed, alt: "CourseHub home feed" },
      { src: courseHubProfile, alt: "CourseHub student profile" },
      { src: courseHubChannel, alt: "CourseHub study group channel" },
      { src: courseHubExplore, alt: "CourseHub explore channels page" },
      { src: courseHubChatPopup, alt: "CourseHub chat popup with a shared post" },
      { src: courseHubMessagesPopup, alt: "CourseHub messages popup" },
      { src: courseHubMessages, alt: "CourseHub full-page messages" },
    ],
    color: "#75e6ff",
    pos: ["44%", "5%"],
  },
  {
    name: "INTERVIEWPREPAI",
    kicker: "AI interview prep",
    description:
      "A scalable full-stack interview preparation platform, currently in progress. A React frontend and an ASP.NET Core Web API power resume analysis, coding practice, and AI-powered mock interviews.",
    role: "Personal project · In progress",
    tech: ["React", "ASP.NET Core", "C#", "PostgreSQL", "AWS Cognito", "S3", "Docker"],
    features: [
      "AI-powered mock interviews",
      "Resume analysis with S3 storage",
      "Coding practice",
      "AWS Cognito + JWT authentication",
      "Normalized PostgreSQL schema",
      "Documented API architecture",
    ],
    github: "https://github.com/looksorn789/InterviewPrepAi",
    demo: "",
    color: "#7c82ff",
    pos: ["72%", "24%"],
  },
  {
    name: "DISTRIBUTED CHAT",
    kicker: "Real-time messaging",
    description:
      "A distributed communication system where users can join chat rooms and communicate in real time using sockets.",
    role: "Team project",
    tech: ["Python", "Socket Programming"],
    features: ["Join chat rooms", "Broadcast messages", "Connected client list", "Stop server/client"],
    github: "https://github.com/MNRainDrop/CECS-327-Project1",
    demo: "",
    color: "#ffbd6d",
    pos: ["16%", "48%"],
  },
  {
    name: "MY DAILY JOURNAL",
    kicker: "Personal journaling",
    description:
      "A personal journaling web application focused on organization and self-expression.",
    role: "Personal project",
    tech: ["React", "CSS"],
    features: ["Journal entries", "Mood board", "Calendar", "Dark mode", "Authentication"],
    github: "https://github.com/looksorn789/My-Daily-Journal",
    demo: "https://looksorn789.github.io/My-Daily-Journal/",
    color: "#ff8fc7",
    pos: ["50%", "44%"],
  },
  {
    name: "KEYS TO THE KINGDOM",
    kicker: "Unity adventure game",
    description:
      "A Unity adventure game featuring combat, inventory management, and puzzle solving.",
    role: "Team project",
    tech: ["Unity", "C#"],
    features: ["Combat", "Dialogue", "Inventory", "Doors & keys"],
    github: "https://github.com/zsanchez6/KeysToTheKingdom",
    demo: "https://youtu.be/e6bru3lDydA",
    color: "#8dffb8",
    pos: ["68%", "70%"],
  },
];

function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const halo = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(pointer: coarse)").matches) return;
    const move = (e: MouseEvent) => {
      // Hides the system cursor (see index.css), only once ours is following the mouse.
      document.documentElement.classList.add("custom-cursor");
      dot.current?.style.setProperty("transform", `translate3d(${e.clientX}px,${e.clientY}px,0)`);
      halo.current?.animate(
        { transform: `translate3d(${e.clientX}px,${e.clientY}px,0)` },
        { duration: 500, fill: "forwards" },
      );
    };
    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, []);
  return (
    <>
      <div ref={halo} className="cursor-halo" />
      <div ref={dot} className="cursor-dot" />
    </>
  );
}

// The code behind the hero. Each line is a list of [token type, text]; types are the .tok-* colors in index.css.
const heroCode: [string, string][][] = [
  [["key", "import"], ["", " { react, node, aws } "], ["key", "from"], ["str", ' "./stack"'], ["", ";"]],
  [],
  [["com", "// from the first click to the database"]],
  [["key", "const"], ["name", " engineer"], ["", " = {"]],
  [["prop", "  name"], ["", ": "], ["str", '"Patrick Bootchot"'], ["", ","]],
  [["prop", "  role"], ["", ": "], ["str", '"Full Stack Engineer"'], ["", ","]],
  [["prop", "  frontend"], ["", ": ["], ["str", '"React"'], ["", ", "], ["str", '"Tailwind CSS"'], ["", "],"]],
  [["prop", "  backend"], ["", ": ["], ["str", '"Node.js"'], ["", ", "], ["str", '"ASP.NET Core"'], ["", "],"]],
  [["prop", "  data"], ["", ": ["], ["str", '"MySQL"'], ["", ", "], ["str", '"PostgreSQL"'], ["", ", "], ["str", '"Redis"'], ["", "],"]],
  [["", "};"]],
  [],
  [["key", "export async function"], ["name", " ship"], ["", "(feature) {"]],
  [["key", "  const"], ["", " build = "], ["key", "await"], ["name", " design"], ["", "(feature);"]],
  [["key", "  await"], ["name", " test"], ["", "(build);"]],
  [["key", "  await"], ["name", " deploy"], ["", "(build, aws);"]],
  [["key", "  return"], ["name", " support"], ["", "(build);"]],
  [["", "}"]],
];

function HeroCode() {
  return (
    <div className="hero-code" aria-hidden="true">
      <div className="hero-code-bar">
        <i />
        <i />
        <i />
        <span>engineer.ts</span>
      </div>
      <pre>
        {heroCode.map((line, i) => (
          <div key={i}>
            <b>{i + 1}</b>
            {line.map(([type, text], j) => (
              <span key={j} className={type && `tok-${type}`}>
                {text}
              </span>
            ))}
            {i === heroCode.length - 1 && <i className="hero-caret" />}
          </div>
        ))}
      </pre>
    </div>
  );
}

function SectionTitle({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="section-heading reveal">
      <div className="eyebrow">
        <span />
        {eyebrow}
      </div>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [activeSkill, setActiveSkill] = useState<[number, number]>([1, 0]);
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [sent, setSent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const stars = useMemo(
    () =>
      Array.from({ length: 54 }, (_, i) => ({
        left: `${(i * 47) % 100}%`,
        top: `${(i * 83) % 100}%`,
        delay: `${(i % 8) * 0.42}s`,
        size: `${1 + (i % 3)}px`,
      })),
    [],
  );

  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id));
      },
      { rootMargin: "-35% 0px -55%" },
    );
    sections.forEach((section) => observer.observe(section));
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
    return () => {
      observer.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeProject]);

  const project = activeProject !== null ? projects[activeProject] : null;
  const images = project?.images ?? [];

  const openProject = (i: number) => {
    setActiveImage(0);
    setActiveProject(i);
  };
  const stepImage = (step: number) =>
    setActiveImage((current) => (current + step + images.length) % images.length);

  useEffect(() => {
    if (activeProject === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
      if (images.length > 1 && e.key === "ArrowLeft") stepImage(-1);
      if (images.length > 1 && e.key === "ArrowRight") stepImage(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProject, images.length]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const body = [
      String(data.get("message") ?? ""),
      "",
      `— ${name}`,
      String(data.get("email") ?? ""),
      String(data.get("phone") ?? ""),
    ]
      .filter((line, i) => i < 3 || line)
      .join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      `Portfolio inquiry from ${name}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
    e.currentTarget.reset();
    window.setTimeout(() => setSent(false), 5000);
  };

  const selectedSkill = skillGroups[activeSkill[0]].items[activeSkill[1]];

  return (
    <main>
      <Cursor />
      <div className="stars" aria-hidden="true">
        {stars.map((s, i) => (
          <i
            key={i}
            style={{
              left: s.left,
              top: s.top,
              animationDelay: s.delay,
              width: s.size,
              height: s.size,
            }}
          />
        ))}
      </div>

      <header className="topbar">
        <button className="monogram" onClick={() => scrollTo("home")} aria-label="Back to home">
          PB<span>.</span>
        </button>
        <div className="availability">
          <i /> OPEN TO NEW OPPORTUNITIES <span>/ LOS ANGELES · REMOTE</span>
        </div>
        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
        </button>
      </header>

      <nav className={`cosmic-nav ${menuOpen ? "open" : ""}`} aria-label="Primary navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={activeSection === item.id ? "active" : ""}
            onClick={() => scrollTo(item.id)}
            aria-label={item.label}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <section id="home" className="hero">
        <div className="hero-glow" />
        <HeroCode />
        <div className="hero-copy">
          <div className="eyebrow">
            <span />
            FULLSTACK DEVELOPER · LOS ANGELES, CA
          </div>
          <h1>
            FULL <em>STACK</em>
            <br />
            ENGINEER.
          </h1>
          <div className="hero-meta">
            <div>
              <strong>PATRICK BOOTCHOT</strong>
              <span>HEAD SOFTWARE DEVELOPER @ OFFICE DOJO</span>
            </div>
            <p>
              I design, ship, and support full-stack web applications, from React interfaces to
              Node.js and ASP.NET Core APIs, payment systems, and AWS deployments.
            </p>
          </div>
          <div className="hero-actions">
            <button className="button primary" onClick={() => scrollTo("experience")}>
              VIEW EXPERIENCE <Icon name="arrow" />
            </button>
            <a className="button ghost" href={resumeUrl} target="_blank" rel="noreferrer">
              VIEW RESUME <Icon name="external" />
            </a>
          </div>
          <dl className="hero-stats">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="scroll-mark">
          <span>SCROLL</span>
          <i />
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="section-number">01 / ABOUT</div>
        <div className="about-layout">
          <div className="portrait-world reveal">
            <div className="portrait-orbit orbit-one">
              <span>CURIOUS</span>
            </div>
            <div className="portrait-orbit orbit-two">
              <span>BUILDER</span>
            </div>
            <div className="portrait-frame">
              <img src={portrait} alt="Patrick Bootchot, full-stack developer" />
              <div className="portrait-shade" />
            </div>
            <span className="orbit-label label-one">PROBLEM SOLVER</span>
            <span className="orbit-label label-two">LIFELONG LEARNER</span>
            <span className="orbit-label label-three">33° 53′ N</span>
          </div>
          <div className="about-copy">
            <SectionTitle eyebrow="ABOUT ME" title="PATRICK BOOTCHOT" />
            <p className="about-lead reveal">
              I build dependable software for <em>real businesses and real users.</em>
            </p>
            <div className="bio-grid reveal">
              <p>
                I'm Patrick (Pornthep) Bootchot, the Head Software Developer at Office Dojo in Los
                Angeles. I own day-to-day development and production support for a real estate CRM
                and subscription platform, shipping features across a React frontend, Node.js and
                Express APIs, MySQL and Redis, Stripe billing, and AWS infrastructure.
              </p>
              <p>
                I hold a B.S. in Computer Science from California State University, Long Beach.
                Outside of work, I'm building InterviewPrepAI, an AI-powered interview preparation
                platform built with React, ASP.NET Core, and PostgreSQL. I care about clean
                architecture, thorough testing, and code the next developer can easily maintain.
                I'm open to new opportunities, whether full-time, part-time, contract, or freelance.
              </p>
            </div>
            <div className="fact-row reveal">
              <div>
                <small>CURRENTLY</small>
                <strong>Head Software Developer</strong>
                <span>Office Dojo · Los Angeles</span>
              </div>
              <div>
                <small>BASED IN</small>
                <strong>Bellflower, CA</strong>
                <span>Southern California</span>
              </div>
              <div>
                <small>EDUCATION</small>
                <strong>B.S. Computer Science</strong>
                <span>CSULB</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section experience-section">
        <div className="section-number">02 / EXPERIENCE</div>
        <SectionTitle
          eyebrow="WORK EXPERIENCE"
          title="EXPERIENCE"
          copy="Professional roles and major builds."
        />
        <div className="timeline">
          <div className="trajectory" />
          {experiences.map((exp, i) => (
            <article className="experience-card reveal" key={exp.company}>
              <div className="mission-node">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <i />
              </div>
              <div className="exp-period">{exp.period}</div>
              <div className="exp-main">
                <h3>{exp.role}</h3>
                <h4>{exp.company}</h4>
                <ul className="exp-points">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {exp.feature && (
                  <section className="exp-feature" aria-label={exp.feature.title}>
                    <span className="exp-feature-label">{exp.feature.label}</span>
                    <h5>{exp.feature.title}</h5>
                    <p className="exp-feature-intro">{exp.feature.intro}</p>
                    <dl className="exp-feature-stats">
                      {exp.feature.stats.map((s) => (
                        <div key={s.label}>
                          <dt>{s.label}</dt>
                          <dd>{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="exp-feature-grid">
                      {exp.feature.items.map((item) => (
                        <div key={item.title}>
                          <h6>{item.title}</h6>
                          <p>{item.text}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
                <div className="tags">
                  {exp.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <div className="section-number">03 / PROJECTS</div>
        <SectionTitle
          eyebrow="SELECTED PROJECTS"
          title="SELECTED WORK"
          copy="Personal and team builds outside of my day job. Select a project to see its tech stack, key features, and source code."
        />
        <p className="star-prompt reveal">
          <Icon name="spark" />
          <span>Click on the stars</span>
          <Icon name="spark" />
        </p>
        <div className="galaxy reveal">
          <svg
            className="constellation-lines"
            viewBox="0 0 1000 530"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M72 64 452 38 732 138 692 382 512 245 172 266 72 64" />
            <path d="m452 38 60 207" />
          </svg>
          {projects.map((project, i) => (
            <button
              className="project-star"
              key={project.name}
              style={
                {
                  left: project.pos[0],
                  top: project.pos[1],
                  "--star-color": project.color,
                } as React.CSSProperties
              }
              onClick={() => openProject(i)}
            >
              <span className="star-core">
                <i />
              </span>
              <b>{String(i + 1).padStart(2, "0")}</b>
              <strong>{project.name}</strong>
              <small>{project.kicker}</small>
            </button>
          ))}
          <div className="galaxy-caption">
            SELECT A PROJECT FOR DETAILS{" "}
            <span>{String(projects.length).padStart(2, "0")} PROJECTS</span>
          </div>
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <div className="section-number">04 / SKILLS</div>
        <SectionTitle
          eyebrow="TECHNICAL SKILLS"
          title="TECHNICAL TOOLKIT"
          copy="The languages, frameworks, and infrastructure I use to design, ship, and run production software. Select a technology to see where I've used it."
        />
        <div className="skills-layout reveal">
          <div className="skill-tabs">
            {skillGroups.map((group, gi) => (
              <button
                key={group.title}
                className={activeSkill[0] === gi ? "active" : ""}
                aria-pressed={activeSkill[0] === gi}
                onClick={() => setActiveSkill([gi, 0])}
              >
                {group.title}
              </button>
            ))}
          </div>
          <div className="skill-list">
            {skillGroups[activeSkill[0]].items.map((item, ii) => {
              const active = activeSkill[1] === ii;
              return (
                <div className={`skill-row ${active ? "active" : ""}`} key={item[0]}>
                  <button aria-pressed={active} onClick={() => setActiveSkill([activeSkill[0], ii])}>
                    <i />
                    <span>{item[0]}</span>
                    <Icon name="arrow" size={22} />
                  </button>
                  {/* Small screens show the details here instead of in the side panel. */}
                  {active && <p>{item[1]}</p>}
                </div>
              );
            })}
          </div>
          <aside className="skill-detail" key={selectedSkill[0]}>
            <div className="skill-visual">
              <span />
              <i />
              <b />
            </div>
            <h3>{selectedSkill[0]}</h3>
            <p>{selectedSkill[1]}</p>
            <div className="detail-signal">
              <span /> {selectedSkill[2]} EXPERIENCE
            </div>
          </aside>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="contact-halo" />
        <div className="section-number">05 / CONTACT</div>
        <div className="contact-layout">
          <div className="contact-copy">
            <SectionTitle eyebrow="GET IN TOUCH" title="LET'S WORK TOGETHER." />
            <p className="reveal">
              I'm open to new opportunities of all kinds. If you have a role, a project, or just
              want to talk, I'd love to hear from you. I'm happy to connect with recruiters, hiring
              managers, founders, and teams of any size.
            </p>
            <div className="opportunity-list reveal">
              {[
                "Full-time, part-time & internship roles",
                "Contract & freelance work",
                "On-site, hybrid, or remote",
              ].map((item) => (
                <span key={item}>
                  <i />
                  {item}
                </span>
              ))}
            </div>
            <a className="direct-email reveal" href={`mailto:${contact.email}`}>
              <small>EMAIL</small>
              <strong>{contact.email}</strong>
              <Icon name="arrow" />
            </a>
            <a className="direct-email reveal" href={contact.phoneHref}>
              <small>PHONE · {contact.location.toUpperCase()}</small>
              <strong>{contact.phone}</strong>
              <Icon name="arrow" />
            </a>
            <a className="direct-email reveal" href={resumeUrl} target="_blank" rel="noreferrer">
              <small>RESUME · PDF</small>
              <strong>View my resume</strong>
              <Icon name="external" />
            </a>
          </div>
          <form className="contact-form reveal" onSubmit={submit}>
            <div className="form-top">
              <span>SEND A MESSAGE</span>
              <small>OPENS IN YOUR EMAIL APP</small>
            </div>
            <label>
              <span>FULL NAME</span>
              <input name="name" required placeholder="Your name" autoComplete="name" />
            </label>
            <div className="field-row">
              <label>
                <span>EMAIL ADDRESS</span>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  autoComplete="email"
                />
              </label>
              <label>
                <span>PHONE NUMBER</span>
                <input name="phone" type="tel" placeholder="+1 555 000 0000" autoComplete="tel" />
              </label>
            </div>
            <label>
              <span>MESSAGE</span>
              <textarea
                name="message"
                required
                minLength={10}
                rows={5}
                placeholder="Tell me about the role or project..."
              />
            </label>
            <button className="button primary submit-button" type="submit">
              {sent ? (
                <>
                  <Icon name="check" /> EMAIL DRAFT OPENED
                </>
              ) : (
                <>
                  SEND MESSAGE <Icon name="arrow" />
                </>
              )}
            </button>
            {sent && (
              <p className="success" role="status">
                Your email app should open with your message ready to send. If it didn't, email me
                directly at {contact.email}.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer>
        <div className="monogram">
          PB<span>.</span>
        </div>
        <p>
          DESIGNED & BUILT IN LOS ANGELES
          <br />
          <span>© 2026 PATRICK BOOTCHOT</span>
        </p>
        <div className="socials">
          <a href={`mailto:${contact.email}`} aria-label="Email">
            <Icon name="mail" />
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Icon name="linkedin" />
          </a>
          <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Icon name="github" />
          </a>
        </div>
        <button onClick={() => scrollTo("home")}>BACK TO TOP ↑</button>
      </footer>

      {activeProject !== null && project && (
        <div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
          onMouseDown={(e) => e.currentTarget === e.target && setActiveProject(null)}
        >
          <div className="modal-shell">
            <button
              className="modal-close"
              onClick={() => setActiveProject(null)}
              aria-label="Close project"
            >
              <Icon name="close" />
            </button>
            <div
              className="project-preview"
              style={{ "--project-color": project.color } as React.CSSProperties}
            >
              {images.length > 0 ? (
                <div className="gallery-frame">
                  <img
                    className="gallery-backdrop"
                    src={images[activeImage].src}
                    alt=""
                    aria-hidden="true"
                  />
                  <img
                    key={images[activeImage].src}
                    className="gallery-image"
                    src={images[activeImage].src}
                    alt={images[activeImage].alt}
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        className="gallery-arrow prev"
                        onClick={() => stepImage(-1)}
                        aria-label="Previous image"
                      >
                        <Icon name="arrow" />
                      </button>
                      <button
                        className="gallery-arrow next"
                        onClick={() => stepImage(1)}
                        aria-label="Next image"
                      >
                        <Icon name="arrow" />
                      </button>
                      <div className="gallery-count" aria-live="polite">
                        {activeImage + 1} / {images.length}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <>
                  <div className="mock-browser">
                    <span />
                    <span />
                    <span />
                    <div className="mock-nav" />
                    <div className="mock-title" />
                    <div className="mock-grid">
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                  <div className="preview-orb" />
                </>
              )}
            </div>
            <div className="modal-copy">
              <small>
                {project.kicker} / 0{activeProject + 1}
              </small>
              <h2 id="project-title">{project.name}</h2>
              <p>{project.description}</p>
              <div className="modal-meta">
                <div>
                  <span>PROJECT TYPE</span>
                  <strong>{project.role}</strong>
                </div>
                {project.tech.length > 0 && (
                  <div>
                    <span>TECH STACK</span>
                    <strong>{project.tech.join(" · ")}</strong>
                  </div>
                )}
              </div>
              <div className="feature-list">
                {project.features.map((f) => (
                  <span key={f}>
                    <Icon name="check" size={15} />
                    {f}
                  </span>
                ))}
              </div>
              <div className="modal-actions">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    LIVE SITE <Icon name="external" />
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    {project.live ? "DEMO VIDEO" : "LIVE DEMO"}{" "}
                    <Icon name="external" />
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    SOURCE <Icon name="github" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
