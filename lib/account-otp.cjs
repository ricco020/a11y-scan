// One-time email codes, stored as keyed digests. SQLite serializes concurrent attempts.
const { DatabaseSync } = require('node:sqlite');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

function openAuth(dir) {
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const keyPath = path.join(dir, 'account-otp.key');
  try { fs.writeFileSync(keyPath, crypto.randomBytes(32), { flag: 'wx', mode: 0o600 }); }
  catch (e) { if (e.code !== 'EEXIST') throw e; }
  const key = fs.readFileSync(keyPath);
  if (key.length !== 32) throw new Error('Invalid account key');
  const db = new DatabaseSync(path.join(dir, 'account-otp.sqlite'));
  fs.chmodSync(path.join(dir, 'account-otp.sqlite'), 0o600);
  db.exec('PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS limits (kind TEXT NOT NULL, ident TEXT NOT NULL, at INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS limits_lookup ON limits(kind,ident,at); CREATE TABLE IF NOT EXISTS codes (email TEXT PRIMARY KEY, digest TEXT NOT NULL, expires INTEGER NOT NULL, attempts INTEGER NOT NULL DEFAULT 0);');
  const hash = (value) => crypto.createHmac('sha256', key).update(value).digest('hex');
  const norm = email => typeof email === 'string' && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email.trim().toLowerCase() : '';
  const tx = fn => { db.exec('BEGIN IMMEDIATE'); try { const r = fn(); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw e; } };
  function limit(kind, ident, maximum, now) {
    const id = hash(kind + ':' + ident);
    const n = db.prepare('SELECT count(*) AS n FROM limits WHERE kind=? AND ident=? AND at>?').get(kind, id, now - 900000).n;
    if (n >= maximum) return false;
    db.prepare('INSERT INTO limits VALUES(?,?,?)').run(kind, id, now);
    return true;
  }
  function issue(email, ip, now = Date.now()) {
    email = norm(email);
    if (!email || typeof ip !== 'string' || !ip || ip.length > 64) return null;
    return tx(() => {
      db.prepare('DELETE FROM limits WHERE at<?').run(now - 900000);
      db.prepare('DELETE FROM codes WHERE expires<=?').run(now);
      if (!limit('issue-global', 'all', 60, now) || !limit('issue-ip', ip, 10, now) || !limit('issue-email', email, 3, now)) return null;
      const code = String(crypto.randomInt(0, 100000000)).padStart(8, '0');
      db.prepare('INSERT OR REPLACE INTO codes(email,digest,expires,attempts) VALUES(?,?,?,0)').run(hash(email), hash(email + ':' + code), now + 600000);
      return code;
    });
  }
  function consume(email, code, ip, now = Date.now()) {
    email = norm(email);
    if (!email || typeof code !== 'string' || !/^\d{8}$/.test(code) || typeof ip !== 'string' || !ip || ip.length > 64) return false;
    return tx(() => {
      if (!limit('verify-ip', ip, 30, now)) return false;
      const id = hash(email);
      const row = db.prepare('SELECT digest,expires,attempts FROM codes WHERE email=?').get(id);
      if (!row) return false;
      if (row.expires <= now || row.attempts >= 5) { db.prepare('DELETE FROM codes WHERE email=?').run(id); return false; }
      const good = crypto.timingSafeEqual(Buffer.from(row.digest, 'hex'), Buffer.from(hash(email + ':' + code), 'hex'));
      if (good || row.attempts + 1 >= 5) db.prepare('DELETE FROM codes WHERE email=?').run(id);
      else db.prepare('UPDATE codes SET attempts=attempts+1 WHERE email=?').run(id);
      return good;
    });
  }
  return { issue, consume, close: () => db.close() };
}
module.exports = { openAuth };
