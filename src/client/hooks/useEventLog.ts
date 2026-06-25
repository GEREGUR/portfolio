import { useState } from "react";
import { initialLogEntries } from "../data/portfolio.js";
import type { LogEntry } from "../types.js";

const MAX_LOG_ENTRIES = 6;

export function useEventLog() {
  const [logEntries, setLogEntries] = useState<LogEntry[]>(initialLogEntries);

  function log(message: string) {
    const now = new Date();
    const time = now.toTimeString().slice(0, 8);

    setLogEntries((entries) => [{ id: now.getTime(), time, message }, ...entries].slice(0, MAX_LOG_ENTRIES));
  }

  return { logEntries, log };
}
