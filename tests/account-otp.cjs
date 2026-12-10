const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { openAuth } = require('../lib/account-otp.cjs');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'a11y-otp-test-'));
try {
  const a = openAuth(dir), b = openAuth(dir), t = 100000000;
  const code = a.issue('Owner@Example.com', '192.0.2.1', t);
  assert.match(code, /^\d{8}$/);
  assert.equal(b.consume('owner@example.com', code, '192.0.2.1', t + 1), true);
  assert.equal(a.consume('owner@example.com', code, '192.0.2.1', t + 2), false);
  const expired = a.issue('expire@example.com', '192.0.2.1', t);
  assert.equal(a.consume('expire@example.com', expired, '192.0.2.1', t + 600000), false);
  const locked = a.issue('lock@example.com', '192.0.2.1', t);
  const wrong = locked === '00000000' ? '00000001' : '00000000';
  for (let i = 0; i < 5; i++) assert.equal(a.consume('lock@example.com', wrong, '192.0.2.1', t + i), false);
  assert.equal(a.consume('lock@example.com', locked, '192.0.2.1', t + 6), false);
  for (let i = 0; i < 3; i++) assert(a.issue('limit@example.com', '192.0.2.2', t));
  assert.equal(a.issue('limit@example.com', '192.0.2.2', t), null);
  assert(!fs.readFileSync(path.join(dir, 'account-otp.sqlite')).includes(Buffer.from(code)));
  a.close(); b.close();
  console.log('OTP: one-time use, expiry, attempt and issuance limits, concurrent DB instances passed');
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
