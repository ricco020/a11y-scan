import { readJson } from './store';

// A historical entry remains private even if it predates the explicit flag.
export function isPrivateMonitorScan(id: string, privateMonitor?: string): boolean {
  if (privateMonitor) return true;
  const monitors = readJson<Array<{ scanHistory?: Array<{ scanId?: string }> }>>('monitors.json', []);
  return monitors.some(m => (m.scanHistory || []).some(entry => entry.scanId === id));
}
