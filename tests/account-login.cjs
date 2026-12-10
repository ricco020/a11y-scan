const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const { openAuth } = require('../lib/account-otp.cjs');
process.env.ACCOUNT_LOGIN_ENABLED = '1';
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'a11y-login-'));
const db = openAuth(dir);
const code = db.issue('owner@example.com', '192.0.2.1'); db.close();
const source = fs.readFileSync('app/api/account/verify-code/route.ts', 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
const mod = new Module(path.resolve('app/api/account/verify-code/route.ts'), module); mod.filename = path.resolve('app/api/account/verify-code/route.ts'); mod.paths = module.paths;
const orig = mod.require.bind(mod);
const mocks = {
  '../../../../lib/account-otp.cjs': { openAuth: () => openAuth(dir) },
  '../../../../lib/account-request': { validAccountRequest: req => req.origin === 'https://siteaccesscheck.com', requestIp: () => '192.0.2.1', validEmail: s => typeof s === 'string' && s.includes('@') },
  '../../../../lib/account-session': { issueSession: ids => { assert.deepEqual(ids, ['cus_A']); return 'opaque-token'; }, SESSION_COOKIE: 'a11y_session', SESSION_MAX_AGE: 604800 },
  '../../../../lib/store': { readJson: () => [{ email: 'owner@example.com', customerId: 'cus_A' }, { email: 'other@example.com', customerId: 'cus_B' }] },
};
mod.require = name => name in mocks ? mocks[name] : orig(name); mod._compile(js, mod.filename);
const req = (email, value, origin = 'https://siteaccesscheck.com') => ({ origin, headers: { get: () => null }, json: async () => ({ email, code: value }) });
(async () => {
  assert.equal((await mod.exports.POST(req('owner@example.com', code, 'https://evil.example'))).status, 403);
  assert.equal((await mod.exports.POST(req('other@example.com', code))).status, 401);
  const res = await mod.exports.POST(req('OWNER@example.com', code));
  assert.equal(res.status, 200);
  const cookie = res.cookies.get('a11y_session');
  assert.equal(cookie.value, 'opaque-token'); assert.equal(cookie.httpOnly, true); assert.equal(cookie.secure, true); assert.equal(cookie.sameSite, 'strict');
  assert.equal((await mod.exports.POST(req('owner@example.com', code))).status, 401);
  console.log('login: origin, email ownership, secure cookie and replay checks passed');
})().finally(() => fs.rmSync(dir, { recursive: true, force: true })).catch(e => { console.error(e); process.exitCode = 1; });
