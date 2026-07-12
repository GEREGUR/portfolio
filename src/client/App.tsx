import { useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  StaticRouter,
  useLocation,
} from "react-router";
import { ContactDirectory } from "./components/ContactDirectory.js";
import { IntelPanel } from "./components/IntelPanel.js";
import { ProjectIndex } from "./components/ProjectIndex.js";
import { PromptBar } from "./components/PromptBar.js";
import { SystemLine } from "./components/SystemLine.js";
import { Topbar } from "./components/Topbar.js";
import { projects } from "./data/portfolio.js";
import { useEventLog } from "./hooks/useEventLog.js";
import { ContactPage } from "./pages/ContactPage.js";
import { ProfilePage } from "./pages/ProfilePage.js";
import { ProjectsPage } from "./pages/ProjectsPage.js";
import { pageFromPath } from "./utils/routing.js";

function PortfolioShell() {
  const location = useLocation();
  const page = pageFromPath(location.pathname);
  const [selected, setSelected] = useState(projects[0]);
  const [grid, setGrid] = useState(true);
  const [compact, setCompact] = useState(false);
  const [amber, setAmber] = useState(false);
  const { logEntries, log } = useEventLog();

  const projectIndex = (
    <ProjectIndex selected={selected} setSelected={setSelected} log={log} />
  );
  const intelPanel = (
    <IntelPanel selected={selected} logEntries={logEntries} log={log} />
  );

  return (
    <div
      className={`app ${grid ? "show-grid" : ""} ${compact ? "compact" : ""} ${amber ? "amber" : ""}`}
    >
      <Topbar
        compact={compact}
        amber={amber}
        grid={grid}
        onToggleCompact={() => setCompact((value) => !value)}
        onToggleAmber={() => setAmber((value) => !value)}
        onToggleGrid={() => setGrid((value) => !value)}
      />

      <SystemLine page={page} compact={compact} />

      <Routes>
        <Route
          path="/"
          element={
            <div className="layout" id="profile">
              {projectIndex}
              <ProfilePage selected={selected} log={log} />
              {intelPanel}
            </div>
          }
        />
        <Route
          path="/projects"
          element={
            <div className="layout" id="projects">
              {projectIndex}
              <ProjectsPage
                selected={selected}
                setSelected={setSelected}
                log={log}
              />
              {intelPanel}
            </div>
          }
        />
        <Route
          path="/contact"
          element={
            <div className="layout" id="contact">
              <ContactDirectory log={log} />
              <ContactPage log={log} />
              {intelPanel}
            </div>
          }
        />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>

      <PromptBar page={page} selected={selected} log={log} />
    </div>
  );
}

function App({ initialPath = "/" }: { initialPath?: string }) {
  if (typeof window === "undefined") {
    return (
      <StaticRouter location={initialPath}>
        <PortfolioShell />
      </StaticRouter>
    );
  }

  return (
    <BrowserRouter>
      <PortfolioShell />
    </BrowserRouter>
  );
}

export default App;
