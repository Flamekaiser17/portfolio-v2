import type {
  Project,
  TechCategory,
  TimelineEntry,
  ExperienceEntry,
  SocialLink,
  EngineeringInterest,
  NavItem,
} from "@/types";
import generatedPortfolio from "./generated-portfolio.json";

interface GeneratedProject {
  title: string;
  slug: string;
  description: string;
  stack: string[];
  highlights: string[];
  repository: {
    name: string;
    url: string;
    description: string | null;
    language: string | null;
    topics: string[];
    stars: number;
    readmeSummary: string | null;
  } | null;
}

interface GeneratedPortfolio {
  skills: { category: string; items: string[] }[];
  experience: {
    role: string;
    organization: string;
    description: string;
    type: string;
  }[];
  projects: GeneratedProject[];
  certifications: string[];
}

const portfolioData: GeneratedPortfolio = generatedPortfolio;

// ─── Navigation ──────────────────────────────────────────────
export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Engineering", href: "#engineering" },
  { label: "Experience", href: "#experience" },
  { label: "Timeline", href: "#timeline" },
  ...(portfolioData.certifications.length
    ? [{ label: "Certifications", href: "#certifications" }]
    : []),
  { label: "Contact", href: "#contact" },
];

// ─── Personal ────────────────────────────────────────────────
export const PERSONAL = {
  name: "Shivansh Rajput",
  title: "Backend Engineer",
  subtitle: "Full Stack Developer",
  description:
    "Building scalable backend systems, distributed applications and AI-powered software.",
  email: "rajputsinghshiv17@gmail.com",
  location: "India",
  college: "IIIT Nagpur",
  degree: "B.Tech, Electronics & Communication Engineering",
  github: "https://github.com/Flamekaiser17",
  linkedin: "https://www.linkedin.com/in/shivansh-rajput-03b65928a/",
  leetcode: "https://leetcode.com/u/rajshivansh/",
  resumePreview: "/resume.pdf",
  resumeDownload: "/resume.pdf",
};

// ─── About ───────────────────────────────────────────────────
export const ABOUT_TEXT = [
  "I'm a final-year ECE (IoT) student at IIIT Nagpur focused on backend architecture, distributed systems, and applied AI. Most of my work lives under the hood — relational schemas, Redis caching and locks, real-time WebSocket telemetry, and async worker queues designed to stay predictable under concurrent load.",
  "From cutting fleet dispatch API latency from 2.6 s to 7.7 ms to building local ONNX-powered video RAG pipelines with SSE streaming, I care about measurable reliability, clean API boundaries, and first-principles engineering over framework hype.",
];

export const ABOUT_FOCUS = [
  "Backend Engineering",
  "Distributed Systems",
  "System Design",
  "API Design",
  "AI Engineering",
  "Cloud Infrastructure",
];

// ─── Tech Stack ──────────────────────────────────────────────
const STATIC_TECH_STACK: TechCategory[] = [
  {
    category: "Languages",
    description: "Core languages I think and build in",
    items: [
      { name: "TypeScript", description: "Primary language for type-safe backend and frontend development" },
      { name: "Python", description: "Backend systems, automation, and AI/ML workloads" },
      { name: "JavaScript", description: "Full-stack web development and Node.js services" },
      { name: "C++", description: "Data structures, algorithms, and competitive programming" },
      { name: "SQL", description: "Complex queries, schema design, and database optimization" },
    ],
  },
  {
    category: "Frontend",
    description: "Building performant user interfaces",
    items: [
      { name: "React", description: "Component-driven UI development with hooks and context" },
      { name: "Next.js", description: "Full-stack React framework with SSR and App Router" },
      { name: "TailwindCSS", description: "Utility-first CSS for rapid, consistent styling" },
      { name: "Framer Motion", description: "Production-grade animations and interactions" },
      { name: "HTML/CSS", description: "Semantic markup and responsive design fundamentals" },
    ],
  },
  {
    category: "Backend",
    description: "Server-side systems and API architecture",
    items: [
      { name: "Node.js", description: "Event-driven runtime for scalable network applications" },
      { name: "Express", description: "RESTful API design with middleware architecture" },
      { name: "Socket.IO", description: "Low-latency bidirectional WebSocket communication" },
      { name: "BullMQ", description: "Redis-backed distributed job queues and async workers" },
      { name: "JWT", description: "Dual-token access & refresh auth with HTTP-only cookies" },
      { name: "FastAPI", description: "High-performance async Python APIs with auto-documentation" },
    ],
  },
  {
    category: "Database",
    description: "Data persistence and query optimization",
    items: [
      { name: "PostgreSQL", description: "Relational database with ACID transactions and full-text search" },
      { name: "MongoDB", description: "Document database for flexible schema requirements" },
      { name: "Redis", description: "In-memory store for caching, pub/sub, and geospatial indexing" },
      { name: "Prisma", description: "Type-safe ORM with migrations and relation management" },
      { name: "Mongoose", description: "MongoDB object modeling with schema validation" },
    ],
  },
  {
    category: "Cloud & DevOps",
    description: "Infrastructure, deployment, and operations",
    items: [
      { name: "Docker", description: "Containerization for consistent multi-service deployments" },
      { name: "AWS", description: "Cloud infrastructure and managed services" },
      { name: "Vercel", description: "Frontend deployment with edge functions" },
      { name: "NGINX", description: "Reverse proxy, load balancing, and SSL termination" },
      { name: "GitHub Actions", description: "CI/CD pipelines and automated workflows" },
    ],
  },
  {
    category: "AI & ML",
    description: "Intelligent systems and language models",
    items: [
      { name: "LLM Integration", description: "Building applications powered by large language models" },
      { name: "Prompt Engineering", description: "Designing effective prompts for AI systems" },
      { name: "Python ML Stack", description: "NumPy, Pandas, and data processing pipelines" },
    ],
  },
  {
    category: "Tools",
    description: "Development workflow and productivity",
    items: [
      { name: "Git", description: "Version control with branching strategies and code review" },
      { name: "Postman", description: "API testing, documentation, and collection management" },
      { name: "VS Code", description: "Primary editor with custom configuration" },
      { name: "Linux", description: "Server administration and shell scripting" },
      { name: "Figma", description: "UI/UX design and prototyping" },
    ],
  },
];

export const TECH_STACK: TechCategory[] = portfolioData.skills.length
  ? portfolioData.skills.map(({ category, items }) => {
      const staticCategory = STATIC_TECH_STACK.find(
        (item) => item.category.toLowerCase() === category.toLowerCase(),
      );
      return {
        category,
        description:
          staticCategory?.description ?? "Technologies listed in my resume",
        items: items.map((name) => ({
          name,
          description:
            staticCategory?.items.find(
              (item) => item.name.toLowerCase() === name.toLowerCase(),
            )?.description ?? "Listed in my resume",
        })),
      };
    })
  : STATIC_TECH_STACK;

// ─── Projects ────────────────────────────────────────────────
const STATIC_PROJECTS: Project[] = [
  {
    title: "VidCore",
    slug: "vidcore",
    description: "Production-grade YouTube-inspired backend platform",
    shortSummary:
      "Async video ingestion & RAG Q&A backend with local ONNX embeddings and SSE streaming.",
    longDescription:
      "A production-grade distributed video platform backend built with Node.js and Express, featuring an async BullMQ + FFmpeg transcoding pipeline, ONNX local vector embeddings, Groq Whisper transcription, and a RAG Q&A engine with SSE streaming and Redis conversational memory.",
    problemStatement:
      "Building a scalable video platform backend that handles large file uploads, async transcoding, and AI-powered video Q&A without blocking the Node.js event loop or degrading API response times under concurrent load.",
    architecture: "Event-driven architecture with BullMQ worker queues for async FFmpeg transcoding and Groq Whisper transcription. ONNX MiniLM embeddings (384-d) stored locally — no embedding API cost. Redis manages conversational memory and response caching. SSE streaming delivers real-time LLM token output to clients.",
    architectureFlow: ["Upload", "BullMQ / FFmpeg", "ONNX MiniLM", "Redis / RAG SSE"],
    architecturePattern: "Event-Driven + Worker Queue + RAG Pipeline",
    scalability:
      "BullMQ workers scale horizontally for CPU-bound transcoding and embedding jobs. Redis read-through caching and response deduplication reduce LLM API calls. Stateless Express API scales behind load balancers. ONNX local inference at ~22 ms/chunk eliminates external embedding latency.",
    futureImprovements:
      "Add multi-resolution HLS output via FFmpeg. Introduce WebSocket-based real-time transcription progress updates. Build admin dashboard with job queue monitoring. Add webhook callbacks for transcoding completion events.",
    stack: [
      "Node.js",
      "Express",
      "BullMQ",
      "FFmpeg",
      "ONNX",
      "Groq Whisper",
      "SSE",
      "MongoDB",
      "Redis",
      "LangChain",
      "Mongoose",
      "JWT",
      "bcrypt",
    ],
    challenges: [
      "Building an idempotent BullMQ ingestion pipeline so retries never duplicate transcription or embedding data",
      "Implementing a dual-token authentication strategy with HTTP-only cookies and rate limiting for security",
      "Building paginated feeds with Mongoose aggregation pipelines for complex content queries",
    ],
    decisions: [
      "Chose MongoDB for flexible schema evolution as video metadata requirements change",
      "Used FFmpeg + BullMQ async transcoding pipeline over managed services to keep processing in-process and eliminate per-minute transcoding fees",
      "Embedded transcripts locally with ONNX MiniLM at ~22 ms/chunk — zero embedding API cost versus hosted models",
    ],
    github: "https://github.com/Flamekaiser17/VidCore-",
    featured: true,
    database: "MongoDB",
    apiCount: "41",
    repositorySize: "~3.5K LoC",
    stats: [
      { label: "REST APIs", value: "41" },
      { label: "RAG Latency", value: "14 ms" },
      { label: "Prompt Shrink", value: "93%" }
    ]
  },
  {
    title: "ScaleCart",
    slug: "scalecart",
    description: "Scalable Full-Stack E-Commerce Platform",
    shortSummary:
      "Full-stack e-commerce platform with atomic ACID checkout, Redis caching & NLP search.",
    longDescription:
      "A production-grade e-commerce application with a 12-table normalized PostgreSQL schema, ACID-compliant transactional checkout, Redis cache-aside pattern, NLP-powered search with full-text indexing, and real-time PDF invoice generation with email delivery. Built to handle concurrent purchases without data corruption.",
    problemStatement:
      "E-commerce platforms face critical data integrity challenges during concurrent checkout operations. When multiple users attempt to purchase the last available unit simultaneously, naive implementations corrupt inventory state. This project solves atomic checkout, secure payment validation, and natural language product discovery.",
    architecture: "Layered backend architecture with Express controllers, Prisma ORM for type-safe database access, and Redis cache-aside pattern. React 19 frontend with context-based state management. Atomic checkout transactions prevent race conditions on concurrent purchases.",
    architectureFlow: ["React UI", "Express API", "Redis Cache", "PostgreSQL"],
    architecturePattern: "Layered + Cache-Aside + ACID Transactions",
    scalability:
      "Redis cache-aside reduces PostgreSQL read load by 60%. Prisma connection pooling handles concurrent checkouts. Stateless Express API scales horizontally. CDN-served React frontend with code splitting for fast initial loads.",
    futureImprovements:
      "Add Stripe integration as Razorpay alternative for international payments. Implement ElasticSearch for advanced product faceted search. Build admin dashboard with real-time sales analytics. Add webhook-based order status notifications.",
    stack: [
      "React 19",
      "Express",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Razorpay",
      "Cloudinary",
      "Nodemailer",
      "PDFKit",
    ],
    challenges: [
      "Preventing race conditions when two users purchase the last unit simultaneously using Prisma atomic transactions",
      "Building NLP-powered search that parses natural language queries like 'laptops under 50000' into structured database filters",
      "Implementing server-side price enforcement to prevent client-side price manipulation attacks",
    ],
    decisions: [
      "Used Prisma $transaction() for atomic checkout — stock validation, order creation, and inventory decrement in a single ACID operation",
      "Implemented cache-aside pattern with Redis TTLs to reduce database load by 60% on read-heavy product queries",
      "Chose PostgreSQL full-text search with tsvector over ElasticSearch to avoid infrastructure complexity",
    ],
    github: "https://github.com/Flamekaiser17/scalecart",
    demo: "https://scalecart.vercel.app",
    featured: true,
    database: "PostgreSQL",
    apiCount: "18",
    repositorySize: "~8K LoC",
    stats: [
      { label: "DB Tables", value: "12" },
      { label: "REST APIs", value: "18" },
      { label: "Cache Response Speedup", value: "60%" }
    ]
  },
  {
    title: "TrackHive",
    slug: "trackhive",
    description: "Real-time Fleet Dispatch & Telemetry Platform",
    shortSummary:
      "Event-driven fleet dispatch & telemetry engine with Redis GEO and atomic locks.",
    longDescription:
      "An event-driven logistics orchestration platform for high-throughput delivery operations. Features sub-second Socket.IO telemetry streaming, BullMQ workers for async anomaly detection, Redis GEO primitives for proximity-based agent assignment, and read-through caching that cuts API latency from 2.6 s to 7.7 ms.",
    problemStatement:
      "Fleet management systems require sub-second telemetry propagation for real-time tracking, but traditional polling-based architectures introduce unacceptable latency at scale. This project solves live vehicle tracking, proximity-based dispatch, and automated anomaly detection with event-driven patterns.",
    architecture: "Event-driven architecture with Node.js + Express API layer and Socket.IO for real-time WebSocket telemetry streaming. Redis serves triple duty as pub/sub broker, geospatial index, and distributed lock store. BullMQ workers handle computationally expensive anomaly detection outside the event loop. PostgreSQL with Prisma and composite indexes for order persistence.",
    architectureFlow: ["GPS Ping", "Redis GEO", "BullMQ Worker", "PostgreSQL"],
    architecturePattern: "Event-Driven + Worker Queue + Cache-Aside",
    scalability:
      "Redis Pub/Sub enables fan-out to unlimited Socket.IO consumers. BullMQ workers scale horizontally for CPU-bound anomaly detection. Redis GEO provides O(log N) proximity queries without PostGIS overhead. Read-through Redis caching + composite PostgreSQL indexes reduced GET /api/orders from 2.6 s to 7.7 ms (P95).",
    futureImprovements:
      "Add Kafka for durable event streaming and replay capability. Implement ML-based route optimization using historical delivery data. Build driver mobile app with offline-first architecture. Add multi-tenant support for fleet management SaaS deployment.",
    stack: [
      "Node.js",
      "Express",
      "Socket.IO",
      "BullMQ",
      "Redis",
      "PostgreSQL",
      "Prisma",
      "Docker",
      "React",
    ],
    challenges: [
      "Achieving sub-second telemetry propagation by streaming driver positions through Socket.IO + Redis Pub/Sub instead of polling the database",
      "Implementing atomic Redis mutex locks to prevent race conditions during concurrent order assignments",
      "Reducing GET /api/orders P95 latency from 2.6 s to 7.7 ms with Redis read-through caching and composite PostgreSQL indexes",
    ],
    decisions: [
      "Chose Node.js + Socket.IO for a unified JavaScript event loop and native BullMQ integration",
      "Used Redis GEO primitives for O(log N) proximity searches instead of PostGIS to keep the stack unified",
      "Offloaded speed-spike and driver-fatigue detection to BullMQ workers so the Socket.IO telemetry stream is never blocked",
    ],
    github: "https://github.com/Flamekaiser17/TrackHive",
    demo: "https://trackhive-frontend.onrender.com",
    featured: true,
    database: "PostgreSQL",
    apiCount: "25+",
    repositorySize: "~6K LoC",
    stats: [
      { label: "Simulated Agents", value: "50+" },
      { label: "Avg Latency", value: "7.7 ms" },
      { label: "Cache Speedup", value: "337x" }
    ]
  },
];

function dedupeStack(items: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const raw of items) {
    const item = raw.trim();
    if (!item) continue;

    const normalized = item
      .toLowerCase()
      .replace(/\.js$/i, "")
      .replace(/\s+19$/i, "")
      .replace(/\s*\([^)]*\)\s*/g, "")
      .trim();

    if (seen.has(normalized)) continue;
    seen.add(normalized);
    result.push(item);
  }

  return result;
}

export const PROJECTS: Project[] = portfolioData.projects.length
  ? portfolioData.projects.map((project) => {
      const existing = STATIC_PROJECTS.find(
        (item) => item.slug === project.slug,
      );
      const repository = project.repository;
      const repositoryStack = [
        ...(repository?.language ? [repository.language] : []),
        ...(repository?.topics ?? []),
      ];
      // Use static stats only — never append GitHub stars (shows "0" for private/new repos)
      const stats = existing?.stats ?? [];

      return {
        ...existing,
        title: project.title,
        slug: project.slug,
        shortSummary: existing?.shortSummary,
        description:
          repository?.readmeSummary ||
          repository?.description ||
          project.description,
        longDescription:
          existing?.longDescription ?? project.description,
        problemStatement: existing?.problemStatement ?? "",
        architecture: existing?.architecture ?? "",
        architectureFlow: existing?.architectureFlow,
        architecturePattern: existing?.architecturePattern ?? "",
        scalability: existing?.scalability ?? "",
        futureImprovements: existing?.futureImprovements ?? "",
        stack: dedupeStack([
          ...(existing?.stack ?? []),
          ...project.stack,
          ...repositoryStack,
        ]),
        resumeHighlights: project.highlights,
        challenges: existing?.challenges ?? [],
        decisions: existing?.decisions ?? [],
        github: repository?.url ?? existing?.github,
        demo: existing?.demo,
        caseStudy: existing?.caseStudy,
        featured: true,
        database: existing?.database,
        apiCount: existing?.apiCount,
        repositorySize: existing?.repositorySize,
        stats,
      };
    })
  : STATIC_PROJECTS;

// ─── Engineering Interests ───────────────────────────────────
export const ENGINEERING_INTERESTS: EngineeringInterest[] = [
  {
    title: "Distributed Systems",
    description: "Designing systems that maintain consistency and availability across multiple nodes, handling partial failures gracefully.",
  },
  {
    title: "Caching & Redis",
    description: "Implementing cache-aside patterns, pub/sub messaging, geospatial indexing, and distributed locking with Redis.",
  },
  {
    title: "REST API Design",
    description: "Building well-structured, versioned APIs with proper error handling, rate limiting, and documentation.",
  },
  {
    title: "Microservices",
    description: "Decomposing monoliths into independently deployable services with clear boundaries and async communication.",
  },
  {
    title: "Docker & Containers",
    description: "Containerizing multi-service architectures for consistent deployments and environment parity.",
  },
  {
    title: "AWS Cloud",
    description: "Leveraging managed cloud services for compute, storage, and networking at scale.",
  },
  {
    title: "Scalability Patterns",
    description: "Horizontal scaling, connection pooling, load balancing, and database sharding strategies.",
  },
  {
    title: "System Design",
    description: "Architecting end-to-end systems with focus on reliability, latency, throughput, and data integrity.",
  },
  {
    title: "AI Engineering",
    description: "Building AI-powered applications with LLM integration, prompt engineering, and intelligent automation.",
  },
];

// ─── Experience ──────────────────────────────────────────────
const STATIC_EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Technical Member",
    organization: "CRISPR Technical Club",
    description:
      "Active contributor to IIIT Nagpur's premier technical community. Collaborated on engineering projects, participated in hackathons, and engaged in peer-driven technical discussions covering systems programming, web development, and emerging technologies.",
    type: "technical",
  },
  {
    role: "Member",
    organization: "ORATOR Public Speaking Club",
    description:
      "Developed communication and presentation skills through structured public speaking practice. Participated in debates, impromptu speaking sessions, and technical presentation workshops — building the ability to articulate complex engineering concepts clearly.",
    type: "leadership",
  },
];

export const EXPERIENCE: ExperienceEntry[] = portfolioData.experience.length
  ? portfolioData.experience.map((entry) => {
      if (entry.type !== "technical" && entry.type !== "leadership") {
        throw new Error(`Unknown experience type in generated data: ${entry.type}`);
      }
      return { ...entry, type: entry.type };
    })
  : STATIC_EXPERIENCE;

export const CERTIFICATIONS = portfolioData.certifications;

// ─── Timeline ────────────────────────────────────────────────
export const TIMELINE: TimelineEntry[] = [
  {
    year: "2023",
    title: "Started B.Tech at IIIT Nagpur",
    description: "Began studying Electronics & Communication Engineering. Quickly pivoted focus to software engineering and backend development.",
    type: "education",
  },
  {
    year: "2024",
    title: "Built VidCore",
    description: "Engineered a YouTube-inspired backend with Node.js, Express 5, and MongoDB. First deep dive into production API design and authentication systems.",
    type: "project",
  },
  {
    year: "2024",
    title: "Built ScaleCart",
    description: "Developed a full-stack e-commerce platform with atomic transactions, Redis caching, NLP search, and PDF invoice generation.",
    type: "project",
  },
  {
    year: "2025",
    title: "Built TrackHive",
    description: "Architected a real-time fleet dispatch platform with WebSocket telemetry, distributed task queues, and automated anomaly detection.",
    type: "project",
  },
  {
    year: "2025",
    title: "Joined CRISPR & ORATOR",
    description: "Became active in IIIT Nagpur's technical and public speaking communities. Contributing to engineering discussions and building communication skills.",
    type: "leadership",
  },
  {
    year: "Now",
    title: "Deepening Systems Knowledge",
    description: "Currently focused on system design, Kubernetes, AWS cloud architecture, LLMs, and distributed systems patterns.",
    type: "learning",
  },
];

// ─── Currently Learning ─────────────────────────────────────
export const CURRENT_LEARNING = [
  "System Design",
  "Kubernetes",
  "AWS",
  "Large Language Models",
  "Distributed Systems",
  "Microservices Architecture",
];

// ─── Social Links ────────────────────────────────────────────
export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/Flamekaiser17",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/shivansh-rajput-03b65928a/",
    icon: "linkedin",
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/rajshivansh/",
    icon: "code",
  },
  {
    name: "Email",
    url: "mailto:rajputsinghshiv17@gmail.com",
    icon: "mail",
  },
];

// ─── Impact Metrics ──────────────────────────────────────────
export const STATS = [
  {
    label: "Avg API Latency",
    detail: "TrackHive",
    value: 7.7,
    decimals: 1,
    suffix: "ms",
  },
  {
    label: "Prompt Reduction",
    detail: "VidCore",
    value: 93,
    decimals: 0,
    suffix: "%",
  },
  {
    label: "REST APIs Shipped",
    detail: "Production",
    value: 41,
    decimals: 0,
    suffix: "",
  },
];
