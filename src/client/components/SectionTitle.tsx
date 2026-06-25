import type { ReactNode } from "react";

type SectionTitleProps = {
  children: ReactNode;
  action?: string;
  onAction?: () => void;
};

export function SectionTitle({ children, action, onAction }: SectionTitleProps) {
  return (
    <div className="section-title">
      <span>{children}</span>
      {action ? (
        <button className="text-button" onClick={onAction}>
          {action}
        </button>
      ) : null}
    </div>
  );
}
