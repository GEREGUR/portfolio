import { projects } from "../data/portfolio.js";
import type { Project } from "../types.js";

type ProjectTableProps = {
  selected: Project;
};

export function ExperienceTable({ selected }: ProjectTableProps) {
  return (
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
            <tr key={project.id} className={selected.id === project.id ? "active-table-row" : ""}>
              <td>{project.year}</td>
              <td>{project.name}</td>
              <td>{project.role}</td>
              <td>{project.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function StackTable({ selected }: ProjectTableProps) {
  return (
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
            <tr key={project.id} className={selected.id === project.id ? "active-table-row" : ""}>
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
  );
}
