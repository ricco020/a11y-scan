import { NextRequest } from 'next/server';
import { SITE } from './stripe';
export function validAccountRequest(req: NextRequest): boolean {
  try { return req.headers.get('origin') === new URL(SITE).origin; } catch { return false; }
}
export function requestIp(req: NextRequest): string {
  // Caddy replaces this header with the socket peer address before proxying.
  const ip = req.headers.get('x-real-ip') || '';
  return /^[a-fA-F0-9:.]{2,64}$/.test(ip) ? ip : '';
}
export function validEmail(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 254 && /^[A-Za-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?\.[A-Za-z]{2,63}$/.test(value);
}
