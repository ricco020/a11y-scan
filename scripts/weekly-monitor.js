// Private monitoring scans are created only by the authenticated internal endpoint.
const fs = require('fs'); const path = require('path');
const DATA = path.join(process.cwd(), 'data');
const API = process.env.A11Y_API || 'https://siteaccesscheck.com';
function readJson(n, fallback) { try { return JSON.parse(fs.readFileSync(path.join(DATA, n), 'utf8')); } catch { return fallback; } }
function writeJson(n, v) { const f = path.join(DATA, n); const t = f + '.tmp'; fs.writeFileSync(t, JSON.stringify(v)); fs.renameSync(t, f); }
(async () => {
  const secret = fs.readFileSync('/srv/secours/a11y-monitor.secret', 'utf8').trim();
  const limit = Date.now() - 6 * 24 * 3600 * 1000;
  const candidates = readJson('monitors.json', []).filter(m => m.active && (!m.lastScan || Date.parse(m.lastScan) <= limit));
  let n = 0;
  for (const candidate of candidates) {
    try {
      const r = await fetch(API + '/api/monitor-scan', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-monitor-secret': secret }, body: JSON.stringify({ subscriptionId: candidate.subscriptionId }), signal: AbortSignal.timeout(15000) });
      if (!r.ok) { console.error('monitor scan HTTP', r.status); continue; }
      const result = await r.json();
      if (!result.id) continue;
      // Reload after network IO so a cancellation or another new customer is not overwritten.
      const latest = readJson('monitors.json', []);
      const monitor = latest.find(m => m.subscriptionId === candidate.subscriptionId);
      if (!monitor) continue;
      const at = new Date().toISOString();
      monitor.lastScan = at;
      monitor.scanHistory = (monitor.scanHistory || []).concat([{ at, scanId: result.id }]).slice(-52);
      writeJson('monitors.json', latest); n++;
    } catch (e) { console.error('monitor scan failed', e.message); }
  }
  console.log(new Date().toISOString(), 'weekly-monitor:', n, 'rescans');
})().catch(e => { console.error('weekly-monitor failed', e.message); process.exitCode = 1; });
