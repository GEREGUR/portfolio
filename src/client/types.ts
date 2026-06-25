export type Project = {
  id: string;
  name: string;
  year: string;
  role: string;
  status: "LIVE" | "BOT";
  url: string;
  description: string;
  stack: string[];
};

export type Page = "profile" | "projects" | "contact";
export type RoutePath = "/" | "/projects" | "/contact";

export type LogEntry = {
  id: number;
  time: string;
  message: string;
};

export type LogFn = (message: string) => void;
