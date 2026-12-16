import { NextRequest, NextResponse } from 'next/server';
import { publicOrigin } from '../../../../lib/public-origin';
import { isRecoverableMonitor, recoverMonitor } from '../../../../lib/recover-monitor';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('cs') || '';
  const key = process.env.STRIPE_SECRET_KEY || '';
  const price = process.env.STRIPE_PRICE_MONITOR || '';
  if (/^cs_(live|test)_[a-zA-Z0-9]+$/.test(id) && key && price) {
    try {
      const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}?expand[]=line_items&expand[]=subscription`, {
        headers: { Authorization: `Bearer ${key}` }, cache: 'no-store', signal: AbortSignal.timeout(8000),
      });
      if (response.ok) {
        const session = await response.json();
        if (isRecoverableMonitor(session, price)) recoverMonitor(session);
      }
    } catch { /* Stripe retries the signed webhook if it could not be delivered. */ }
  }
  const target = new URL('/account', publicOrigin());
  return NextResponse.redirect(target, { status: 303, headers: { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
}
