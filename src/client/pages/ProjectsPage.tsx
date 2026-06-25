import { projects } from "../data/portfolio.js";
import type { LogFn, Project } from "../types.js";
import { StackTable } from "../components/ProjectTables.js";
import { SectionTitle } from "../components/SectionTitle.js";

type ProjectsPageProps = {
  selected: Project;
  setSelected: (project: Project) => void;
  log: LogFn;
};

export function ProjectsPage({ selected, setSelected, log }: ProjectsPageProps) {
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
          <article className={selected.id === project.id ? "project-card active" : "project-card"} key={project.id}>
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

      <StackTable selected={selected} />
    </main>
  );
}
