import { NextRequest, NextResponse } from 'next/server';
import path from 'node:path';
import { openAuth } from '../../../../lib/account-otp.cjs';
import { requestIp, validAccountRequest, validEmail } from '../../../../lib/account-request';
import { issueSession, SESSION_COOKIE, SESSION_MAX_AGE } from '../../../../lib/account-session';
import { readJson } from '../../../../lib/store';
export const runtime = 'nodejs';
export async function POST(req: NextRequest) {
  const headers = { 'Cache-Control': 'no-store' };
  if (process.env.ACCOUNT_LOGIN_ENABLED !== '1') return NextResponse.json({ error: 'unavailable' }, { status: 503, headers });
  if (!validAccountRequest(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403, headers });
  if (Number(req.headers.get('content-length') || 0) > 1024) return NextResponse.json({ error: 'bad request' }, { status: 400, headers });
  let body: { email?: unknown; code?: unknown }; try { body = await req.json(); } catch { return NextResponse.json({ error: 'bad request' }, { status: 400, headers }); }
  const ip = requestIp(req);
  if (!ip || !validEmail(body.email) || typeof body.code !== 'string' || !/^\d{8}$/.test(body.code)) return NextResponse.json({ error: 'bad request' }, { status: 400, headers });
  const email = body.email.toLowerCase();
  let ok: boolean;
  try { const db = openAuth(path.join(process.cwd(), 'data')); try { ok = db.consume(email, body.code, ip); } finally { db.close(); } }
  catch { return NextResponse.json({ error: 'unavailable' }, { status: 503, headers }); }
  const monitors = readJson<Array<{ email?: string; customerId?: string }>>('monitors.json', []);
  const customers = [...new Set(monitors.filter(m => typeof m.email === 'string' && m.email.toLowerCase() === email && /^cus_[A-Za-z0-9]+$/.test(m.customerId || '')).map(m => m.customerId as string))];
  if (!ok || !customers.length) return NextResponse.json({ error: 'invalid or expired code' }, { status: 401, headers });
  const token = issueSession(customers);
  const response = NextResponse.json({ ok: true }, { headers });
  response.cookies.set(SESSION_COOKIE, token, { secure: true, httpOnly: true, sameSite: 'strict', path: '/', maxAge: SESSION_MAX_AGE });
  return response;
}
