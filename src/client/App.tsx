import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

type Project = {
  id: string;
  name: string;
  year: string;
  role: string;
  status: "LIVE" | "BOT";
  url: string;
  description: string;
  stack: string[];
};

type Page = "profile" | "projects" | "contact";
type RoutePath = "/" | "/projects" | "/contact";
type LogEntry = { id: number; time: string; message: string };
type LogFn = (message: string) => void;

const profile = {
  name: "Egor Rubailo",
  handle: "3GORRUBA1L0_",
  role: "Frontend Developer",
  location: "Moscow",
  summary:
    "Frontend developer from Moscow focused on optimization and UX/UI. Values clean, readable code across modern frameworks and is currently into Rust.",
};

const skills = [
  "Next.js",
  "React",
  "Tailwind",
  "TypeScript",
  "TanStack Query",
  "Drizzle",
  "React Native",
  "Zustand",
  "Rust",
];

const projects: Project[] = [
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

const contactLinks: [string, string][] = [
  ["SOURCE", "e11-latest.vercel.app"],
  ["LOCATION", "Moscow"],
  ["AVAILABILITY", "Open to collaborate"],
];

const pages: Record<RoutePath, Page> = {
  "/": "profile",
  "/projects": "projects",
  "/contact": "contact",
};

function ToolbarButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      className={active ? "toolbar-button active" : "toolbar-button"}
      onClick={onClick}
    >
      <span>[{active ? "X" : " "}]</span>
      {label}
    </button>
  );
}

function SectionTitle({ children, action, onAction }: { children: ReactNode; action?: string; onAction?: () => void }) {
  return (
    <div className="section-title">
      <span>{children}</span>
      {action ? (
        <button className="text-button" onClick={onAction}>
          {action}
        </button>
      ) : null}
    </div>
  );
}

function ProjectIndex({
  selected,
  setSelected,
  log,
}: {
  selected: Project;
  setSelected: (project: Project) => void;
  log: LogFn;
}) {
  return (
    <aside className="panel index-panel">
      <SectionTitle action="SORT">PROJECT INDEX</SectionTitle>
      <div className="index-list">
        {projects.map((project, index) => (
          <button
            className={
              selected.id === project.id ? "index-row selected" : "index-row"
            }
            key={project.id}
            onClick={() => {
              setSelected(project);
              log(`OPEN ${project.name.toUpperCase()}`);
            }}
          >
            <span className="row-num">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{project.name}</span>
            <span className={`status status-${project.status.toLowerCase()}`}>
              {project.status}
            </span>
          </button>
        ))}
      </div>
      <div className="divider-label">PROFILE</div>
      <div className="profile-card">
        <span>{profile.handle}</span>
        <strong>{profile.role}</strong>
        <small>{profile.location} / optimization / UX/UI</small>
      </div>
    </aside>
  );
}

function PortfolioWorkbench({ selected, log }: { selected: Project; log: LogFn }) {
  const stackPreview = useMemo(() => selected.stack.join(" / "), [selected]);

  return (
    <main className="panel workbench-panel">
      <SectionTitle
        action="PING"
        onAction={() => log("CONTACT REQUEST QUEUED")}
      >
        PORTFOLIO WORKBENCH
      </SectionTitle>
      <div className="notice-line">
        <span>ACTIVE DOSSIER</span>
        <strong>{selected.name}</strong>
        <span>{selected.year}</span>
      </div>

      <section className="hero-terminal" aria-labelledby="hero-title">
        <div className="terminal-heading">{profile.handle}</div>
        <h1 id="hero-title">{profile.name}</h1>
        <p>{profile.summary}</p>
        <div className="hero-actions">
          <a
            className="primary-command"
            href={selected.url}
            target="_blank"
            rel="noreferrer"
          >
            VIEW SELECTED PROJECT
          </a>
          <button
            className="secondary-command"
            onClick={() => log(`READ ${selected.id.toUpperCase()}`)}
          >
            READ DOSSIER
          </button>
        </div>
      </section>

      <div className="table-shell" aria-label="Experience table">
        <div className="table-caption">EXPERIENCE / PROJECTS</div>
        <table>
          <thead>
            <tr>
              <th>YEAR</th>
              <th>PROJECT</th>
              <th>ROLE</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr
                key={project.id}
                className={selected.id === project.id ? "active-table-row" : ""}
              >
                <td>{project.year}</td>
                <td>{project.name}</td>
                <td>{project.role}</td>
                <td>{project.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="demo-box project-dossier">
        <div className="demo-header">
          <span>{selected.name.toUpperCase()}</span>
          <a href={selected.url} target="_blank" rel="noreferrer">
            OPEN
          </a>
        </div>
        <div className="dossier-body">
          <p>{selected.description}</p>
          <div className="stack-strip">
            {selected.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <code>{stackPreview}</code>
        </div>
      </section>
    </main>
  );
}

function ProjectsPage({
  selected,
  setSelected,
  log,
}: {
  selected: Project;
  setSelected: (project: Project) => void;
  log: LogFn;
}) {
  return (
    <main className="panel workbench-panel">
      <SectionTitle action="SYNC" onAction={() => log("PROJECT INDEX SYNCED")}>
        PROJECTS
      </SectionTitle>
      <div className="notice-line">
        <span>PROJECT COUNT</span>
        <strong>{projects.length}</strong>
        <span>SELECTED: {selected.status}</span>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article
            className={
              selected.id === project.id
                ? "project-card active"
                : "project-card"
            }
            key={project.id}
          >
            <button
              className="project-card-button"
              onClick={() => {
                setSelected(project);
                log(`SELECT ${project.name.toUpperCase()}`);
              }}
            >
              <span>{project.year}</span>
              <strong>{project.name}</strong>
              <small>{project.description}</small>
            </button>
            <a href={project.url} target="_blank" rel="noreferrer">
              OPEN
            </a>
          </article>
        ))}
      </div>

      <div className="table-shell" aria-label="Project stack table">
        <div className="table-caption">STACK MATRIX</div>
        <table>
          <thead>
            <tr>
              <th>PROJECT</th>
              <th>ROLE</th>
              <th>STACK</th>
              <th>LINK</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr
                key={project.id}
                className={selected.id === project.id ? "active-table-row" : ""}
              >
                <td>{project.name}</td>
                <td>{project.role}</td>
                <td>{project.stack.join(", ")}</td>
                <td>
                  <a href={project.url} target="_blank" rel="noreferrer">
                    visit
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

function ContactDirectory({ log }: { log: LogFn }) {
  return (
    <aside className="panel index-panel">
      <SectionTitle action="COPY">CONTACT MAP</SectionTitle>
      <div className="index-list">
        {contactLinks.map(([label, value], index) => (
          <button
            className="index-row"
            key={label}
            onClick={() => log(`COPY ${label}`)}
          >
            <span className="row-num">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{label}</span>
            <span className="status status-live">OK</span>
          </button>
        ))}
      </div>
      <div className="divider-label">NOTE</div>
      <div className="profile-card">
        <span>BACKEND SAFE</span>
        <strong>Static frontend routes only</strong>
        <small>No API calls, no backend coupling, no server assumptions.</small>
      </div>
    </aside>
  );
}

function ContactPage({ log }: { log: LogFn }) {
  return (
    <main className="panel workbench-panel">
      <SectionTitle
        action="SEND"
        onAction={() => log("CONTACT INTENT RECORDED")}
      >
        CONTACT
      </SectionTitle>
      <div className="notice-line">
        <span>PRIMARY SIGNAL</span>
        <strong>COLLABORATION</strong>
        <span>STATUS OK</span>
      </div>

      <section className="hero-terminal contact-terminal">
        <div className="terminal-heading">{profile.handle}</div>
        <h1>Let&apos;s build clean frontend systems.</h1>
        <p>
          Egor is open to frontend work around product interfaces, optimization,
          UX/UI polish, and readable React or Next.js codebases.
        </p>
      </section>

      <div className="contact-command-grid">
        <a
          href="https://e11-latest.vercel.app"
          target="_blank"
          rel="noreferrer"
        >
          SOURCE SITE
        </a>
        <a href="https://companycentral.co.uk" target="_blank" rel="noreferrer">
          COMPANY CENTRAL
        </a>
        <a href="https://t.me/myaidol_bot" target="_blank" rel="noreferrer">
          TELEGRAM BOT
        </a>
        <button onClick={() => log("MAILTO SLOT READY")}>EMAIL SLOT</button>
      </div>
    </main>
  );
}

function IntelPanel({ selected, logEntries, log }: { selected: Project; logEntries: LogEntry[]; log: LogFn }) {
  const [open, setOpen] = useState<string>("stack");

  return (
    <aside className="panel command-panel">
      <SectionTitle action="CLEAR" onAction={() => log("LOG BUFFER CLEARED")}>
        CONTACT / INTEL
      </SectionTitle>
      <div className="contact-list">
        {contactLinks.map(([label, value]) => (
          <div className="contact-row" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <div className="accordion">
        {[
          ["stack", "STACK"],
          ["focus", "FOCUS"],
          ["selected", "SELECTED"],
        ].map(([id, label]) => (
          <div className="accordion-item" key={id}>
            <button onClick={() => setOpen(open === id ? "" : id)}>
              <span>{open === id ? "[-]" : "[+]"}</span>
              {label}
            </button>
            {open === id ? (
              <div className="accordion-content">
                {id === "stack"
                  ? skills.join(" / ")
                  : id === "focus"
                    ? "Optimization / UX/UI / readable code / frontend systems / Rust curiosity"
                    : `${selected.name}: ${selected.description}`}
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <div className="log-list" aria-live="polite">
        {logEntries.map((entry) => (
          <div className="log-row" key={entry.id}>
            <span>{entry.time}</span>
            <strong>{entry.message}</strong>
          </div>
        ))}
      </div>

      <a
        className="full-command"
        href={selected.url}
        target="_blank"
        rel="noreferrer"
      >
        OPEN {selected.name.toUpperCase()}
      </a>
    </aside>
  );
}

function pageFromPath(pathname: string): Page {
  return pathname in pages ? pages[pathname as RoutePath] : "profile";
}

function App({ initialPath = "/" }: { initialPath?: string }) {
  const [selected, setSelected] = useState(projects[0]);
  const [page, setPage] = useState(() => pageFromPath(initialPath));
  const [grid, setGrid] = useState(true);
  const [compact, setCompact] = useState(false);
  const [amber, setAmber] = useState(false);
  const [logEntries, setLogEntries] = useState([
    { id: 1, time: "09:41:02", message: "BOOT EGOR.PORTFOLIO" },
    { id: 2, time: "09:41:05", message: "PARSE E11-LATEST" },
    { id: 3, time: "09:41:09", message: "STATUS OK" },
  ]);

  function log(message: string) {
    const now = new Date();
    const time = now.toTimeString().slice(0, 8);
    setLogEntries((entries) =>
      [{ id: now.getTime(), time, message }, ...entries].slice(0, 6),
    );
  }

  function navigate(path: RoutePath) {
    if (typeof window === "undefined") {
      return;
    }

    window.history.pushState({}, "", path);
    setPage(pages[path]);
  }

  useEffect(() => {
    function syncPage() {
      setPage(pageFromPath(window.location.pathname));
    }

    window.addEventListener("popstate", syncPage);
    return () => window.removeEventListener("popstate", syncPage);
  }, []);

  return (
    <div
      className={`app ${grid ? "show-grid" : ""} ${compact ? "compact" : ""} ${amber ? "amber" : ""}`}
    >
      <header className="topbar">
        <a
          className="brand"
          href="/"
          aria-label="Egor Rubailo portfolio home"
          onClick={(event) => {
            event.preventDefault();
            navigate("/");
          }}
        >
          EGOR.RUBAILO
        </a>
        <nav>
          <a
            className={page === "profile" ? "active-route" : ""}
            href="/"
            onClick={(event) => {
              event.preventDefault();
              navigate("/");
            }}
          >
            PROFILE
          </a>
          <a
            className={page === "projects" ? "active-route" : ""}
            href="/projects"
            onClick={(event) => {
              event.preventDefault();
              navigate("/projects");
            }}
          >
            PROJECTS
          </a>
          <a
            className={page === "contact" ? "active-route" : ""}
            href="/contact"
            onClick={(event) => {
              event.preventDefault();
              navigate("/contact");
            }}
          >
            CONTACT
          </a>
        </nav>
        <div className="toolbar">
          <ToolbarButton
            label="CTRL+O COMPACT"
            active={compact}
            onClick={() => setCompact((value) => !value)}
          />
          <ToolbarButton
            label="CTRL+A AMBER"
            active={amber}
            onClick={() => setAmber((value) => !value)}
          />
          <ToolbarButton
            label="CTRL+G GRID"
            active={grid}
            onClick={() => setGrid((value) => !value)}
          />
        </div>
      </header>

      <div className="system-line" id="top">
        <span>PORTFOLIO INTERFACE</span>
        <span>{profile.role.toUpperCase()}</span>
        <span>
          PAGE: {page.toUpperCase()} / MODE: {compact ? "COMPACT" : "STANDARD"}
        </span>
      </div>

      {page === "profile" ? (
        <div className="layout" id="profile">
          <ProjectIndex
            selected={selected}
            setSelected={setSelected}
            log={log}
          />
          <PortfolioWorkbench selected={selected} log={log} />
          <IntelPanel selected={selected} logEntries={logEntries} log={log} />
        </div>
      ) : null}

      {page === "projects" ? (
        <div className="layout" id="projects">
          <ProjectIndex
            selected={selected}
            setSelected={setSelected}
            log={log}
          />
          <ProjectsPage
            selected={selected}
            setSelected={setSelected}
            log={log}
          />
          <IntelPanel selected={selected} logEntries={logEntries} log={log} />
        </div>
      ) : null}

      {page === "contact" ? (
        <div className="layout" id="contact">
          <ContactDirectory log={log} />
          <ContactPage log={log} />
          <IntelPanel selected={selected} logEntries={logEntries} log={log} />
        </div>
      ) : null}

      <footer className="prompt-bar" id="contact">
        <span>&gt;</span>
        <input
          value={`inspect --page=${page} --portfolio=${selected.id} --source=e11-latest`}
          readOnly
          aria-label="Command prompt"
        />
        <button onClick={() => log("PROMPT EXECUTED")}>ENTER</button>
      </footer>
    </div>
  );
}

export default App;
