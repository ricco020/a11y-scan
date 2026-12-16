const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'monitor-recovery-test-'));
process.chdir(dir);
const { isRecoverableMonitor, recoverMonitor } = require(process.argv[2]);
const session = { status: 'complete', payment_status: 'paid', mode: 'subscription',
  metadata: { projet: 'a11y-scan', plan: 'monitor', scanId: 'abc123' }, customer: 'cus_123',
  customer_details: { email: 'buyer@example.test' }, subscription: { id: 'sub_123', customer: 'cus_123', status: 'active' },
  line_items: { has_more: false, data: [{ price: { id: 'price_123' }, quantity: 1 }] } };
assert.equal(isRecoverableMonitor(session, 'price_123'), true);
for (const change of [
  { payment_status: 'unpaid' }, { status: 'open' }, { mode: 'payment' },
  { metadata: { ...session.metadata, projet: 'other' } },
  { metadata: { ...session.metadata, plan: 'report' } },
  { subscription: { ...session.subscription, status: 'canceled' } },
  { subscription: { ...session.subscription, customer: 'cus_other' } },
  { line_items: { has_more: true, data: session.line_items.data } },
  { line_items: { has_more: false, data: [{ price: { id: 'price_wrong' }, quantity: 1 }] } },
]) assert.equal(isRecoverableMonitor({ ...session, ...change }, 'price_123'), false);
try {
  fs.mkdirSync('data');
  fs.writeFileSync('data/scans.json', JSON.stringify({ abc123: { url: 'https://example.test/', locale: 'fr', status: 'done' } }));
  assert.equal(recoverMonitor(session), true);
  assert.equal(recoverMonitor(session), true);
  const monitors = JSON.parse(fs.readFileSync('data/monitors.json'));
  assert.equal(monitors.length, 1); assert.equal(monitors[0].customerId, 'cus_123');
  assert.equal(monitors[0].subscriptionId, 'sub_123'); assert.equal(monitors[0].url, 'https://example.test/');
  monitors[0].active = false; fs.writeFileSync('data/monitors.json', JSON.stringify(monitors));
  recoverMonitor(session); assert.equal(JSON.parse(fs.readFileSync('data/monitors.json'))[0].active, false);
  assert.equal(recoverMonitor({ ...session, metadata: { ...session.metadata, scanId: 'missing' } }), false);
  fs.writeFileSync('data/monitors.json', '[]');
  fs.writeFileSync('data/canceled-subscriptions.json', JSON.stringify(['sub_123']));
  assert.equal(recoverMonitor(session), false);
  assert.equal(JSON.parse(fs.readFileSync('data/monitors.json')).length, 0);
  console.log('Monitor recovery: verification, delivery, idempotency and cancellation OK');
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
