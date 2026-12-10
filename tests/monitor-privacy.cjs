const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const ts = require('typescript');
const crypto = require('node:crypto');
const { NextResponse } = require('next/server');
const secret = 'a'.repeat(64);
const data = { 'monitors.json': [{ subscriptionId: 'sub_test', active: true, url: 'https://example.com/', locale: 'en', scanHistory: [{ scanId: 'legacy' }] }], 'scans.json': { legacy: { id: 'legacy', status: 'done' } } };
const store = { readJson: (name, fallback) => data[name] || fallback, writeJson: (name, value) => { data[name] = value; }, appendLine() {} };
function load(file, mocks) {
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } }).outputText;
  const mod = new Module(file, module); mod.filename = file; mod.paths = module.paths;
  const original = mod.require.bind(mod); mod.require = name => name in mocks ? mocks[name] : original(name);
  mod._compile(code, file); return mod.exports;
}
const privacy = load('lib/monitor-private.ts', { './store': store });
let enqueued = null;
const scanApi = load('app/api/monitor-scan/route.ts', { '../../../lib/store': store, '../../../lib/scan': { validUrl: x => x, enqueueScan: x => { enqueued = x; } }, fs: { readFileSync: () => secret } });
const publicApi = load('app/api/scan/[id]/route.ts', { '../../../../lib/store': store, '../../../../lib/monitor-private': privacy, '../../../../lib/recover-report': {}, crypto });
const mcp = load('app/mcp/route.ts', { '../../lib/store': store, '../../lib/monitor-private': privacy, '../../lib/scan': {}, '../../lib/stripe': { SITE: 'https://example.com' } });
const request = (header, body) => ({ headers: { get: () => header }, json: async () => body });
(async () => {
  assert.equal((await scanApi.POST(request('', { subscriptionId: 'sub_test' }))).status, 403);
  assert.equal((await scanApi.POST(request(secret, { subscriptionId: 'missing' }))).status, 404);
  const ok = await scanApi.POST(request(secret, { subscriptionId: 'sub_test' }));
  assert.equal(ok.status, 200); const created = await ok.json();
  assert.equal(created.id.length, 32); assert.equal(data['scans.json'][created.id].privateMonitor, 'sub_test'); assert.equal(enqueued.id, created.id);
  const publicReq = { nextUrl: new URL('https://example.com/') };
  for (const id of [created.id, 'legacy']) {
    assert.equal((await publicApi.GET(publicReq, { params: Promise.resolve({ id }) })).status, 404);
    const result = await mcp.POST(request('', { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'get_scan_result', arguments: { id } } }));
    assert.equal((await result.json()).result.isError, true);
  }
  data['monitors.json'][0].active = false;
  assert.equal((await scanApi.POST(request(secret, { subscriptionId: 'sub_test' }))).status, 404);
  console.log('privacy: 7 checks passed (authentication, inactive subscription, private and historical scans)');
})().catch(err => { console.error(err); process.exitCode = 1; });
