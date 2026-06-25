import { profile, projects } from "../data/portfolio.js";
import type { LogFn, Project } from "../types.js";
import { SectionTitle } from "./SectionTitle.js";

type ProjectIndexProps = {
  selected: Project;
  setSelected: (project: Project) => void;
  log: LogFn;
};

export function ProjectIndex({ selected, setSelected, log }: ProjectIndexProps) {
  return (
    <aside className="panel index-panel">
      <SectionTitle action="SORT">PROJECT INDEX</SectionTitle>
      <div className="index-list">
        {projects.map((project, index) => (
          <button
            className={selected.id === project.id ? "index-row selected" : "index-row"}
            key={project.id}
            onClick={() => {
              setSelected(project);
              log(`OPEN ${project.name.toUpperCase()}`);
            }}
          >
            <span className="row-num">{String(index + 1).padStart(2, "0")}</span>
            <span>{project.name}</span>
            <span className={`status status-${project.status.toLowerCase()}`}>{project.status}</span>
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
