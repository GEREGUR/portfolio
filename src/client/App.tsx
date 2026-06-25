import { useState } from "react";
import { ContactDirectory } from "./components/ContactDirectory.js";
import { IntelPanel } from "./components/IntelPanel.js";
import { ProjectIndex } from "./components/ProjectIndex.js";
import { PromptBar } from "./components/PromptBar.js";
import { SystemLine } from "./components/SystemLine.js";
import { Topbar } from "./components/Topbar.js";
import { projects } from "./data/portfolio.js";
import { useClientRouter } from "./hooks/useClientRouter.js";
import { useEventLog } from "./hooks/useEventLog.js";
import { ContactPage } from "./pages/ContactPage.js";
import { ProfilePage } from "./pages/ProfilePage.js";
import { ProjectsPage } from "./pages/ProjectsPage.js";

function App({ initialPath = "/" }: { initialPath?: string }) {
  const [selected, setSelected] = useState(projects[0]);
  const [grid, setGrid] = useState(true);
  const [compact, setCompact] = useState(false);
  const [amber, setAmber] = useState(false);
  const { page, navigate } = useClientRouter(initialPath);
  const { logEntries, log } = useEventLog();

  return (
    <div className={`app ${grid ? "show-grid" : ""} ${compact ? "compact" : ""} ${amber ? "amber" : ""}`}>
      <Topbar
        page={page}
        compact={compact}
        amber={amber}
        grid={grid}
        onNavigate={navigate}
        onToggleCompact={() => setCompact((value) => !value)}
        onToggleAmber={() => setAmber((value) => !value)}
        onToggleGrid={() => setGrid((value) => !value)}
      />

      <SystemLine page={page} compact={compact} />

      {page === "profile" ? (
        <div className="layout" id="profile">
          <ProjectIndex selected={selected} setSelected={setSelected} log={log} />
          <ProfilePage selected={selected} log={log} />
          <IntelPanel selected={selected} logEntries={logEntries} log={log} />
        </div>
      ) : null}

      {page === "projects" ? (
        <div className="layout" id="projects">
          <ProjectIndex selected={selected} setSelected={setSelected} log={log} />
          <ProjectsPage selected={selected} setSelected={setSelected} log={log} />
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

      <PromptBar page={page} selected={selected} log={log} />
    </div>
  );
}

export default App;
