import { useMemo } from "react";
import type { Project } from "../types.js";

type ProjectDossierProps = {
  selected: Project;
};

export function ProjectDossier({ selected }: ProjectDossierProps) {
  const stackPreview = useMemo(() => selected.stack.join(" / "), [selected]);

  return (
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
  );
}
