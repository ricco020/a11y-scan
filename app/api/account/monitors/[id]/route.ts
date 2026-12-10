import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE, sessionCustomers } from '../../../../../lib/account-session';
import { customerScan } from '../../../../../lib/account-monitors';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const headers = { 'Cache-Control': 'private, no-store', 'Vary': 'Cookie' };
  const customers = sessionCustomers(req.cookies.get(SESSION_COOKIE)?.value);
  if (!customers.length) return NextResponse.json({ error: 'unauthorized' }, { status: 401, headers });
  const { id } = await params;
  const scan = customers.map(customer => customerScan(customer, id)).find(Boolean);
  if (!scan) return NextResponse.json({ error: 'not found' }, { status: 404, headers });
  // Strip internal subscription identifier from the response.
  const { privateMonitor: _privateMonitor, ...result } = scan;
  return NextResponse.json(result, { headers });
}
