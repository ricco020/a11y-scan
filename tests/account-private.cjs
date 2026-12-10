const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const ts = require('typescript');
const db = {
  'monitors.json': [
    { customerId: 'cus_A', subscriptionId: 'sub_A', url: 'https://a.example', active: true, scanHistory: [{ at: '2026-12-10', scanId: 'a1' }, { at: '2026-12-10', scanId: 'a2' }, { at: '2026-12-10', scanId: 'wrong' }] },
    { customerId: 'cus_B', subscriptionId: 'sub_B', url: 'https://b.example', active: true, scanHistory: [{ at: '2026-12-10', scanId: 'b1' }] },
    { subscriptionId: 'sub_old', url: 'https://old.example', active: true, scanHistory: [{ scanId: 'old' }] },
  ],
  'scans.json': { a1: { id: 'a1', privateMonitor: 'sub_A', result: { sensitive: 'A1' } }, a2: { id: 'a2', privateMonitor: 'sub_A', result: { sensitive: 'A2' } }, b1: { id: 'b1', privateMonitor: 'sub_B' }, wrong: { id: 'wrong', privateMonitor: 'sub_B' }, old: { id: 'old' } },
};
const store = { readJson: (n, fallback) => db[n] || fallback, writeJson: (n, v) => { db[n] = v; } };
function load(file, mocks) {
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
  const mod = new Module(file, module); mod.filename = file; mod.paths = module.paths;
  const original = mod.require.bind(mod); mod.require = name => name in mocks ? mocks[name] : original(name);
  mod._compile(code, file); return mod.exports;
}
const sessions = load('lib/account-session.ts', { './store': store });
const access = load('lib/account-monitors.ts', { './store': store });
const api = load('app/api/account/monitors/[id]/route.ts', { '../../../../../lib/account-session': sessions, '../../../../../lib/account-monitors': access });
const list = load('app/api/account/monitors/route.ts', { '../../../../lib/account-session': sessions, '../../../../lib/account-monitors': access });
const portal = load('app/api/account/portal/route.ts', { '../../../../lib/account-session': sessions, '../../../../lib/account-monitors': access, '../../../../lib/stripe': { SITE: 'https://siteaccesscheck.com' } });
const req = (token, origin = 'https://siteaccesscheck.com') => ({ cookies: { get: () => token ? { value: token } : undefined }, headers: { get: key => key === 'origin' ? origin : null }, json: async () => ({ customerId: 'cus_A' }) });
const params = id => ({ params: Promise.resolve({ id }) });
(async () => {
  assert.throws(() => sessions.issueSession(['sub_A']));
  const a = sessions.issueSession(['cus_A']); const b = sessions.issueSession(['cus_B']);
  assert(!JSON.stringify(db['account-sessions.json']).includes(a));
  assert.equal(sessions.sessionCustomers('cus_A').length, 0);
  assert.equal((await api.GET(req(), params('a1'))).status, 401);
  for (const id of ['a1', 'a2']) {
    const response = await api.GET(req(a), params(id));
    assert.equal(response.status, 200); assert.equal((await response.json()).id, id);
    assert.match(response.headers.get('cache-control'), /no-store/);
    assert.equal((await api.GET(req(b), params(id))).status, 404);
  }
  assert.equal((await api.GET(req(a), params('b1'))).status, 404);
  assert.equal((await api.GET(req(a), params('wrong'))).status, 404);
  assert.equal((await api.GET(req(a), params('old'))).status, 404);
  assert.equal((await list.GET(req(a))).status, 200);
  assert.equal((await (await list.GET(req(a))).json()).monitors.length, 1);
  assert.equal((await portal.POST(req(a, 'https://evil.example'))).status, 403);
  assert.equal((await portal.POST(req(b))).status, 404);
  const multi = sessions.issueSession(['cus_A', 'cus_B']);
  assert.equal((await api.GET(req(multi), params('a1'))).status, 200);
  assert.equal((await api.GET(req(multi), params('b1'))).status, 200);
  assert.equal((await portal.POST(req())).status, 401);
  const previous = process.env.STRIPE_SECRET_KEY; process.env.STRIPE_SECRET_KEY = 'test_only';
  const originalFetch = global.fetch; let body;
  global.fetch = async (_url, options) => { body = options.body; return { ok: true, json: async () => ({ url: 'https://billing.stripe.com/p/session' }) }; };
  assert.equal((await portal.POST(req(a))).status, 200); assert.equal(body.get('customer'), 'cus_A'); assert.equal(body.get('configuration'), 'bpc_1Ul7S9IjutMXe9x8WyvZLyoK');
  global.fetch = async () => ({ ok: true, json: async () => ({ url: 'https://evil.example/' }) });
  assert.equal((await portal.POST(req(a))).status, 503);
  global.fetch = originalFetch; if (previous === undefined) delete process.env.STRIPE_SECRET_KEY; else process.env.STRIPE_SECRET_KEY = previous;
  sessions.revokeSession(a); assert.equal((await api.GET(req(a), params('a1'))).status, 401);
  sessions.revokeSession(multi); const hashB = Object.keys(db['account-sessions.json'])[0]; db['account-sessions.json'][hashB].expiresAt = Date.now() - 1;
  assert.equal(sessions.sessionCustomers(b).length, 0);
  console.log('account privacy: two scans, isolation, expiry, revocation, portal and CSRF checks passed');
})().catch(err => { console.error(err); process.exitCode = 1; });
