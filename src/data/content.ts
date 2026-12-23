/**
 * Editorial content model.
 *
 * The page is intentionally written as one argument:
 * position → practice → evidence → stacks → invitation.
 */

import { essayGradingEn, type DeepDive } from "./essay-grading";

export const site = {
  name: "Mariana Marques",
  role: "Product Engineer · Full-stack",
  location: "Belo Horizonte, MG",
  coordinates: "19.9167° S / 43.9345° W",
  phone: "(31) 98494-6938",
  email: "mariana.msamp@gmail.com",
  linkedin: "https://www.linkedin.com/in/mariana-marques-dev",
  github: "https://github.com/marianamarques01",
  instagram: "https://www.instagram.com/mrqsp",
  availability: "Open to remote roles",
  cv: {
    href: "/work/Mariana_Marques_Full_Stack_Resume_EN.pdf",
    label: "Download CV",
  },
};

export type NavLink = {
  label: string;
  href: string;
  /** collapsed below this breakpoint to keep the bar from crowding on small screens */
  hideOn?: "sm" | "md";
};

export const nav = {
  wordmark: "mariana marques",
  links: [
    { label: "Projects", href: "/work" },
    { label: "Experience", href: "/about#trajectory" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/#contact" },
  ] as NavLink[],
  cta: "Contact",
};

export const hero = {
  eyebrow: "Product Engineer · Full-stack — Belo Horizonte, MG",
  thesisLines: [
    "Design and engineering,",
    "treated as one",
    "continuous system.",
  ],
  subline:
    "Product engineer with full-stack execution and a frontend focus. I build intelligent products at the intersection of design and code — from the first Figma frame to production features powered by LLMs — with hands-on experience shipping and maintaining web applications integrated with REST APIs and relational databases.",
  inquiry: "For business inquiries, email me at",
  meta: {
    section: "001 / HERO",
    stack: "React · TypeScript · Next.js · Node.js · LLM / RAG",
  },
};

export const lab = {
  eyebrow: "Mariana Marques — Product Engineer, Belo Horizonte MG",
  tagLeft: "Product Engineer",
  tagRight: "Design · Code · AI",
  cue: "Explore",
};

export const manifesto = {
  eyebrow: "The seam is the product",
  lines: ["Software becomes real", "where systems", "meet people."],
  statement:
    "That point is not a handoff. It is a discipline: understanding the system deeply enough to make complexity feel inevitable, legible, and human.",
  marginalia: [
    "Intent survives implementation.",
    "Interface decisions reach the architecture.",
    "Intelligence earns trust through evidence.",
  ],
};

export const practice = {
  eyebrow: "One practice, three movements",
  title: "I do not pass intent downstream. I carry it into production.",
  intro:
    "The tools change with the problem. The operating model does not: frame the right thing, build the whole experience, then prove it holds up in the real world.",
  principles: [
    {
      index: "01",
      verb: "Frame",
      title: "Make the problem legible.",
      body:
        "Map actors, states, constraints, and failure modes before interface polish turns assumptions into expensive decisions.",
      evidence: "Flows · prototypes · product states · system boundaries",
    },
    {
      index: "02",
      verb: "Build",
      title: "Own the seam.",
      body:
        "Connect interaction design to frontend architecture, APIs, data, and AI behavior so the product reads as one coherent system.",
      evidence: "React · TypeScript · Next.js · Python · PostgreSQL",
    },
    {
      index: "03",
      verb: "Prove",
      title: "Evidence over theatre.",
      body:
        "Use tests, observability, accessibility, and evaluation loops to make ambitious experiences dependable after the demo.",
      evidence: "Playwright · Vitest · Sentry · RAG · LLM evaluation",
    },
  ],
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectShot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** hero fills the case; detail sits in the supporting strip */
  kind: "hero" | "detail";
  /** show the whole mockup inside cards instead of filling and cropping */
  fit?: "contain";
};

export type ProjectVideo = {
  src: string;
  poster: string;
  /** accessible description of what the recording shows */
  label: string;
  width: number;
  height: number;
};

export type Project = {
  id:
    | "miniconsole"
    | "speak"
    | "avaliza"
    | "reppub"
    | "broto"
    | "fazenda"
    | "spacesense"
    | "collectycard"
    | "superenge"
    | "fumec"
    | "fumec-criativa"
    | "liderban"
    | "link"
    | "cineclube"
    | "desenvolve"
    | "vinilvivo"
    | "sacha"
    | "sws"
    | "sws-prospeccao";
  title: string;
  domain: string;
  year: string;
  role: string;
  thesis: string;
  description: string;
  stack: string[];
  /** optional heading above the evidence list */
  evidenceLabel?: string;
  evidence: string[];
  metric?: ProjectMetric;
  /** real product screenshots — proof of execution */
  shots?: ProjectShot[];
  /** screen recording shown above the shots in the case */
  video?: ProjectVideo;
  /** engineering story told at the end of the case */
  deep?: DeepDive;
  url?: string;
  repo?: string;
  featured?: boolean;
  hidden?: boolean;
};

export const projects: { intro: string; items: Project[] } = {
  intro:
    "Selected projects across SaaS, EdTech, PropTech, and institutional sites — with stack, scope, and what shipped.",
  items: [
    {
      id: "avaliza",
      featured: true,
      title: "Avaliza 2.0",
      domain: "PropTech · Fintech · B2B SaaS",
      year: "2026",
      role: "Frontend Lead · Full-Stack Developer · UI/UX Design",
      thesis:
        "Rental-guarantee platform connecting internal teams, real-estate agencies, and tenants.",
      description:
        "A multi-tenant platform supporting credit analysis, guarantee activation, contracts, customer support, delinquency, legal operations, finance, and renewals.\n\nAs a full-stack developer and frontend lead, I helped define the frontend architecture and translated complex business rules into workflows for different user groups. I worked directly with stakeholders to clarify requirements, design interfaces, and deliver features across the rental-guarantee lifecycle.",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Python",
        "Django REST Framework",
        "PostgreSQL",
      ],
      evidenceLabel: "My contributions",
      evidence: [
        "Shaped the frontend architecture using Next.js, TypeScript, and a Backend for Frontend layer integrating with Django REST APIs.",
        "Built role-based interfaces and workflows for internal teams, real-estate agencies, and tenants.",
        "Delivered features for guarantee activation, support tickets, accounts payable, delinquency, and legal operations.",
        "Designed reusable UI components and handled validation, permissions, and API integration across connected workflows.",
      ],
      shots: [
        {
          src: "/work/capa_avaliza-sem-fundo.webp",
          alt: "Avaliza on a laptop: My Tasks screen where Liza recommends the next step above a board of pending tasks grouped by due date.",
          width: 1448,
          height: 1086,
          kind: "hero",
        },
        {
          src: "/work/avaliza-tarefas.webp",
          alt: "Avaliza delinquency tasks: Liza recommends the next step above a board of pending tasks grouped by due date.",
          width: 2000,
          height: 1250,
          kind: "detail",
        },
        {
          src: "/work/avaliza-contratos.webp",
          alt: "Avaliza contracts list: Liza flags the top-priority contract above portfolio stats, filters, and a contracts table.",
          width: 2000,
          height: 1250,
          kind: "detail",
        },
      ],
      video: {
        src: "/work/avaliza-demo.mp4",
        poster: "/work/avaliza-demo-poster.jpg",
        label: "Screen recording of the Avaliza website: hero, stats, and the Liza assistant prompt while scrolling through the page.",
        width: 1600,
        height: 936,
      },
    },
    {
      id: "miniconsole",
      featured: true,
      title: "Mini Console",
      domain: "Embedded systems · Personal project",
      year: "",
      role: "Software & hardware development",
      thesis: "An ESP32 mini console built as a gift, with games, audio, a camera, and a web control panel.",
      description: "Originally built as a birthday gift for my girlfriend, the mini console reached more than 1.8 million people after she shared a video on TikTok. For our anniversary, I built an upgraded version combining embedded software, hardware, and interfaces.",
      stack: ["C++", "ESP32", "Wi-Fi", "Bluetooth"],
      evidenceLabel: "Highlights",
      evidence: [
        "More games and a larger, higher-resolution display",
        "Audio system and integrated rechargeable battery",
        "Camera with a web-based photobooth",
        "Web panel for configuration and management",
        "Future exploration: GPS, maps, and navigation",
      ],
      shots: [{ src: "/work/miniconsole-sem-fundo.webp", alt: "ESP32-S3 mini console with stereo speakers and camera, its display showing the colombiOS menu with games, music, video, album, and apps.", width: 1448, height: 1086, kind: "hero" }],
      url: "https://lnkd.in/d3qK-vV5",
    },
    {
      id: "speak",
      featured: true,
      title: "Speak, Líder",
      domain: "Learning · Communication · Web + Mobile",
      year: "",
      role: "Product Engineer · Full-stack, end to end",
      thesis: "A deliberate-practice platform where leaders record short speaking exercises, get mentor feedback, and see their progress over a four-month plan.",
      description: "Leadership communication programs usually stop at one-off workshops, with no practice in between and no feedback on how people actually speak. Speak, Líder turns that into a continuous cycle: participants record short practices day to day, a mentor reviews them, and progress stays visible across a four-month plan.\n\nA multi-tenant platform with three roles. Participants see the cycle's focus, record in the app with pause, redo, and a live voice meter, and get feedback on their phone. Mentors build plans of up to four stages, listen to recordings, and publish structured feedback, with an automatic transcript that highlights filler words, pauses, and repetitions; tapping a word jumps the audio to that moment. Admins manage the team, mentors, practice catalog, and a public Communication X-Ray quiz that works as the front door. I owned the product end to end: domain modeling, database and authorization, APIs, the processing worker, the mobile app, the web console, and the interface.",
      stack: ["TypeScript", "React Native", "Expo", "Next.js", "Supabase", "PostgreSQL", "Node.js", "Docker", "Fly.io"],
      evidenceLabel: "Architecture & decisions",
      evidence: [
        "Monorepo with an Expo app, a Next.js console, shared TypeScript contracts, and versioned Supabase infrastructure",
        "Tenant and role isolation with Row Level Security, critical business rules in SQL functions, and privileges that could bypass RLS revoked",
        "Private audio end to end: signed-URL uploads checked for size, MIME, and ETag before queuing, with resumable uploads if the app closes",
        "Postgres job queue with leases, fencing tokens, and exponential backoff; a Node worker on Fly.io validates media with ffprobe, rejects silent audio, and produces transcripts and voice metrics",
        "34 migrations as the source of truth and 264 SQL tests covering schema, authorization, and the queue",
        "Own visual identity built around the comma as a symbol of pause and listening, with an animated mascot, haptics, and reduced-motion support",
      ],
      shots: [
        {
          src: "/work/speak-mobile-sem-fundo.webp",
          alt: "Speak, Líder mobile app on three phones: sign-in screen, the participant's home with the current plan and progress, and the free-practice recorder.",
          width: 1447,
          height: 977,
          kind: "hero",
          fit: "contain",
        },
      ],
    },
    {
      id: "broto",
      featured: true,
      title: "Broto",
      domain: "EdTech · B2B2C · AI",
      year: "2024",
      role: "Product, design, and full-stack development",
      thesis: "ENEM prep platform with adaptive study routines, AI essay grading, and a virtual sprout that grows as the student studies.",
      description:
        "Students prepping for ENEM study without a method, don't know where they're weakest, and drop the routine after a few weeks. Essay grading is the biggest pain and doesn't scale with human reviewers, and schools have good material sitting in PDFs with no view of who stopped studying.\n\nBroto combines past ENEM questions, an adaptive routine, AI essay grading, and gamification: each student looks after a virtual sprout that gains XP and grows from seed to flower. A Bayesian Knowledge Tracing model updates topic mastery with every answer and drives the weekly routine, alongside FSRS flashcards, mock exams, and an AI tutor that answers with RAG over the class's own material. Schools get a teacher → school → network console with risk-of-dropout alerts and a class skill map.",
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "Supabase",
        "PostgreSQL",
        "Deno",
        "OpenAI",
        "Turborepo",
        "Vercel",
        "Sentry",
      ],
      evidenceLabel: "Highlights",
      evidence: [
        "AI essay grading per INEP competency (C1–C5), with inline rewrite suggestions and a RAG engine grounded in the official guide",
        "Bayesian Knowledge Tracing per topic feeding an adaptive weekly routine, FSRS flashcards, and an error-aware AI tutor",
        "Institution console with RBAC, engagement status, dropout-risk alerts, skill maps, bulk student import, and PDF reports",
        "Turborepo monorepo with 40+ Deno Edge Functions behind a centralized authorization layer",
        "Multi-tenant Row Level Security across 47 versioned migrations, built toward white-label",
        "Strict TypeScript, Vitest and Deno tests, CI, Sentry in production, and DOMPurify-sanitized question HTML",
      ],
      shots: [
        {
          src: "/work/capa_broto-sem-fundo.webp",
          alt: "Broto on a laptop: student dashboard with the growing plant level, a priority review, daily missions, streak, and performance-by-area stats.",
          width: 1378,
          height: 991,
          kind: "hero",
          fit: "contain",
        },
        {
          src: "/work/broto-dashboard.png",
          alt: "Broto's student dashboard: a growth-themed level widget, an AI-suggested priority review, and a performance-by-area table beside the day's streak and missions.",
          width: 2804,
          height: 1674,
          kind: "detail",
        },
        {
          src: "/work/broto-area-estudo.webp",
          alt: "Broto's study-area picker: four ENEM knowledge areas with per-topic accuracy, plus dedicated essay practice and a customizable exam-style session.",
          width: 2000,
          height: 1139,
          kind: "detail",
        },
      ],
      deep: essayGradingEn,
      url: "https://www.brotoenem.com.br",
    },
    {
      id: "fazenda",
      featured: true,
      title: "Fazenda do Broto",
      domain: "Game · EdTech · 3D",
      year: "",
      role: "Product, design, and full-stack development",
      thesis: "A 3D farming game inside Broto, in the browser: every study session turns into mana to plant, build, and bring a village back to life.",
      description:
        "It starts with the first rain after a long drought. The village is empty, and the student helps its residents come back: planting, building, and exploring a valley with a farm, a forest, a spring, and the village at the end of the road.\n\nThe game runs on the same study plan as the platform. Broto, the character, suggests what to study next, and each session becomes mana to spend on the farm. Nothing is lost when the student is away for a few days: the plant waits.",
      stack: ["Three.js", "TypeScript", "React", "glTF", "Vite"],
      evidenceLabel: "Highlights",
      evidence: [
        "Real-time 3D world in the browser, with nothing to install",
        "Study suggestions inside the game, drawn from the student's plan and weakest topics",
        "Animated opening, Chapter 1: the rain falls and Broto sprouts from the dry ground",
        "Character creator with skin, hair, face, clothes, and accessories",
        "A valley map with nine places, from the farm to the village and the spring",
        "In early access",
      ],
      shots: [
        {
          src: "/work/cut/fazenda.webp",
          alt: "Fazenda do Broto on a laptop: a 3D farmhouse with a tiled roof, pink and yellow trees, a vegetable garden, and the player's character by the door.",
          width: 1800,
          height: 1009,
          kind: "hero",
          fit: "contain",
        },
        {
          src: "/work/fazenda-estudar.webp",
          alt: "Inside the farm, Broto suggests a 10-minute math session on functions, taken from the student's plan.",
          width: 1600,
          height: 1000,
          kind: "detail",
        },
        {
          src: "/work/fazenda-editor.webp",
          alt: "Character creator with skin tones, eight hairstyles, and hair colors beside a 3D preview.",
          width: 1600,
          height: 1000,
          kind: "detail",
        },
        {
          src: "/work/fazenda-mapa.webp",
          alt: "Map of the valley seen from above, with nine marked places including the farm, the bridge, the village square, and the spring.",
          width: 1600,
          height: 1000,
          kind: "detail",
        },
      ],
      video: {
        src: "/work/fazenda-abertura.mp4",
        poster: "/work/fazenda-abertura-poster.webp",
        label: "Opening of Fazenda do Broto: an abandoned farm in the drought, a drop falls from a leaf, and Broto sprouts from the ground.",
        width: 1280,
        height: 720,
      },
      url: "https://www.brotoenem.com.br/estudantes",
    },
    {
      id: "sws-prospeccao",
      featured: true,
      title: "SWS Prospecção",
      domain: "B2B sales intelligence · Public data · AI",
      year: "",
      role: "Product, full-stack development, and deployment",
      thesis: "Sales intelligence that reads official public sources every day and turns scattered documents into qualified leads for a security and facilities company.",
      description:
        "An outsourced-services company sells best when it gets there before the competition: when a building site opens, when a building is handed over, or months before a public contract expires. That information exists, but it is spread across official portals, monthly city spreadsheets, procurement APIs, and the Official Gazette.\n\nThe system collects from six official sources daily and moves each record through collect → extract → deduplicate → qualify → approach → follow up. Every opportunity answers four questions: why now, who to contact, how to talk to them, and what the next step is. AI is used only where there is free text (bid documents); everything that moves priority is driven by explicit, auditable rules, and nothing is ever sent automatically.",
      stack: [
        "Python",
        "FastAPI",
        "SQLAlchemy",
        "PostgreSQL",
        "React",
        "TypeScript",
        "Vite",
        "Claude API",
        "Tesseract OCR",
        "Docker",
        "GitHub Actions",
      ],
      evidenceLabel: "Highlights",
      evidence: [
        "~3,700 qualified opportunities in São Paulo, 330 high priority, 243 public works with the bid winner identified, and 471 with a contact found",
        "Incremental daily collection from permits, PNCP, the Official Gazette, environmental licenses, and CNPJ records, with retries, content-hash change detection, and a per-source health panel",
        "Deduplication that auto-merges strong keys and queues lookalikes (same lot, normalized address, IDF-weighted name similarity) for human review",
        "Two independent, editable scores — sales priority and data confidence — recalculated instantly, with each criterion's contribution shown",
        "Claude reads bid documents page by page (OCR for scans) and cites document, page, and passage for every requirement, then checks fit, estimates costs, and drafts an action plan",
      ],
      shots: [
        {
          src: "/work/sws-prospeccao-capa-sem-fundo.webp",
          alt: "SWS Prospecção on a laptop: home dashboard with today's priorities, 330 high-priority opportunities, 22 open service bids, and where the data comes from.",
          width: 1399,
          height: 992,
          kind: "hero",
          fit: "contain",
        },
        {
          src: "/work/sws-prospeccao-fontes.webp",
          alt: "SWS Prospecção data sources panel: each official source with last update, data coverage date, opportunity count, and staleness alerts.",
          width: 2000,
          height: 1528,
          kind: "detail",
        },
      ],
    },
    {
      id: "spacesense",
      metric: { value: "10+", label: "developer ecosystems detected" },
      title: "SpaceSense",
      domain: "macOS · Desktop utility",
      year: "2025",
      role: "Solo Product Engineer",
      thesis: "macOS disk scanner for projects, Docker, caches, and APFS-aware storage analysis.",
      description:
        "A native-feeling desktop utility that understands projects, caches, Docker artifacts, APFS, hardlinks, and symlinks — while keeping the interface responsive through long-running scans.",
      stack: [
        "Electron",
        "React",
        "TypeScript",
        "Worker Threads",
        "Zustand",
        "Node.js",
      ],
      evidence: [
        "Asynchronous scanner with real-time cancellation",
        "APFS-aware physical-size calculation",
        "Docker volumes, images, and stopped containers",
        "Local cache for near-instant repeat scans",
      ],
      shots: [
        {
          src: "/work/spacesense-overview.webp",
          alt: "SpaceSense's overview: real-time disk usage, a Quick Clean suggestion, and a ranked list of the machine's largest space consumers.",
          width: 2000,
          height: 1259,
          kind: "hero",
        },
      ],
    },
    {
      id: "superenge",
      metric: { value: "1-click", label: "copy-ready HTML export" },
      title: "Superenge",
      domain: "Turnkey construction · Internal tool",
      year: "2024",
      role: "Solo Frontend Developer",
      thesis: "Internal tool to generate on-brand email signatures with live preview and HTML export.",
      description:
        "Superenge is a turnkey industrial and corporate construction company active since 2009. An internal email-signature generator: employees fill a short form, preview the institutional layout live, and copy HTML that renders reliably in Gmail and Outlook.",
      stack: ["HTML", "CSS", "JavaScript"],
      evidence: [
        "Live preview synced to form inputs",
        "Table-based HTML with inline styles for email clients",
        "PBQP-H and ISO certification seals baked into the template",
        "Locked corporate palette and typography",
      ],
      shots: [
        {
          src: "/work/assinatura_superenge.jpeg",
          alt: "Superenge email signature preview: institutional layout with live form fields and copy-ready HTML export.",
          width: 1170,
          height: 619,
          kind: "hero",
        },
      ],
      repo: "https://github.com/marianamarques01/superenge",
    },
    {
      id: "fumec-criativa",
      metric: { value: "2", label: "creative programs" },
      title: "FUMEC Criativa",
      domain: "Higher education · Creative portfolio",
      year: "",
      role: "Web development",
      thesis: "A creative showcase for FUMEC's Computer Graphics and Game Design programs.",
      description:
        "A website bringing together student work from FUMEC's Computer Graphics and Game Design programs, with a public showcase and an administrative area.",
      stack: [],
      evidence: [
        "Student work in computer graphics and game design",
        "Dedicated sections for projects, games, blog, and extension activities",
        "Administrative area",
      ],
      shots: [{
        src: "/work/fumec-criativa.jpg",
        alt: "FUMEC Criativa homepage with a space-themed illustration and student project previews.",
        width: 1800,
        height: 1025,
        kind: "hero",
      }],
      url: "https://fumec-criativa.vercel.app/",
    },
    {
      id: "fumec",
      hidden: true,
      metric: { value: "5", label: "MEC course rating surfaced" },
      title: "Computação Gráfica · FUMEC",
      domain: "Higher education · Institutional site",
      year: "2024",
      role: "Solo Frontend Developer",
      thesis: "Landing page for FUMEC's Computação Gráfica degree and enrollment flow.",
      description:
        "An institutional landing experience for FUMEC's Bacharelado em Computação Gráfica — the only undergraduate program of its kind in Brazil — built to translate labs, career paths, and MEC recognition into a clear enrollment story.",
      stack: ["HTML", "CSS", "JavaScript"],
      evidence: [
        "Curriculum, labs, and career outcomes in one scroll narrative",
        "Enrollment path tied to the official selective-process flow",
        "Responsive layout for mobile-first discovery",
        "Brand-aligned visual system for a creative-tech program",
      ],
      url: "https://processoseletivo.fumec.br/cursos/computacao-grafica/",
    },
    {
      id: "liderban",
      metric: { value: "5→1", label: "static pages into one CMS" },
      title: "Liderban",
      domain: "Mobile sanitation · Web",
      year: "2024",
      role: "Solo Full-stack Developer",
      thesis: "Custom WordPress theme and CMS for a mobile sanitation company.",
      description:
        "Liderban is a Brazilian mobile sanitation company tackling basic sanitation access. A custom WordPress theme and editorial system for their institutional site.",
      stack: ["WordPress", "PHP", "MariaDB", "Docker"],
      evidence: ["Custom theme", "Instagram integration", "Structured SEO"],
      shots: [
        {
          src: "/work/liderban-hero.webp",
          alt: "Liderban's homepage: a full-bleed hero photograph curves into the 'Quem Somos' section below.",
          width: 2000,
          height: 1094,
          kind: "hero",
        },
      ],
      url: "https://liderban.com.br",
    },
    {
      id: "link",
      metric: { value: "0", label: "backend dependencies" },
      title: "LINK comunicação",
      domain: "Strategic comms · Web",
      year: "2024",
      role: "Solo Frontend Developer",
      thesis: "Static React site for a strategic communications agency with data-driven pages and CI deploy.",
      description:
        "LINK is a strategic communications agency — press, digital marketing, crisis management — with offices across Brazil. A static React site with dynamic service routes, cases, and automated delivery.",
      stack: ["React", "TypeScript", "Vite", "GitHub Actions"],
      evidence: ["Data-driven content", "Custom responsive CSS", "Automated deploy"],
      shots: [
        {
          src: "/work/link-hero.webp",
          alt: "LINK Comunicação's homepage: a dotted trace motif frames the agency's positioning statement beside its origin story.",
          width: 2000,
          height: 1144,
          kind: "hero",
        },
        {
          src: "/work/link-areas.webp",
          alt: "LINK Comunicação's areas of practice: press relations, internal communication, and influencer marketing, each with its own case imagery.",
          width: 2000,
          height: 1144,
          kind: "detail",
        },
      ],
      url: "https://linkcomunicacao.com.br",
      repo: "https://github.com/marianamarques01/link",
    },
    {
      id: "cineclube",
      metric: { value: "100%", label: "membership card generated client-side" },
      title: "Cineclube Méliès",
      domain: "Culture · Experimental web",
      year: "2023",
      role: "Design + Frontend",
      thesis: "Film club website with procedural SVG artwork and a client-side membership card.",
      description:
        "An identity-led site with procedural SVG artwork and a browser-generated membership card.",
      stack: ["Next.js", "TypeScript", "Canvas API", "SVG"],
      evidence: ["Procedural artwork", "Canvas + QR card", "Motion accessibility"],
      shots: [
        {
          src: "/work/cineclube-hero.webp",
          alt: "Cineclube Méliès's homepage: a hand-illustrated moon mascot in a top hat over a dotted film-strip motif, with the club's title in a marquee typeface.",
          width: 2000,
          height: 1144,
          kind: "hero",
        },
        {
          src: "/work/cineclube-onde.webp",
          alt: "Cineclube Méliès's location section: an interactive map styled as a taped-in photograph beside a handwritten note with the venue address.",
          width: 2000,
          height: 1144,
          kind: "detail",
        },
      ],
    },
    {
      id: "desenvolve",
      featured: true,
      title: "Projeto Desenvolve",
      domain: "GovTech · EdTech LMS",
      year: "2024",
      role: "Lead Frontend Engineer · UI/UX Design · Backend support as needed",
      thesis: "Municipal bootcamp LMS with courses, tracks, assessments, AI tutor, and job matching.",
      description:
        "A public-private program built with municipalities: residents learn full-stack development through project-based learning — an app and a site shipped in the first semester alone — inside a student platform with courses, tracks, projects, and assessments, backed by a 24/7 AI tutor and a job-matching network into partner companies.",
      stack: ["Angular", "TypeScript", "RxJS", "NgRx", "Node.js", "PostgreSQL"],
      evidenceLabel: "Highlights",
      evidence: [
        "Student LMS: courses, learning tracks, projects, and assessments in one dashboard",
        "24/7 in-platform AI tutor answering student questions",
        "Internal job-matching network connecting graduates to partner companies",
        "Multi-city rollout onboarding entire municipalities cohort by cohort",
      ],
      shots: [
        {
          src: "/work/capa_desenvolve-sem-fundo.webp",
          alt: "Projeto Desenvolve on a laptop: student dashboard with an encouragement banner, a continue-watching course card, and the student's courses.",
          width: 1400,
          height: 968,
          kind: "hero",
          fit: "contain",
        },
        {
          src: "/work/desenvolve1.jpeg",
          alt: "Projeto Desenvolve student dashboard: courses, learning tracks, projects, and progress in a dark LMS interface.",
          width: 1170,
          height: 661,
          kind: "detail",
        },
        {
          src: "/work/desenvolve-2.jpeg",
          alt: "Projeto Desenvolve login screen: split layout with CPF authentication and program branding.",
          width: 1170,
          height: 647,
          kind: "detail",
        },
      ],
      url: "https://projetodesenvolve.com.br",
    },
    {
      id: "reppub",
      featured: true,
      title: "Reppub",
      domain: "PropTech · B2B2C",
      year: "2024",
      role: "Product Design + Full-stack Engineering",
      thesis: "Shared-housing platform that matches roommates and connects them to rental listings.",
      description:
        "A B2B2C platform that connects shared-housing candidates, forms compatibility-scored groups, and routes them into the real-estate rental flow — without fragmenting the journey across social networks, spreadsheets, and manual negotiation.",
      stack: [
        "Next.js",
        "TypeScript",
        "React",
        "Tailwind CSS",
        "PostgreSQL",
        "Prisma",
        "REST APIs",
        "Vercel",
      ],
      evidenceLabel: "Highlights",
      evidence: [
        "Multi-dimensional matching across location, budget, routine, and lifestyle",
        "B2C candidate onboarding and B2B agency dashboards in one product",
        "Candidate, agency, and admin surfaces with white-label support",
        "Matching algorithm decoupled from credit, contracts, and rental infrastructure",
      ],
      shots: [
        {
          src: "/work/reppub-app-sem-fundo.webp",
          alt: "Reppub app screens showing housing filters, a match, and a listing.",
          width: 1672,
          height: 941,
          kind: "hero",
        },
      ],
    },
    {
      id: "collectycard",
      featured: true,
      title: "CollectyCard",
      domain: "Social commerce · K-pop marketplace",
      year: "2025",
      role: "Solo Product Engineer",
      thesis: "K-pop photocard marketplace with group buys, P2P trading, chat, and reputation.",
      description:
        "A mobile-first marketplace for the K-pop photocard collecting community, unifying group buys (CEGs), peer-to-peer trading, personal collections, chat, and collector reputation. Rebuilt from an Ionic/Angular prototype into a universal Expo app for iOS, Android, and Web, backed by Supabase for auth, data, storage, and realtime.",
      stack: [
        "Expo",
        "React Native",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Zustand",
      ],
      evidenceLabel: "Highlights",
      evidence: [
        "Group-buy (CEG) creation and management with per-participant status",
        "P2P marketplace with listing reservation and sale states",
        "Realtime chat and notifications on Supabase Realtime",
        "Multi-step onboarding with ViaCEP lookup and LGPD data export",
      ],
      shots: [
        {
          src: "/work/capa_collecty-sem-fundo.webp",
          alt: "CollectyCard on a laptop: K-pop photocard marketplace with group buys, trading, and collector profiles.",
          width: 3957,
          height: 2657,
          kind: "hero",
        },
      ],
    },
    {
      id: "vinilvivo",
      metric: { value: "~90s", label: "dry time from spray to shelf" },
      title: "Vinil Vivo",
      domain: "E-commerce · Product landing page",
      year: "2026",
      role: "Solo Frontend Developer",
      thesis: "Product landing page for a vinyl-cleaning spray with specs, video, and checkout.",
      description:
        "A landing page for a vinyl-cleaning spray, built to make an invisible problem — groove dust, not sleeve dust — visible enough to act on. Product chemistry, usage yield, and a how-it-works video sit above the fold, next to a store-ready checkout path.",
      stack: ["React", "TypeScript", "Vite"],
      evidence: [
        "Static React storefront with a client-side cart",
        "Product-education stats (pH, yield, dry time) surfaced in the hero",
        "Custom dark visual identity built around vinyl and turntable motifs",
        "Embedded explainer video alongside the primary CTA",
      ],
      shots: [
        {
          src: "/work/vinil_vivo.jpeg",
          alt: "Vinil Vivo product landing page: dark vinyl-themed hero with product stats and checkout path above the fold.",
          width: 1600,
          height: 938,
          kind: "hero",
        },
      ],
      url: "https://vinilvivo.com.br",
    },
    {
      id: "sacha",
      metric: { value: "3", label: "learning paths in one journey" },
      title: "SACHA",
      domain: "EdTech · AI literacy",
      year: "2025",
      role: "Design + Frontend",
      thesis: "Educational prototype for AI literacy with guided dialogue and in-app activities.",
      description:
        "An educational prototype — Safe AI-Chatbot Highly Anthropomorphized — that helps learners meet Artificial Intelligence with calm, curiosity, and critical thinking. Dialogue, curated concepts, and in-app activities share one narrative voice, led by a literary mascot.",
      stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      evidence: [
        "Interactive dialogue with SACHA as a guided conversational entry point",
        "Curated concept exploration on statistical and probabilistic models",
        "In-app activities that move beyond passive reading",
        "Research partnership with IFES Campus Vitória and UCLouvain",
      ],
      shots: [
        {
          src: "/work/sacha.png",
          alt: "SACHA educational prototype: guided AI literacy journey led by a literary mascot and conversational entry points.",
          width: 2840,
          height: 1668,
          kind: "hero",
        },
      ],
      url: "https://marianamarques01.github.io/sacha/",
      repo: "https://github.com/marianamarques01/sacha",
    },
    {
      id: "sws",
      metric: { value: "4", label: "service lines in one lead funnel" },
      title: "SWS Segurança",
      domain: "Security · Institutional site",
      year: "2024",
      role: "Solo Frontend Developer",
      thesis: "Institutional website for security and facilities services with lead capture and scheduling.",
      description:
        "An institutional website for a São Paulo security and facilities company active since 2004 — portaria, reception, cleaning, and remote monitoring for commercial buildings, worksites, and condominiums.",
      stack: ["React", "TypeScript", "Vite"],
      evidence: [
        "Service catalog spanning access control, cleaning, and remote surveillance",
        "Lead funnel with visit scheduling across condominiums and commercial sites",
        "Responsive marketing pages delivered as a static React SPA",
        "Positioning for integrated security and facilities outsourcing",
      ],
      shots: [
        {
          src: "/work/sws_seguranca.png",
          alt: "SWS Segurança institutional site: integrated security and facilities services with a trust-led marketing homepage.",
          width: 2804,
          height: 1658,
          kind: "hero",
        },
      ],
      url: "https://swsseguranca.com.br/",
    },
  ],
};

export const about = {
  meta: "002 / ABOUT",
  heading: "About",
  eyebrow: "Mariana Marques — Product Engineer",
  title: "From idea to live product: I\u00a0imagine, design and build it.",
  paragraphs: [
    "Full-stack developer since 2022, working on web applications, API integrations, and enterprise systems from solution design to production. I lead frontend architecture and development, with contributions to the backend.",
    "Growing experience in applied AI engineering — LLM API integration, RAG pipelines, and agent-oriented architectures — developed while building Broto, an adaptive learning platform powered by AI. I work in agile environments with designers and backend engineers across educational, industrial, and corporate products.",
  ],
  cta: "Selected work ↓",
};

export const stacks = {
  label: "Stacks",
  groups: [
    {
      name: "Front-end",
      items: [
        "React",
        "React Native",
        "Next.js",
        "Angular",
        "Vue.js",
        "Quasar",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "SASS",
        "Tailwind CSS",
        "Redux",
        "NgRx",
        "RxJS",
        "Zustand",
        "Vite",
        "Electron",
        "Expo",
        "Micro-Frontends (MFEs)",
        "Canvas API",
        "SVG",
        "Figma",
        "UX/UI",
      ],
    },
    {
      name: "Back-end",
      items: [
        "Node.js",
        "Express",
        "NestJS",
        "Django",
        "Python",
        "Java (Spring Boot)",
        "Deno",
        "PHP",
        "RESTful APIs",
        "JWT Authentication",
        "Worker Threads",
      ],
    },
    {
      name: "Data & infra",
      items: [
        "PostgreSQL",
        "MySQL",
        "MariaDB",
        "MongoDB",
        "Prisma",
        "Supabase",
        "Docker",
        "Kubernetes",
        "RabbitMQ",
        "Redis",
        "Prometheus",
        "Grafana",
        "Git & GitHub",
        "GitHub Actions",
        "CI/CD",
        "Vercel",
        "WordPress",
      ],
    },
    {
      name: "AI / LLM Engineering",
      items: [
        "OpenAI",
        "AWS Bedrock",
        "LLM API integration (OpenAI / Anthropic)",
        "RAG pipelines",
        "Embeddings",
        "Prompt engineering",
        "Agent-oriented architectures",
      ],
    },
    {
      name: "Testing & quality",
      items: ["Jest", "React Testing Library", "Playwright", "Vitest", "Sentry"],
    },
    {
      name: "Tools & practices",
      items: [
        "Clean Code",
        "SOLID",
        "Design Patterns",
        "Layered Architecture",
        "Microservices",
        "Agile (Scrum, Kanban)",
        "Technical documentation",
        "JSDoc",
      ],
    },
  ],
};

export const trajectory = {
  eyebrow: "Professional experience",
  title: "Experience",
  lead: "Product engineering in agile teams — education, industry, and corporate.",
  stat: "4+ years of experience",
  intro:
    "Multidisciplinary teams and products from dashboards and IoT to multi-tenant SaaS and AI-powered platforms.",
  steps: [
    {
      org: "Avaliza",
      role: "Full-stack Development & Front-end Technical Leadership",
      period: "",
      shift:
        "Initially assigned through PEC TEC, then hired directly. Led frontend architecture and development for Avaliza 2.0, with backend contributions across credit, delinquency, and legal workflows.",
    },
    {
      org: "Afilio",
      role: "Front-end Developer",
      period: "Temporary project completed in 2026",
      shift:
        "Vue.js, Quasar, and TypeScript interfaces from Figma prototypes; REST API integration; authentication, security, and role-based access control.",
    },
    {
      org: "PEC TEC",
      role: "Full-stack Development & Front-end Technical Leadership",
      period: "Started in 2025",
      shift:
        "Refactored a management system and developed educational platforms with AI features. Led the architecture and frontend structure of an LMS built from scratch.",
    },
    {
      org: "Vale",
      role: "BI & Development Intern",
      period: "Dec 2023 – Dec 2024",
      shift:
        "Dashboards, internal applications, and automated routines; database management and reporting for the Supplies area.",
    },
    {
      org: "green4T",
      role: "Development Solutions Intern",
      period: "Jan 2023 – Dec 2023",
      shift:
        "IoT board programming integrated with web interfaces; UI/UX design for device monitoring applications.",
    },
    {
      org: "Teknisa",
      role: "Full-Stack Development Intern",
      period: "Apr 2022 – Jan 2023",
      shift:
        "Frontend and backend features for corporate food-industry systems; REST API integration and production maintenance.",
    },
  ],
};

export const education = {
  label: "Education",
  items: [
    {
      degree: "Bachelor's in Computer Science",
      institution: "Universidade FUMEC",
      location: "Belo Horizonte, Brazil",
      period: "Expected Dec 2026 · Full scholarship for first place in the entrance examination",
    },
    {
      degree: "Technical Course in Informatics",
      institution: "IFMG",
      location: "Belo Horizonte, Brazil",
      period: "Completed 2021",
    },
  ],
};

export const certifications = {
  label: "Courses & certifications",
  items: [
    "Programming Logic — Meninas Programadoras (USP)",
    "Advanced TypeScript, Vue & SQL — Udemy",
    "Professional Certificate in UX Design — Google",
    "Java Web Development with Spring Boot — Alura",
    "English Proficiency Certificate (C2) — EF SET",
  ],
};

export const work = {
  videoLabel: "Watch video",
  visitLabel: "Visit site",
  kicker: "Selected products / 2023—2025",
  roleLabel: "My role",
  yearLabel: "Year",
  domainLabel: "Domain",
  stackLabel: "Stack",
  scaleLabel: "Scale",
  provenLabel: "Built into the product",
  surfaceNote: "Product surface / live system",
  summaryNote: "Shipped product / project record",
  systemNote: "System model / working logic",
  landingKicker: "Institutional sites, internal tools, and personal projects",
  landingTitle: "More projects, ideas and experiments.",
  tabsLabel: "Project type",
  tabFeatured: "Selected products",
  tabMore: "More projects, ideas & experiments",
  prevLabel: "Previous",
  nextLabel: "Next",
};

export const contact = {
  eyebrow: "The next system starts with a conversation",
  title: "Bring me the problem that does not fit neatly in one discipline.",
  note:
    "Available for remote product engineering, full-stack, and frontend roles — and selected collaborations across product, frontend, and applied AI.",
  headline: "Not sure what your product needs?",
  subline: "Let's figure it out together.",
  cta: "Get in touch",
  footer: {
    email: "Email",
    phone: "Phone",
    status: "Status",
    social: "Connect",
  },
};

export const proof = {
  items: [
    "Product Engineer · Full-stack · Frontend focus",
    "Design + Code + AI",
    "React · TypeScript · Next.js · Node.js",
    "Multi-tenant SaaS · LLM-powered features",
    "Open to remote roles",
  ],
};

export const home = {
  workLabel: "Projects",
  archiveLabel: "My work",
  practiceLabel: "How I work",
  viewAllWork: "View all work",
  aboutLink: "Read full story",
};
