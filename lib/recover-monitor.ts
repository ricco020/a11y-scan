import { readJson, writeJson, ScanRecord } from './store';

// A Checkout ID alone is not proof of purchase. The caller must fetch this
// session directly from Stripe, with line_items and subscription expanded.
export function isRecoverableMonitor(session: any, price: string): boolean {
  const sub = session?.subscription;
  const customer = typeof session?.customer === 'string' ? session.customer : session?.customer?.id;
  const email = session?.customer_details?.email || session?.customer_email;
  return !!price && session?.status === 'complete' && session?.payment_status === 'paid' &&
    session?.mode === 'subscription' && session?.metadata?.projet === 'a11y-scan' &&
    session?.metadata?.plan === 'monitor' && /^[a-zA-Z0-9]+$/.test(session?.metadata?.scanId || '') &&
    /^cus_[a-zA-Z0-9]+$/.test(customer || '') && typeof email === 'string' && email.includes('@') &&
    /^sub_[a-zA-Z0-9]+$/.test(sub?.id || '') && sub?.customer === customer && sub?.status === 'active' &&
    session?.line_items?.has_more === false && session?.line_items?.data?.length === 1 &&
    session.line_items.data[0]?.price?.id === price && session.line_items.data[0]?.quantity === 1;
}

export function recoverMonitor(session: any): boolean {
  const canceled = readJson<string[]>('canceled-subscriptions.json', []);
  if (canceled.includes(session.subscription.id)) return false;
  const scanId = session.metadata.scanId;
  const scan = readJson<Record<string, ScanRecord>>('scans.json', {})[scanId];
  if (!scan || scan.status !== 'done' || !scan.url) return false;
  const monitors = readJson<any[]>('monitors.json', []);
  if (monitors.some(m => m.subscriptionId === session.subscription.id)) return true;
  monitors.push({ url: scan.url, locale: scan.locale || 'en',
    email: session.customer_details?.email || session.customer_email,
    customerId: typeof session.customer === 'string' ? session.customer : session.customer.id,
    subscriptionId: session.subscription.id, active: true,
    createdAt: new Date().toISOString(), lastScan: null, scanHistory: [] });
  writeJson('monitors.json', monitors);
  return true;
}
