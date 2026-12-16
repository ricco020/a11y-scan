const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'a11y-webhook-test-'));
process.chdir(dir);
process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test';
const { NextRequest } = require('next/server');
const { POST } = require(process.argv[2]);
async function send(type, object) {
  const body = JSON.stringify({ type, data: { object } });
  const timestamp = '123';
  const mac = crypto.createHmac('sha256', process.env.STRIPE_WEBHOOK_SECRET).update(timestamp + '.' + body).digest('hex');
  const response = await POST(new NextRequest('http://localhost/api/webhook/stripe', { method: 'POST', body, headers: { 'stripe-signature': `t=${timestamp},v1=${mac}` } }));
  assert.equal(response.status, 200);
}
(async () => {
  fs.mkdirSync('data');
  fs.writeFileSync('data/scans.json', JSON.stringify({ abc123: { url: 'https://example.test', status: 'done' } }));
  const checkout = id => ({ id: 'cs_test_' + id, payment_status: 'paid', mode: 'subscription', subscription: 'sub_' + id, customer: 'cus_123', metadata: { plan: 'monitor', scanId: 'abc123', projet: 'a11y-scan' } });
  await send('customer.subscription.deleted', { id: 'sub_first' });
  await send('checkout.session.completed', checkout('first'));
  assert.equal(fs.existsSync('data/monitors.json'), false);
  await send('checkout.session.completed', checkout('second'));
  await send('customer.subscription.deleted', { id: 'sub_second' });
  await send('checkout.session.completed', checkout('second'));
  const monitors = JSON.parse(fs.readFileSync('data/monitors.json', 'utf8'));
  assert.equal(monitors.length, 1);
  assert.equal(monitors[0].active, false);
  console.log('Webhook cancellation before and after checkout: 0 active monitors');
})().finally(() => fs.rmSync(dir, { recursive: true, force: true })).catch(e => { console.error(e); process.exitCode = 1; });
