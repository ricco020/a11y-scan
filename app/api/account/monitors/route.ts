import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE, sessionCustomers } from '../../../../lib/account-session';
import { monitorsForCustomer } from '../../../../lib/account-monitors';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
  const headers = { 'Cache-Control': 'private, no-store', 'Vary': 'Cookie' };
  const customers = sessionCustomers(req.cookies.get(SESSION_COOKIE)?.value);
  if (!customers.length) return NextResponse.json({ error: 'unauthorized' }, { status: 401, headers });
  const monitors = customers.flatMap(customer => monitorsForCustomer(customer)).map(m => ({ customerId: m.customerId, url: m.url, active: m.active, scans: m.scanHistory || [] }));
  return NextResponse.json({ monitors }, { headers });
}
