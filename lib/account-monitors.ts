import { readJson, ScanRecord } from './store';
export type CustomerMonitor = { customerId?: string; subscriptionId: string; url: string; active: boolean; scanHistory?: Array<{ at: string; scanId: string }> };
export function monitorsForCustomer(customerId: string): CustomerMonitor[] {
  if (!/^cus_[A-Za-z0-9]+$/.test(customerId)) return [];
  return readJson<CustomerMonitor[]>('monitors.json', []).filter(m => m.customerId === customerId);
}
export function customerScan(customerId: string, scanId: string): ScanRecord | null {
  const monitors = monitorsForCustomer(customerId);
  const scan = readJson<Record<string, ScanRecord>>('scans.json', {})[scanId];
  if (!scan || !monitors.some(m => (m.scanHistory || []).some(h => h.scanId === scanId) && (!scan.privateMonitor || scan.privateMonitor === m.subscriptionId))) return null;
  return scan;
}
