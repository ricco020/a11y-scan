import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import fs from 'fs';
import { readJson, writeJson, ScanRecord } from '../../../lib/store';
import { enqueueScan, validUrl } from '../../../lib/scan';
export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  let secret: string;
  try { secret = fs.readFileSync('/srv/secours/a11y-monitor.secret', 'utf8').trim(); } catch { return new NextResponse(null, { status: 503 }); }
  const provided = req.headers.get('x-monitor-secret') || '';
  const expected = Buffer.from(secret); const supplied = Buffer.from(provided);
  if (expected.length < 32 || expected.length !== supplied.length || !crypto.timingSafeEqual(expected, supplied)) return new NextResponse(null, { status: 403 });
  let body: { subscriptionId?: string };
  try { body = await req.json(); } catch { return new NextResponse(null, { status: 400 }); }
  const monitors = readJson<Array<{ subscriptionId: string; active: boolean; url: string; locale?: string }>>('monitors.json', []);
  const monitor = monitors.find(m => m.subscriptionId === body.subscriptionId && m.active);
  const url = monitor && validUrl(monitor.url);
  if (!monitor || !url) return new NextResponse(null, { status: 404 });
  const id = crypto.randomUUID().replace(/-/g, '');
  const rec: ScanRecord = { id, url, locale: monitor.locale || 'en', status: 'queued', createdAt: new Date().toISOString(), privateMonitor: monitor.subscriptionId };
  const scans = readJson<Record<string, ScanRecord>>('scans.json', {});
  scans[id] = rec; writeJson('scans.json', scans); enqueueScan(rec);
  return NextResponse.json({ id, status: 'queued' }, { headers: { 'Cache-Control': 'no-store' } });
}
