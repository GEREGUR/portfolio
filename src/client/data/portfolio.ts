import type { LogEntry, Page, Project, RoutePath } from "../types.js";

export const profile = {
  name: "Egor Rubailo",
  handle: "3GORRUBA1L0_",
  role: "Frontend Developer",
  location: "Moscow",
  summary:
    "Frontend developer from Moscow focused on optimization and UX/UI. Values clean, readable code across modern frameworks and is currently into Rust.",
} as const;

export const skills = [
  "Next.js",
  "React",
  "Tailwind",
  "TypeScript",
  "TanStack Query",
  "Drizzle",
  "React Native",
  "Zustand",
  "Rust",
] as const;

export const projects: Project[] = [
  {
    id: "company-central",
    name: "Company Central",
    year: "2023",
    role: "Frontend Developer",
    status: "LIVE",
    url: "https://companycentral.co.uk",
    description: "Lead frontend development of business directory platform.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand"],
  },
  {
    id: "casher-collection",
    name: "Casher Collection",
    year: "2024",
    role: "Frontend Developer",
    status: "LIVE",
    url: "https://cashercollection.com",
    description: "Developed e-commerce platform features.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand"],
  },
  {
    id: "myaidol-bot",
    name: "MyAI Dol Bot",
    year: "2023",
    role: "Frontend Developer",
    status: "BOT",
    url: "https://t.me/myaidol_bot",
    description: "Created Telegram bot interface and AI assistant features.",
    stack: ["Node.js", "React", "Tailwind CSS", "OpenAI"],
  },
  {
    id: "pir-ex",
    name: "PIR-EX",
    year: "2024",
    role: "Frontend Developer",
    status: "LIVE",
    url: "https://pir-ex.ru",
    description: "Financial platform frontend development.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
  },
];

export const contactLinks: [string, string][] = [
  ["SOURCE", "e11-latest.vercel.app"],
  ["LOCATION", "Moscow"],
  ["AVAILABILITY", "Open to collaborate"],
];

export const pages: Record<RoutePath, Page> = {
  "/": "profile",
  "/projects": "projects",
  "/contact": "contact",
};

export const initialLogEntries: LogEntry[] = [
  { id: 1, time: "09:41:02", message: "BOOT EGOR.PORTFOLIO" },
  { id: 2, time: "09:41:05", message: "PARSE E11-LATEST" },
  { id: 3, time: "09:41:09", message: "STATUS OK" },
];
