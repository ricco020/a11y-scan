import crypto from 'crypto';
import { readJson, writeJson } from './store';

// Only a future verified-email flow may call issueSession. A Stripe customer ID,
// scan ID or checkout session ID alone must never create a session.
type Session = { customerIds: string[]; expiresAt: number };
const FILE = 'account-sessions.json';
const COOKIE = 'a11y_session';
export const SESSION_MAX_AGE = 7 * 24 * 60 * 60;
function digest(token: string) { return crypto.createHash('sha256').update(token).digest('hex'); }
export function issueSession(customerIds: string[]): string {
  const ids = [...new Set(customerIds)];
  if (!ids.length || ids.some(id => !/^cus_[A-Za-z0-9]+$/.test(id))) throw new Error('invalid customer');
  const token = crypto.randomBytes(32).toString('base64url');
  const sessions = readJson<Record<string, Session>>(FILE, {});
  const now = Date.now();
  for (const [hash, session] of Object.entries(sessions)) if (session.expiresAt <= now) delete sessions[hash];
  sessions[digest(token)] = { customerIds: ids, expiresAt: now + SESSION_MAX_AGE * 1000 };
  writeJson(FILE, sessions);
  return token;
}
export function sessionCustomers(cookie: string | undefined): string[] {
  if (!cookie || !/^[A-Za-z0-9_-]{43}$/.test(cookie)) return [];
  const session = readJson<Record<string, Session>>(FILE, {})[digest(cookie)];
  return session && session.expiresAt > Date.now() && Array.isArray(session.customerIds) && session.customerIds.every(id => /^cus_[A-Za-z0-9]+$/.test(id)) ? session.customerIds : [];
}
export function revokeSession(cookie: string): void {
  if (!/^[A-Za-z0-9_-]{43}$/.test(cookie)) return;
  const sessions = readJson<Record<string, Session>>(FILE, {});
  delete sessions[digest(cookie)]; writeJson(FILE, sessions);
}
export { COOKIE as SESSION_COOKIE };
