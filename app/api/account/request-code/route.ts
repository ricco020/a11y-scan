import { NextRequest, NextResponse } from 'next/server';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { openAuth } from '../../../../lib/account-otp.cjs';
import { requestIp, validAccountRequest, validEmail } from '../../../../lib/account-request';
import { readJson } from '../../../../lib/store';
export const runtime = 'nodejs';
function sendCode(email: string, code: string): Promise<boolean> {
  return new Promise(resolve => {
    const child = spawn('python3', [path.join(process.cwd(), 'scripts/send-account-code.py')], { stdio: ['pipe', 'ignore', 'ignore'], timeout: 25000 });
    child.on('error', () => resolve(false));
    child.on('close', status => resolve(status === 0));
    child.stdin.on('error', () => {});
    child.stdin.end(JSON.stringify({ email, code }));
  });
}
export async function POST(req: NextRequest) {
  const headers = { 'Cache-Control': 'no-store' };
  if (process.env.ACCOUNT_LOGIN_ENABLED !== '1') return NextResponse.json({ error: 'unavailable' }, { status: 503, headers });
  if (!validAccountRequest(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403, headers });
  if (Number(req.headers.get('content-length') || 0) > 1024) return NextResponse.json({ error: 'bad request' }, { status: 400, headers });
  const ip = requestIp(req);
  let body: { email?: unknown }; try { body = await req.json(); } catch { return NextResponse.json({ error: 'bad request' }, { status: 400, headers }); }
  if (!ip || !validEmail(body.email)) return NextResponse.json({ error: 'bad request' }, { status: 400, headers });
  const email = body.email.toLowerCase();
  // Same answer for unknown addresses: no mail sent to non-subscribers, no account enumeration.
  const known = readJson<Array<{ email?: string; customerId?: string }>>('monitors.json', []).some(m => typeof m.email === 'string' && m.email.toLowerCase() === email && /^cus_[A-Za-z0-9]+$/.test(m.customerId || ''));
  if (!known) return NextResponse.json({ ok: true }, { headers });
  let code: string | null;
  try { const db = openAuth(path.join(process.cwd(), 'data')); try { code = db.issue(email, ip); } finally { db.close(); } }
  catch { return NextResponse.json({ error: 'unavailable' }, { status: 503, headers }); }
  if (!code) return NextResponse.json({ error: 'try later' }, { status: 429, headers });
  if (!await sendCode(email, code)) return NextResponse.json({ error: 'delivery unavailable' }, { status: 503, headers });
  return NextResponse.json({ ok: true }, { headers });
}
