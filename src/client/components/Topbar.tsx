import { ToolbarButton } from "./ToolbarButton.js";
import type { Page, RoutePath } from "../types.js";

type TopbarProps = {
  page: Page;
  compact: boolean;
  amber: boolean;
  grid: boolean;
  onNavigate: (path: RoutePath) => void;
  onToggleCompact: () => void;
  onToggleAmber: () => void;
  onToggleGrid: () => void;
};

const navItems: { label: string; page: Page; path: RoutePath }[] = [
  { label: "PROFILE", page: "profile", path: "/" },
  { label: "PROJECTS", page: "projects", path: "/projects" },
  { label: "CONTACT", page: "contact", path: "/contact" },
];

export function Topbar({
  page,
  compact,
  amber,
  grid,
  onNavigate,
  onToggleCompact,
  onToggleAmber,
  onToggleGrid,
}: TopbarProps) {
  return (
    <header className="topbar">
      <a
        className="brand"
        href="/"
        aria-label="Egor Rubailo portfolio home"
        onClick={(event) => {
          event.preventDefault();
          onNavigate("/");
        }}
      >
        EGOR.RUBAILO
      </a>

      <nav>
        {navItems.map((item) => (
          <a
            className={page === item.page ? "active-route" : ""}
            href={item.path}
            key={item.path}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(item.path);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="toolbar">
        <ToolbarButton label="CTRL+O COMPACT" active={compact} onClick={onToggleCompact} />
        <ToolbarButton label="CTRL+A AMBER" active={amber} onClick={onToggleAmber} />
        <ToolbarButton label="CTRL+G GRID" active={grid} onClick={onToggleGrid} />
      </div>
    </header>
  );
}
