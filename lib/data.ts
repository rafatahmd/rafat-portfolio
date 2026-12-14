export const profile = {
  name: "Rafat Ahmed",
  role: "Software Engineer",
  email: "rafatahmd963@gmail.com",
  github: "https://github.com/rafatahmd",
  linkedin: "https://www.linkedin.com/in/rafat963",
  resume: "/assets/Rafat_Ahmed_Resume.pdf",
  location: "Rangpur, Bangladesh",
};

export type Stat = { num?: number; prefix?: string; suffix?: string; text?: string; label: string };

export const stats: Stat[] = [
  { num: 3, suffix: "+", label: "Years shipping production software" },
  { num: 4, label: "Roles, from intern to engineer" },
  { num: 16, prefix: "#", suffix: "/200", label: "Bdapps National Hackathon" },
  { text: "Rising Star", label: "Best Young Employee, 2024" },
];

export const roles = ["scalable products.", "clean, fast APIs.", "delightful interfaces.", "reliable systems."];

export const marquee = [
  "React", "Next.js", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "MySQL",
  "Firebase", "Cloud Functions", "MongoDB", "Redux", "React Query", "Tailwind", "MUI", "Nx",
];

export type Job = {
  title: string;
  company: string;
  dates: string;
  location: string;
  points: string[];
};

export const experience: Job[] = [
  {
    title: "Software Engineer",
    company: "Resonian INC",
    dates: "Mar 2025 — Present",
    location: "New York, USA · Remote",
    points: [
      "Collaborate with cross-functional teams to define system requirements, improving functionality and user experience.",
      "Optimise software systems to improve performance and reliability.",
      "Build feature work on MiraKey POS, a production retail point-of-sale platform.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Technext Limited",
    dates: "Jan 2025 — Mar 2025",
    location: "Sylhet, Bangladesh",
    points: [
      "Led technical development of a client-facing project, owning key implementation decisions and overall project structure.",
      "Worked directly with clients to understand requirements and align technical direction with business needs.",
      "Drove architectural decisions to keep the project scalable and maintainable.",
    ],
  },
  {
    title: "Junior Software Engineer",
    company: "Technext Limited",
    dates: "Jan 2024 — Dec 2024",
    location: "Sylhet, Bangladesh",
    points: [
      "Built and maintained scalable web apps with React, Next.js and NextUI.",
      "Designed and implemented RESTful APIs with Node.js and Express, optimising backend data flow.",
      "Used Prisma ORM to streamline complex database queries.",
      "Awarded Rising Star 2024, Best Young Employee of the year.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Technext Limited",
    dates: "Jun 2023 — Dec 2023",
    location: "Sylhet, Bangladesh",
    points: [
      "Worked with designers and senior engineers to build customised software products.",
      "Shipped features, closed security holes and resolved defects.",
    ],
  },
];

export type Featured = {
  kicker: string;
  title: string;
  summary: string;
  points: string[];
  tags: string[];
  art: "pos" | "dash" | "erp";
  live?: string;
  repo?: string;
};

export const featured: Featured[] = [
  {
    kicker: "Featured · Production · 2025 — Present",
    title: "MiraKey POS",
    summary:
      "A retail point-of-sale and store management platform covering checkout, inventory, multi-store operations, gift / point / employee cards and reporting.",
    points: [
      "Feature work in a React + TypeScript Nx monorepo using Module Federation micro-frontends.",
      "Firestore-backed domain flows (card history, transactions, store data) through a shared repository layer, with Cloud Functions for privileged operations.",
      "POS UI with MUI, React Query and Redux, including sales-side panels for employee/store cards and transaction history.",
    ],
    tags: ["React", "TypeScript", "Nx", "Module Federation", "Firebase", "Cloud Functions", "MUI", "React Query", "Redux"],
    art: "pos",
  },
  {
    kicker: "Featured · Full-stack · Live",
    title: "EMS — E-Commerce Management System",
    summary:
      "An internal ERP / CRM for e-commerce operations: customers, orders, inventory, suppliers, accounting and reporting, all in one system.",
    points: [
      "TypeScript monorepo: React + Vite client and an Express + Prisma + MySQL API with JWT auth and role-based permissions.",
      "Transactional flows are the source of truth: orders, payments, stock and supplier ledgers roll up into P&L and cash reports.",
      "AI voice order assistant: staff speak an order in Bangla, English or both; Claude reads the transcript, searches the product catalogue with a tool and fills in the order form, finding or creating the customer by phone.",
      "Real-time WhatsApp Business voice calls in the browser over WebRTC, a WhatsApp + Messenger inbox, and 6 courier APIs with a fraud / delivery success-rate check.",
      "25+ modules including CRM 360, leads & follow-ups, failed-order recovery, returns, audit log, reports and a WooCommerce sync plugin.",
    ],
    tags: ["React", "TypeScript", "Vite", "Express", "Prisma", "MySQL", "Claude API", "Web Speech API", "WebRTC", "Zod"],
    art: "erp",
    live: "https://ems-erp-pi.vercel.app",
  },
  {
    kicker: "Featured · Client project · 2024",
    title: "Payment Instruction Portal",
    summary: "A client portal for creating, filtering and tracking payment instructions.",
    points: [
      "Pixel-perfect UI built from Figma designs.",
      "Scalable APIs powering all filters and the analytics dashboard.",
      "Owned API integration for roughly 50% of the modules.",
    ],
    tags: ["Next.js", "Node.js", "Express", "Prisma", "SQL", "REST"],
    art: "dash",
  },
];

export type Project = { title: string; desc: string; tags: string[]; live?: string; repo?: string };

export const projects: Project[] = [
  {
    title: "Voice Order Agent",
    repo: "https://github.com/rafatahmd/voice-order-agent",
    desc: "Real-time voice AI assistant for order support: speech-to-text, Claude streamed over WebSockets with order tools, sentence-level text-to-speech and barge-in, with a live latency panel.",
    tags: ["TypeScript", "Node.js", "Claude API", "WebSockets", "Web Speech API"],
  },
  {
    title: "Doctor Tracker",
    live: "https://doctor-tracker-frontend-sable.vercel.app",
    repo: "https://github.com/rafatahmd/Doctor_Tracker",
    desc: "Full-stack healthcare admin app for managing doctors and patients, with JWT auth, real-time search and filtering, and analytics dashboards.",
    tags: ["Next.js 14", "TypeScript", "Express", "MongoDB", "TanStack Query"],
  },
  {
    title: "Double Ludo",
    live: "https://double-ludo.vercel.app",
    repo: "https://github.com/rafatahmd/Double-Ludo",
    desc: "A two-player browser board game written in vanilla JavaScript, playable live.",
    tags: ["JavaScript", "HTML", "CSS"],
  },
  {
    title: "Chit Chat",
    repo: "https://github.com/rafatahmd/Chit-chat",
    desc: "Real-time chat application for Android, built in Java on Firebase.",
    tags: ["Java", "Android", "Firebase"],
  },
  {
    title: "TCP File Transfer",
    repo: "https://github.com/rafatahmd/Socket_Programming",
    desc: "Client–server file transfer over TCP sockets in Java, plus a companion gRPC registration service.",
    tags: ["Java", "Sockets", "gRPC"],
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "SQL", "HTML", "CSS", "Java", "C++"] },
  { group: "Frontend", items: ["React", "Next.js", "Redux", "React Query", "Tailwind", "MUI", "NextUI", "Nx · Module Federation"] },
  { group: "Backend & data", items: ["Node.js", "Express", "REST APIs", "Prisma", "MySQL", "PostgreSQL", "MongoDB", "Firebase / Firestore", "Cloud Functions"] },
  { group: "Workflow", items: ["Git", "Jira", "Vercel", "Figma handoff", "Code review"] },
];

export const awards = [
  { icon: "★", title: "Rising Star Award 2024", desc: "Technext Limited: Best Young Employee of 2024." },
  { icon: "⚑", title: "Bdapps National Hackathon 2022", desc: "Team ranked 16th out of 200 teams nationwide." },
  { icon: "◆", title: "B.Sc. in Software Engineering", desc: "Shahjalal University of Science & Technology (SUST), Sylhet · Graduated December 2023." },
];
