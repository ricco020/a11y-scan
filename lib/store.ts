import fs from "fs";
import path from "path";
const DATA = path.join(process.cwd(), "data");
export function readJson<T>(name: string, fallback: T): T {
  try { return JSON.parse(fs.readFileSync(path.join(DATA, name), "utf8")); } catch { return fallback; }
}
export function writeJson(name: string, v: unknown) {
  fs.mkdirSync(DATA, { recursive: true });
  const f = path.join(DATA, name); const t = f + ".tmp";
  fs.writeFileSync(t, JSON.stringify(v)); fs.renameSync(t, f);
}
export function appendLine(name: string, line: string) {
  fs.mkdirSync(DATA, { recursive: true });
  fs.appendFileSync(path.join(DATA, name), line + "\n");
}
export type ScanResult = {
  url: string; scannedAt: string; tool: string; wcag: string;
  counts: Record<string, number>; totalViolations: number; wordpress?: boolean;
  violations: { id: string; impact: string; description: string; helpUrl: string; nodes: number; targets: string[]; fixes?: string[]; html?: string[] }[];
};
export type ScanRecord = {
  id: string; url: string; locale: string; status: "queued" | "running" | "done" | "error";
  createdAt: string; finishedAt?: string; error?: string; result?: ScanResult; paid?: boolean; privateMonitor?: string;
};
