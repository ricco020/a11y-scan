import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE, sessionCustomers } from '../../../../lib/account-session';
import { monitorsForCustomer } from '../../../../lib/account-monitors';
import { SITE } from '../../../../lib/stripe';
export const runtime = 'nodejs';
// Separate configuration prevents sending customers to the WGManager-branded portal.
const PORTAL_CONFIG = 'bpc_1Ul7S9IjutMXe9x8WyvZLyoK';
export async function POST(req: NextRequest) {
  const headers = { 'Cache-Control': 'no-store' };
  let origin: string;
  try { origin = new URL(SITE).origin; } catch { return NextResponse.json({ error: 'unavailable' }, { status: 503, headers }); }
  if (req.headers.get('origin') !== origin) return NextResponse.json({ error: 'forbidden' }, { status: 403, headers });
  const customers = sessionCustomers(req.cookies.get(SESSION_COOKIE)?.value);
  if (!customers.length) return NextResponse.json({ error: 'unauthorized' }, { status: 401, headers });
  let body: { customerId?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'bad request' }, { status: 400, headers }); }
  const customer = body.customerId || '';
  if (!customers.includes(customer)) return NextResponse.json({ error: 'not found' }, { status: 404, headers });
  if (!monitorsForCustomer(customer).length || !process.env.STRIPE_SECRET_KEY) return NextResponse.json({ error: 'unavailable' }, { status: 503, headers });
  try {
    const response = await fetch('https://api.stripe.com/v1/billing_portal/sessions', {
      method: 'POST', headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ customer, configuration: PORTAL_CONFIG, return_url: `${origin}/account` }), cache: 'no-store', signal: AbortSignal.timeout(8000),
    });
    const data = await response.json();
    const url = new URL(data.url);
    if (!response.ok || url.protocol !== 'https:' || url.hostname !== 'billing.stripe.com') throw new Error('portal unavailable');
    return NextResponse.json({ url: url.href }, { headers });
  } catch { return NextResponse.json({ error: 'unavailable' }, { status: 503, headers }); }
}
