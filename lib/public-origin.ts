// Trusted public origin for redirects. Never derived from the Host header or
// the request URL: behind the local reverse proxy those are http://localhost:3119.
const FALLBACK = 'https://siteaccesscheck.com';

export function publicOrigin(configured: string | undefined = process.env['NEXT_PUBLIC_SITE_URL']): string {
  try {
    const u = new URL(configured || FALLBACK);
    if (u.protocol === 'https:' && u.hostname !== 'localhost') return u.origin;
  } catch { /* fall through */ }
  return FALLBACK;
}
