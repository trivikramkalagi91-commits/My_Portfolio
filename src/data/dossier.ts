export interface CaseFile {
  id: string;
  exhibit: string;
  title: string;
  tagline: string;
  badge: string;
  award?: string;
  year: string;
  category: ("PODIUM" | "AI / ML" | "SECURITY")[];
  rotation: number; // slight natural tilt in degrees for the evidence board
  myRole: string;
  problem: string;
  build: string;
  outcome: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  accentLabel: string;
}

export interface HackathonWin {
  id: string;
  rank: string;
  event: string;
  location: string;
  date: string;
  project: string;
  role: string;
  summary: string;
  certificateUrl?: string; // Preview image for certificate scan
  certificatePdfUrl?: string; // Original PDF download/view link
  certificateId?: string;
  photoUrl?: string; // Podium / award ceremony photo
  projectUrl?: string;
  rotation: number;
}

export interface UpstreamRepo {
  name: string;
  owner: string;
  mergedCount: number;
  area: string;
  prs: { number: number; label: string; url: string; date: string }[];
}

export interface TimelineEntry {
  date: string;
  stamp: string;
  title: string;
  note: string;
  highlight?: boolean;
}

export const PROFILE = {
  name: "Trivikram Kalagi",
  handle: "trivikramkalagi91-commits",
  caseId: "TVK-2027",
  role: "AI / GenAI Builder · B.Tech CSIT",
  university: "REVA University, Bengaluru",
  graduation: "2025 – 2029",
  sgpa: "9.74",
  sgpaDetail: "Sem 1: 9.8 · Sem 2: 9.67",
  location: "Bengaluru, IN",
  goal: "Seeking a Machine Learning / GenAI Engineering Internship for 2027",
  email: "trivikramkalagi91@gmail.com",
  github: "https://github.com/trivikramkalagi91-commits",
  linkedin: "https://www.linkedin.com/in/trivikram-kalagi-571289371",
  leetcode: "https://leetcode.com/u/Trivikram17",
  leetcodeSolved: 89,
  portfolio: "https://my-portfolio-tvk3.vercel.app",
  resumeUrl: "/Trivikram_Kalagi_Resume.pdf",
  stats: {
    podiums: "4×",
    mergedPrs: 19,
    gssocRank: "Top 250",
    contributionsFallback: 420,
    activeDaysFallback: 72,
  },
  aboutLines: [
    "Second-year CSIT student at REVA University (9.74 SGPA) building practical AI & GenAI systems that ship under pressure.",
    "4× hackathon podium finisher as team lead — from MCP dependency graphs in FalkorDB to local WebAssembly AI guardrails.",
    "Top 250 contributor in GirlScript Summer of Code '26 with 19 merged pull requests across 4 upstream repositories.",
  ],
  skills: {
    keycaps: [
      { code: "Py", label: "Python", sub: "Language", tone: "blue" as const },
      { code: "C", label: "C", sub: "Language", tone: "slate" as const },
      { code: "C++", label: "C++", sub: "DSA · Language", tone: "crimson" as const },
      { code: "SQL", label: "SQL", sub: "Language", tone: "gold" as const },
      { code: "PG", label: "PostgreSQL", sub: "Database", tone: "blue" as const },
      { code: "NP", label: "NumPy", sub: "Library", tone: "teal" as const },
      { code: "PD", label: "Pandas", sub: "Library", tone: "indigo" as const },
      { code: "n8n", label: "n8n", sub: "Automation", tone: "crimson" as const },
      { code: "Git", label: "Git & GitHub", sub: "Tooling", tone: "slate" as const },
      { code: "AI", label: "AI-Dev", sub: "Workflows", tone: "gold" as const },
    ],
    abilities: [
      "LLM Systems & Guardrails",
      "Model Context Protocol (MCP)",
      "Graph & Spatial RAG",
      "Full-Stack Prototyping",
      "Open-Source Engineering",
      "Short-Form Video & Design",
    ],
    softTags: ["problem solving", "ship fast", "team lead", "verify always"],
    tools: [
      "TypeScript",
      "JavaScript",
      "MCP",
      "FalkorDB",
      "ts-morph",
      "WebAssembly",
      "Manifest V3",
      "Next.js",
      "React",
      "FastAPI",
      "ML-KEM-768",
      "DynamoDB",
      "Gemini",
      "NetworkX",
      "Canva",
      "CapCut",
    ],
  },
};

export const EXPERIENCE_RECEIPT = [
  {
    role: "Open Source Contributor",
    org: "GirlScript Summer of Code '26",
    date: "May–Sep 2026",
    highlight: true,
    note: "Top 250 rank · 19 PRs merged",
  },
  {
    role: "Media & Design Coordinator",
    org: "AiFi AI/ML Club, SoCIT",
    date: "Nov 2025–26",
    highlight: false,
    note: "Reels, posters & club growth",
  },
  {
    role: "B.Tech CSIT (9.74 SGPA)",
    org: "REVA University, Bengaluru",
    date: "2025–2029",
    highlight: false,
    note: "Sem 1: 9.8 · Sem 2: 9.67",
  },
  {
    role: "4× Hackathon Team Lead",
    org: "National & College Events",
    date: "2026",
    highlight: false,
    note: "Sarvam · YC × Moss · Katha+",
  },
];

export const CASE_FILES: CaseFile[] = [
  {
    id: "ripple",
    exhibit: "EXH-01",
    title: "Ripple",
    tagline: "Dependency graph MCP server for AI coding agents",
    badge: "2ND PLACE · SARVAM",
    award: "2nd Place — Sarvam Hackathon, REVA University",
    year: "Nov 2026",
    category: ["PODIUM", "AI / ML"],
    rotation: -2.2,
    myRole:
      "Team Lead — drove system architecture, FalkorDB graph schema, change-impact workflow, and AI-assisted backend core.",
    problem:
      "AI coding agents frequently break distant modules because they edit files blindly without understanding how imports cascade across a real repository.",
    build:
      "Built an MCP server using TypeScript, ts-morph, and FalkorDB that parses a codebase's import graph, calculates blast radius, and returns a safe edit order before any refactor happens.",
    outcome:
      "Took 2nd place at the Sarvam Hackathon (REVA University) leading the team, winning ₹7,500 in Sarvam AI credits, and deployed live on Embarko and Vercel.",
    stack: ["TypeScript", "MCP", "FalkorDB", "ts-morph"],
    repoUrl: "https://github.com/trivikramkalagi91-commits/Ripple",
    liveUrl: "https://ripple.embarko.app",
    accentLabel: "LEAD BUILDER",
  },
  {
    id: "litigo",
    exhibit: "EXH-02",
    title: "Litigo",
    tagline: "Zero-latency local AI rule enforcer in WebAssembly",
    badge: "3RD PLACE · YC × MOSS",
    award: "3rd Place — YC Fall 2026 × Moss, AI House Bangalore",
    year: "Oct 2026",
    category: ["PODIUM", "AI / ML", "SECURITY"],
    rotation: 1.8,
    myRole:
      "Team Lead — led product & system architecture, local WebAssembly rule-matching flow, and AI-assisted backend core.",
    problem:
      "AI chatbots ignore user formatting, tone, and policy rules mid-conversation, and server-side guardrails add unacceptable streaming latency and privacy risk.",
    build:
      "Engineered a Manifest V3 Chrome Extension paired with a Next.js portal. Runs 128-d vector cosine similarity inside local WebAssembly memory (moss.wasm) at sub-1ms P50 latency across ChatGPT, Claude, Gemini, and more.",
    outcome:
      "Won 3rd place at YC Fall 2026 × Moss Hackathon at AI House Bangalore as team lead. Top-starred repo on GitHub (6 ★).",
    stack: ["JavaScript", "WebAssembly", "Manifest V3", "Next.js"],
    repoUrl: "https://github.com/trivikramkalagi91-commits/Litigo",
    liveUrl: "https://litigo-ai.vercel.app",
    accentLabel: "6 ★ GITHUB",
  },
  {
    id: "checkmate",
    exhibit: "EXH-03",
    title: "CheckMate",
    tagline: "Post-quantum zero-trust access guard & killswitch",
    badge: "YUGAANTAR DEVFORGE",
    year: "Nov 2026",
    category: ["SECURITY"],
    rotation: -1.4,
    myRole:
      "Team Lead — designed zero-trust revocation architecture, ML-KEM-768 protection flow, and AI-assisted backend core.",
    problem:
      "When an identity token is compromised, slow session invalidation leaves sensitive reads exposed — and classical key exchange faces future quantum threats.",
    build:
      "Built a zero-trust access guard protecting data reads with NIST post-quantum key encapsulation (ML-KEM-768), HMAC-SHA-256 proofs, DynamoDB state, and a sub-millisecond emergency revocation killswitch.",
    outcome:
      "Delivered a complete Track 4 validator-passing SecOps console, threat model, and live emergency killswitch demo.",
    stack: ["Python", "JavaScript", "ML-KEM-768", "DynamoDB"],
    repoUrl: "https://github.com/trivikramkalagi91-commits/CheckMate",
    liveUrl: "https://checkmateee.vercel.app",
    accentLabel: "PQC GUARD",
  },
  {
    id: "siddhi",
    exhibit: "EXH-04",
    title: "SIDDHI 2.0",
    tagline: "AI crime analytics for Karnataka State Police",
    badge: "KSP DATATHON '26",
    year: "Aug 2026",
    category: ["AI / ML"],
    rotation: 2.1,
    myRole:
      "Team Lead — architected the Triple-Lens analytics backend, API failover pipeline, and AI-assisted RAG/graph core.",
    problem:
      "Investigators sift through fragmented FIR records manually, making it slow to spot repeat offender links and emerging geographic crime hotspots.",
    build:
      "Created a Triple-Lens investigative dashboard translating English and Kannada natural-language queries into evidence-backed RAG answers, NetworkX/D3 criminal association graphs, and Leaflet/DBSCAN spatial hotspot maps.",
    outcome:
      "Engineered for zero infrastructure cost with 3-key Gemini API failover and SQL injection protection.",
    stack: ["Python", "FastAPI", "Gemini", "NetworkX", "DBSCAN"],
    repoUrl: "https://github.com/trivikramkalagi91-commits/SIDDHI",
    accentLabel: "2 ★ GITHUB",
  },
  {
    id: "tathya",
    exhibit: "EXH-05",
    title: "Tathya",
    tagline: "Self-healing market intelligence web scraper",
    badge: "SCRAPE-VERSE · BRIGHT DATA",
    year: "Aug 2026",
    category: ["AI / ML"],
    rotation: -1.7,
    myRole:
      "Team Lead — architected self-healing scraper orchestration, health-scoring engine, and AI-assisted backend core.",
    problem:
      "Production scrapers silently break whenever financial news websites alter their DOM structure, corrupting downstream market pipelines.",
    build:
      "Built on Bright Data Scraper Studio with an automated health scoring engine that detects layout drift, generates AI-powered CSS selector repairs, verifies them, and restores pipeline health automatically.",
    outcome:
      "Shipped live UI console + Render FastAPI backend for Scrape-Verse (WeMakeDevs × Bright Data). 5 ★ on GitHub.",
    stack: ["Python", "Bright Data", "FastAPI", "React"],
    repoUrl: "https://github.com/trivikramkalagi91-commits/TATHYA",
    liveUrl: "https://tathya-tvk3.vercel.app",
    accentLabel: "5 ★ GITHUB",
  },
  {
    id: "kisan",
    exhibit: "EXH-06",
    title: "Kisan Platform",
    tagline: "AI-powered farmer advisory & crop workflows",
    badge: "TOP 3 · KATHA HACKATHON",
    award: "Top 3 Innovation Award — Katha Hackathon",
    year: "Apr 2026",
    category: ["PODIUM", "AI / ML"],
    rotation: 1.5,
    myRole:
      "Team Lead — shaped overall architecture, advisory workflow logic, and AI-assisted backend core.",
    problem:
      "Smallholder farmers need timely, localized guidance on crop health, schemes, and market decisions without navigating clunky portals.",
    build:
      "Built an end-to-end MERN advisory platform integrating LLM-assisted guidance workflows and accessible mobile-first interfaces.",
    outcome:
      "Awarded Top 3 Innovation Award at Katha Hackathon and deployed live on Vercel.",
    stack: ["JavaScript", "MongoDB", "Express", "React", "Node.js"],
    repoUrl: "https://github.com/trivikramkalagi91-commits/Kisan_Platform",
    liveUrl: "https://kisan-platform-nu.vercel.app",
    accentLabel: "EARLY BREAKOUT",
  },
];

export const UPSTREAM_REPOS: UpstreamRepo[] = [
  {
    owner: "deekshithgowda85",
    name: "SecDev",
    mergedCount: 8,
    area: "Security & Sandbox Infrastructure",
    prs: [
      { number: 159, label: "remove unused HttpSession & cookie utilities", url: "https://github.com/deekshithgowda85/SecDev/pull/159", date: "2026-07-16" },
      { number: 138, label: "resolve build & lint errors (#125)", url: "https://github.com/deekshithgowda85/SecDev/pull/138", date: "2026-06-30" },
      { number: 126, label: "consolidate duplicated security HTTP client", url: "https://github.com/deekshithgowda85/SecDev/pull/126", date: "2026-06-21" },
      { number: 92, label: "intelligent RAM/CPU sizing for E2B sandboxes", url: "https://github.com/deekshithgowda85/SecDev/pull/92", date: "2026-06-05" },
      { number: 85, label: "trigger strict Inngest CI edge workflow", url: "https://github.com/deekshithgowda85/SecDev/pull/85", date: "2026-06-02" },
      { number: 79, label: "extract crypto helpers & AES-256-GCM tests", url: "https://github.com/deekshithgowda85/SecDev/pull/79", date: "2026-05-31" },
      { number: 55, label: "fix email readonly placeholder", url: "https://github.com/deekshithgowda85/SecDev/pull/55", date: "2026-05-29" },
      { number: 33, label: "remove hardcoded profile fallback defaults", url: "https://github.com/deekshithgowda85/SecDev/pull/33", date: "2026-05-29" },
    ],
  },
  {
    owner: "utksh1",
    name: "SecuScan",
    mergedCount: 4,
    area: "Security Scanner & Refactoring",
    prs: [
      { number: 1652, label: "decompose plugin loader & command validation", url: "https://github.com/utksh1/SecuScan/pull/1652", date: "2026-07-07" },
      { number: 1239, label: "refactor TaskExecutor complexity (#1155)", url: "https://github.com/utksh1/SecuScan/pull/1239", date: "2026-06-24" },
      { number: 950, label: "upgrade esbuild (patch GHSA-gv7w-rqvm-qjhr)", url: "https://github.com/utksh1/SecuScan/pull/950", date: "2026-06-15" },
      { number: 922, label: "resolve TIME_MATRIX / DELETE_RECORD UI overlap", url: "https://github.com/utksh1/SecuScan/pull/922", date: "2026-06-15" },
    ],
  },
  {
    owner: "reframe-oss",
    name: "reframe",
    mergedCount: 4,
    area: "Open-Source Video Editor",
    prs: [
      { number: 1072, label: "fix duplicate trailing timeline timestamps", url: "https://github.com/reframe-oss/reframe/pull/1072", date: "2026-08-14" },
      { number: 931, label: "add native video sharing via Web Share API", url: "https://github.com/reframe-oss/reframe/pull/931", date: "2026-05-23" },
      { number: 815, label: "accessible theme-aware SVG brand logo", url: "https://github.com/reframe-oss/reframe/pull/815", date: "2026-05-21" },
      { number: 511, label: "improve EXPORT button light-mode contrast", url: "https://github.com/reframe-oss/reframe/pull/511", date: "2026-05-18" },
    ],
  },
  {
    owner: "ronisarkarexe",
    name: "story-spark-ai",
    mergedCount: 3,
    area: "ML Pipeline & Frontend",
    prs: [
      { number: 3047, label: "reduce cyclomatic complexity in story detector", url: "https://github.com/ronisarkarexe/story-spark-ai/pull/3047", date: "2026-06-17" },
      { number: 2006, label: "enforce border-box layout constraints", url: "https://github.com/ronisarkarexe/story-spark-ai/pull/2006", date: "2026-06-02" },
      { number: 1259, label: "add brand logo to navigation header", url: "https://github.com/ronisarkarexe/story-spark-ai/pull/1259", date: "2026-05-31" },
    ],
  },
];

export const HACKATHON_WINS: HackathonWin[] = [
  {
    id: "sarvam",
    rank: "2ND PLACE · ₹7,500 CREDITS",
    event: "Sarvam Hackathon",
    location: "REVA University, Bengaluru",
    date: "Nov 2026",
    project: "Ripple",
    role: "Team Lead · Architecture & AI-Assisted Backend Core",
    summary:
      "Won 2nd place and ₹7,500 in Sarvam AI credits building an MCP server that maps codebase imports into a FalkorDB graph so AI coding agents see blast radius and safe edit order.",
    photoUrl: "/certificates/sarvam-photo.jpg",
    projectUrl: "https://ripple.embarko.app",
    rotation: -1.4,
  },
  {
    id: "yc-moss",
    rank: "3RD PLACE · ₹9,500",
    event: "YC Fall 2026 × Moss Hackathon",
    location: "AI House Bangalore × HiDevs",
    date: "Sep 2026",
    project: "Litigo",
    role: "Team Lead · Architecture & AI-Assisted Backend Core",
    summary:
      "The Zero-Latency Builder Sprint. Chrome Extension (Manifest V3) enforcing custom AI rules locally via 128-d cosine similarity in WebAssembly (moss.wasm).",
    photoUrl: "/certificates/yc-moss-photo.jpg",
    certificateUrl: "/certificates/yc-moss-cert.png",
    certificatePdfUrl: "/certificates/yc-moss-cert.pdf",
    certificateId: "HiDevs/Moss/2026/09/W004",
    projectUrl: "https://litigo-ai.vercel.app",
    rotation: 1.2,
  },
  {
    id: "katha",
    rank: "TOP 3 AWARD",
    event: "Katha Hackathon 2026",
    location: "REVA Univ · GDG × OSCode",
    date: "Apr 2026",
    project: "Kisan Platform",
    role: "Team Lead · Architecture & AI-Assisted Backend Core",
    summary:
      "24-hour social impact hackathon organized by School of CSE, REVA University with GDG on Campus & OSCode (Apr 10–11, 2026). Built Kisan Platform on the MERN stack.",
    photoUrl: "/certificates/katha-photo.jpg",
    certificateUrl: "/certificates/katha-cert.png",
    projectUrl: "https://kisan-platform-nu.vercel.app",
    rotation: -1.0,
  },
  {
    id: "one-click-saga",
    rank: "2ND PRIZE",
    event: "One Click Saga · Engineers' Day",
    location: "REVA University, Bengaluru",
    date: "Sep 2026",
    project: "Competition Entry",
    role: "Team Lead · Architecture & AI-Assisted Backend Core",
    summary:
      "Secured 2nd Prize in One Click Saga, organized by the Faculty of Engineering & Technology on Engineers' Day 2026 (Sep 23, 2026). Certificate signed by Chancellor Dr. P. Shyama Raju.",
    certificateUrl: "/certificates/one-click-saga-cert.png",
    rotation: 1.5,
  },
];

export const STORY_TIMELINE: TimelineEntry[] = [
  {
    date: "SEP 2025",
    stamp: "CHAPTER 01",
    title: "Entered REVA University — B.Tech CSIT",
    note: "Started strong with a 9.8 SGPA in Semester 1 (9.74 average across year one).",
  },
  {
    date: "NOV 2025",
    stamp: "CHAPTER 02",
    title: "Joined AiFi AI/ML Club as Design Coordinator",
    note: "Blended engineering with visual storytelling — reels, posters, and campus AI events.",
  },
  {
    date: "MAY 2026",
    stamp: "CHAPTER 03",
    title: "GSSoC '26 & Katha Hackathon Top 3",
    note: "Began merging production fixes upstream while shipping Kisan Platform for a podium finish.",
  },
  {
    date: "AUG 2026",
    stamp: "CHAPTER 04",
    title: "Shipped SIDDHI 2.0, Tathya & 19th Merged PR",
    note: "Climbed into the Top 250 of GSSoC '26 while building crime analytics and self-healing scrapers.",
  },
  {
    date: "OCT 2026",
    stamp: "CHAPTER 05",
    title: "3rd Place — YC Fall '26 × Moss Hackathon",
    note: "Led the team that built Litigo, running AI rule matching locally in WebAssembly.",
    highlight: true,
  },
  {
    date: "NOV 2026",
    stamp: "CHAPTER 06",
    title: "2nd Place — Sarvam Hackathon & CheckMate",
    note: "Shipped Ripple (MCP + FalkorDB graph) and CheckMate (ML-KEM-768 zero-trust guard) in rapid sprints.",
    highlight: true,
  },
  {
    date: "2027",
    stamp: "NEXT CASE",
    title: "Open for ML / GenAI Engineering Internships",
    note: "Looking for a high-trust team building real AI products, agents, or developer infrastructure.",
    highlight: true,
  },
];
