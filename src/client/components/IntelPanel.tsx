import { useState } from "react";
import { contactLinks, skills } from "../data/portfolio.js";
import type { LogEntry, LogFn, Project } from "../types.js";
import { SectionTitle } from "./SectionTitle.js";

type IntelPanelProps = {
  selected: Project;
  logEntries: LogEntry[];
  log: LogFn;
};

const intelSections = [
  { id: "stack", label: "STACK" },
  { id: "focus", label: "FOCUS" },
  { id: "selected", label: "SELECTED" },
] as const;

function getIntelContent(sectionId: string, selected: Project) {
  if (sectionId === "stack") {
    return skills.join(" / ");
  }

  if (sectionId === "focus") {
    return "Optimization / UX/UI / readable code / frontend systems / Rust curiosity";
  }

  return `${selected.name}: ${selected.description}`;
}

export function IntelPanel({ selected, logEntries, log }: IntelPanelProps) {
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
        {intelSections.map((section) => (
          <div className="accordion-item" key={section.id}>
            <button onClick={() => setOpen(open === section.id ? "" : section.id)}>
              <span>{open === section.id ? "[-]" : "[+]"}</span>
              {section.label}
            </button>
            {open === section.id ? <div className="accordion-content">{getIntelContent(section.id, selected)}</div> : null}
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

      <a className="full-command" href={selected.url} target="_blank" rel="noreferrer">
        OPEN {selected.name.toUpperCase()}
      </a>
    </aside>
  );
}
