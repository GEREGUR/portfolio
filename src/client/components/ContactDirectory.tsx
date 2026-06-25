import { contactLinks } from "../data/portfolio.js";
import type { LogFn } from "../types.js";
import { SectionTitle } from "./SectionTitle.js";

type ContactDirectoryProps = {
  log: LogFn;
};

export function ContactDirectory({ log }: ContactDirectoryProps) {
  return (
    <aside className="panel index-panel">
      <SectionTitle action="COPY">CONTACT MAP</SectionTitle>
      <div className="index-list">
        {contactLinks.map(([label], index) => (
          <button className="index-row" key={label} onClick={() => log(`COPY ${label}`)}>
            <span className="row-num">{String(index + 1).padStart(2, "0")}</span>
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
