type ToolbarButtonProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

export function ToolbarButton({ label, active, onClick }: ToolbarButtonProps) {
  return (
    <button className={active ? "toolbar-button active" : "toolbar-button"} onClick={onClick}>
      <span>[{active ? "X" : " "}]</span>
      {label}
    </button>
  );
}
