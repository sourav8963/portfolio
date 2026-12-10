export type ProjectCategory = "Full Stack" | "AI / ML" | "Tools";

export type ArchitectureNode = {
  label: string;
  detail: string;
  layer: "client" | "api" | "realtime" | "data" | "ml";
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  featured: boolean;
  period?: string;
  stack: string[];
  repo?: string;
  repoPrivate?: boolean;
  live?: string;
  /** Screenshot under /public, or undefined to render the authored cover. */
  image?: { src: string; alt: string };
  highlights?: { value: string; label: string }[];
  features: string[];
  overview?: string;
  problem?: string;
  solution?: string;
  architecture?: ArchitectureNode[];
  challenges?: { title: string; body: string }[];
  outcomes?: string[];
};

export const projects: Project[] = [
  {
    slug: "collabsphere",
    title: "CollabSphere",
    tagline: "Real-time collaboration & team workspace",
    description:
      "An all-in-one real-time workspace: multi-tenant teams, tasks, document sharing, live chat with presence, peer-to-peer video calls and an AI workspace assistant.",
    category: "Full Stack",
    featured: true,
    period: "Apr 2026 – Present",
    stack: ["React.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "Socket.io", "WebRTC"],
    repoPrivate: true,
    features: [
      "Multi-tenant workspaces with role-based access control (RBAC)",
      "Task management for teams",
      "Document sharing inside each workspace",
      "Real-time messaging and online presence over Socket.io",
      "Peer-to-peer video calling with WebRTC",
      "AI-powered workspace assistant",
      "REST APIs for workspaces, members, tasks and documents",
    ],
    overview:
      "CollabSphere brings the tools a small team juggles — chat, tasks, documents and calls — into one workspace. Built during my internship at Unified Mentor and still in active development.",
    problem:
      "Teams split their day between a chat app, a task board, a file drive and a video tool. Context gets lost between them, and access rules have to be managed four times.",
    solution:
      "A single multi-tenant workspace where every member's role decides what they can see and do, and where messaging, presence and calls happen in real time next to the tasks and documents they are about.",
    architecture: [
      { label: "React + TypeScript client", detail: "Workspace UI, chat, task board, call view", layer: "client" },
      { label: "Express REST API", detail: "Auth, RBAC middleware, workspaces, tasks, documents", layer: "api" },
      { label: "Socket.io gateway", detail: "Messages, presence, call signalling", layer: "realtime" },
      { label: "WebRTC peers", detail: "Browser-to-browser audio/video", layer: "realtime" },
      { label: "PostgreSQL + Prisma", detail: "Tenants, members, roles, tasks, documents", layer: "data" },
    ],
    challenges: [
      {
        title: "Tenant isolation",
        body: "Every query has to be scoped to the caller's workspace and role. Access checks live in API middleware so no route can forget them.",
      },
      {
        title: "Real-time state",
        body: "Chat, presence and call signalling share one Socket.io connection per client, kept separate from the REST API that owns persistent data.",
      },
      {
        title: "Peer-to-peer calls",
        body: "WebRTC carries media directly between browsers; the server only relays the signalling needed to connect them.",
      },
    ],
    outcomes: [
      "Working multi-tenant workspace with RBAC, tasks, documents, chat, presence and video calls.",
      "Repository is private — code walkthrough available on request.",
    ],
  },
  {
    slug: "finsight",
    title: "FinSight",
    tagline: "Financial habit builder & wealth growth tracker",
    description:
      "A MERN personal-finance platform for building money habits: income and expenses, savings goals, investments, bills, habit streaks and wealth analytics with charts and CSV export.",
    category: "Full Stack",
    featured: true,
    period: "Feb 2026 – Present",
    stack: ["React.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT", "Recharts"],
    repo: "https://github.com/sourav8963/fin-sight",
    // Live demo (fin-sight-gamma-smoky.vercel.app) returned DEPLOYMENT_NOT_FOUND in Dec 2026; re-add `live` once redeployed.
    features: [
      "JWT authentication with bcrypt password hashing and protected routes",
      "Role-based access (user / admin) with an admin dashboard",
      "Income and expense tracking with categories, search and filters",
      "Savings goals with contributions, deadlines and progress",
      "Habit tracker with daily check-ins and streaks",
      "Investment portfolio and bills with due-date tracking",
      "Interactive charts, monthly reports and CSV export",
    ],
    overview:
      "Most budgeting apps stop at recording what you spent. FinSight focuses on building the habits that change it: it tracks money and behaviour together, then shows progress over time.",
    problem:
      "Spending, savings, investments and bills usually live in different places, so it is hard to see whether your habits are actually improving your financial position.",
    solution:
      "One dashboard that connects daily habits to goals and wealth: transactions, goals, investments and bills feed shared analytics, with streaks that reward consistency.",
    architecture: [
      { label: "React + TypeScript client", detail: "Zustand state, React Hook Form, Recharts · Vercel", layer: "client" },
      { label: "Express REST API", detail: "JWT auth, express-validator, Helmet, rate limiting · Render", layer: "api" },
      { label: "MongoDB Atlas", detail: "Mongoose models for users, transactions, goals, habits, bills", layer: "data" },
    ],
    challenges: [
      {
        title: "Securing a finance API",
        body: "Passwords are hashed with bcrypt, sessions use JWT, inputs are validated with express-validator, and Helmet plus a rate limiter harden every route.",
      },
      {
        title: "Analytics from raw entries",
        body: "Monthly summaries, goal progress and wealth snapshots are computed from the same transaction data, so every chart agrees with every list.",
      },
    ],
    outcomes: [
      "Deployment setup: frontend on Vercel, API on Render, database on MongoDB Atlas.",
      "Open source on GitHub with a full feature list and setup guide.",
    ],
  },
  {
    slug: "leaf-disease-classification",
    title: "Multi-Plant Leaf Disease Classification",
    tagline: "Hybrid CNN + handcrafted-feature image classifier",
    description:
      "Identifies diseases across corn, guava and rice leaves by combining EfficientNetB0 deep features with HOG, GLCM and LBP handcrafted features.",
    category: "AI / ML",
    featured: true,
    stack: ["Python", "PyTorch", "EfficientNetB0", "OpenCV", "Scikit-learn", "CNN", "HOG", "GLCM", "LBP"],
    highlights: [
      { value: "95.69%", label: "test accuracy (EfficientNetB0)" },
      { value: "13", label: "disease / healthy classes" },
      { value: "10,979", label: "images in original dataset" },
    ],
    features: [
      "Classifies 13 disease and healthy classes across three crops",
      "EfficientNetB0 transfer learning in PyTorch",
      "Handcrafted texture and shape features: HOG, GLCM and LBP via OpenCV",
      "Hybrid pipeline combining CNN and handcrafted features",
      "Evaluation with scikit-learn metrics",
    ],
    overview:
      "A computer-vision project that detects leaf diseases in three crops — corn, guava and rice — from a single photo of a leaf.",
    problem:
      "Spotting crop disease early needs an expert eye that most farmers do not have on hand. Many diseases look alike, and one model has to tell them apart across three different plants.",
    solution:
      "A hybrid classifier: EfficientNetB0 learns deep visual features, while HOG, GLCM and LBP capture edge, texture and local-pattern cues that help separate visually similar diseases.",
    architecture: [
      { label: "Image preprocessing", detail: "OpenCV resizing and normalisation", layer: "data" },
      { label: "EfficientNetB0 (PyTorch)", detail: "Transfer-learned deep features", layer: "ml" },
      { label: "Handcrafted features", detail: "HOG · GLCM · LBP", layer: "ml" },
      { label: "Classifier & evaluation", detail: "13 classes, scikit-learn metrics", layer: "api" },
    ],
    outcomes: [
      "95.69% test accuracy using EfficientNetB0.",
      "13 disease / healthy classes from 10,979 images in the original dataset.",
    ],
  },
  {
    slug: "renteasy",
    title: "RentEasy",
    tagline: "Furniture & appliance rental platform",
    description:
      "A TypeScript monorepo rental marketplace with customer, vendor and admin roles, credits and referrals, checkout, and Docker-based deployment.",
    category: "Full Stack",
    featured: false,
    stack: ["TypeScript", "React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Docker"],
    repo: "https://github.com/sourav8963/RentEasy",
    features: [
      "Role-based controls for customers, vendors and admins",
      "Credit and referral system",
      "JWT-authenticated REST API in TypeScript",
      "Dockerfiles and Docker Compose for deployment",
    ],
  },
  {
    slug: "cybersecurity-toolkit",
    title: "Cybersecurity Toolkit",
    tagline: "Password, encryption, hashing & link tools",
    description:
      "An all-in-one security toolkit: password strength and crack-time estimates, AES file encryption, multi-algorithm hashing and a phishing-link risk scanner.",
    category: "Tools",
    featured: false,
    stack: ["Next.js", "Tailwind CSS", "Node.js", "Express.js", "CryptoJS"],
    repo: "https://github.com/sourav8963/cybersecurity-toolkit",
    live: "https://cybersecurity-toolkit.vercel.app",
    image: { src: "/projects/cybersecurity-toolkit.png", alt: "Cybersecurity Toolkit dashboard showing the tool sidebar and security engine overview" },
    features: [
      "Password strength analysis with zxcvbn",
      "AES-256 file encryption and decryption",
      "MD5 / SHA-1 / SHA-256 / SHA-512 hash generation",
      "Heuristic phishing-URL risk scoring",
    ],
  },
  {
    slug: "tubeflow",
    title: "TubeFlow",
    tagline: "Chrome extension + local Node.js downloader",
    description:
      "A Chrome extension backed by a local Node.js server that scans playlists, lets you pick videos and quality, and streams real-time progress with Server-Sent Events.",
    category: "Tools",
    featured: false,
    stack: ["JavaScript", "Node.js", "Chrome Extension", "SSE", "FFmpeg"],
    repo: "https://github.com/sourav8963/TubeFLow",
    features: [
      "Auto-detects the active tab's playlist or video",
      "Playlist inspector with per-video selection",
      "Video and audio quality controls",
      "Live progress, speed and ETA over Server-Sent Events",
    ],
  },
  {
    slug: "nox",
    title: "Nox",
    tagline: "YouTube cinema dimmer extension",
    description:
      "A lightweight browser extension that fades YouTube to black around the player, with an animated toggle built into the player bar.",
    category: "Tools",
    featured: false,
    stack: ["JavaScript", "CSS", "Chrome Extension"],
    repo: "https://github.com/sourav8963/Nox",
    features: [
      "One-click focus mode that hides everything but the video",
      "Animated sun/moon toggle in the player controls",
      "Vanilla JavaScript and CSS, no tracking",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectCategories: ProjectCategory[] = ["Full Stack", "AI / ML", "Tools"];
