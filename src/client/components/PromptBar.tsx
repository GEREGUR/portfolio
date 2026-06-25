import type { LogFn, Page, Project } from "../types.js";

type PromptBarProps = {
  page: Page;
  selected: Project;
  log: LogFn;
};

export function PromptBar({ page, selected, log }: PromptBarProps) {
  return (
    <footer className="prompt-bar" id="contact">
      <span>&gt;</span>
      <input
        value={`inspect --page=${page} --portfolio=${selected.id} --source=e11-latest`}
        readOnly
        aria-label="Command prompt"
      />
      <button onClick={() => log("PROMPT EXECUTED")}>ENTER</button>
    </footer>
  );
}
