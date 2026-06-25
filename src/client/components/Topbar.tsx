import { Link, NavLink } from "react-router";
import { ToolbarButton } from "./ToolbarButton.js";
import type { RoutePath } from "../types.js";

type TopbarProps = {
  compact: boolean;
  amber: boolean;
  grid: boolean;
  onToggleCompact: () => void;
  onToggleAmber: () => void;
  onToggleGrid: () => void;
};

const navItems: { label: string; path: RoutePath; end?: boolean }[] = [
  { label: "PROFILE", path: "/", end: true },
  { label: "PROJECTS", path: "/projects" },
  { label: "CONTACT", path: "/contact" },
];

export function Topbar({
  compact,
  amber,
  grid,
  onToggleCompact,
  onToggleAmber,
  onToggleGrid,
}: TopbarProps) {
  return (
    <header className="topbar">
      <Link className="brand" to="/" aria-label="Egor Rubailo portfolio home">
        EGOR.RUBAILO
      </Link>

      <nav>
        {navItems.map((item) => (
          <NavLink
            className={({ isActive }) => (isActive ? "active-route" : "")}
            end={item.end}
            key={item.path}
            to={item.path}
          >
            {item.label}
          </NavLink>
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
