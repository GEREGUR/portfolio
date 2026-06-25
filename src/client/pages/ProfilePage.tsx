import { profile } from "../data/portfolio.js";
import type { LogFn, Project } from "../types.js";
import { ExperienceTable } from "../components/ProjectTables.js";
import { ProjectDossier } from "../components/ProjectDossier.js";
import { SectionTitle } from "../components/SectionTitle.js";

type ProfilePageProps = {
  selected: Project;
  log: LogFn;
};

export function ProfilePage({ selected, log }: ProfilePageProps) {
  return (
    <main className="panel workbench-panel">
      <SectionTitle action="PING" onAction={() => log("CONTACT REQUEST QUEUED")}>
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
          <a className="primary-command" href={selected.url} target="_blank" rel="noreferrer">
            VIEW SELECTED PROJECT
          </a>
          <button className="secondary-command" onClick={() => log(`READ ${selected.id.toUpperCase()}`)}>
            READ DOSSIER
          </button>
        </div>
      </section>

      <ExperienceTable selected={selected} />
      <ProjectDossier selected={selected} />
    </main>
  );
}
