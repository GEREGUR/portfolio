import { profile } from "../data/portfolio.js";
import type { Page } from "../types.js";

type SystemLineProps = {
  page: Page;
  compact: boolean;
};

export function SystemLine({ page, compact }: SystemLineProps) {
  return (
    <div className="system-line" id="top">
      <span>PORTFOLIO INTERFACE</span>
      <span>{profile.role.toUpperCase()}</span>
      <span>
        PAGE: {page.toUpperCase()} / MODE: {compact ? "COMPACT" : "STANDARD"}
      </span>
    </div>
  );
}
