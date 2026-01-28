// lib/logs.ts
export type SessionLog = {
  ts: number;
  domain: "Coding";
  gate: "GREEN" | "YELLOW" | "RED";
  action: string;
  note?: string;
};

const LOG_KEY = "idp.logs.v1";
const MAX_LOGS = 5;

export function loadLogs(): SessionLog[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LOG_KEY);
    return raw ? (JSON.parse(raw) as SessionLog[]) : [];
  } catch {
    return [];
  }
}

export function saveLog(entry: SessionLog) {
  if (typeof window === "undefined") return;
  try {
    const existing = loadLogs();
    const next = [entry, ...existing].slice(0, MAX_LOGS);
    localStorage.setItem(LOG_KEY, JSON.stringify(next));
  } catch {}
}
