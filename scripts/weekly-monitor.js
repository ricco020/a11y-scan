// Weekly monitoring cron: re-scan every active monitor not scanned in the last 6 days.
// The scans go through the app's own queue (POST /api/scan), so they serialize with user scans.
const fs = require("fs"); const path = require("path");
const DATA = path.join(process.cwd(), "data");
// 0.0.0.0:3119 is held by an unrelated older process; the app listens on ::1 via Caddy.
const API = process.env.A11Y_API || "https://siteaccesscheck.com";
function readJson(n, f) { try { return JSON.parse(fs.readFileSync(path.join(DATA, n), "utf8")); } catch { return f; } }
function writeJson(n, v) { const f = path.join(DATA, n); const t = f + ".tmp"; fs.writeFileSync(t, JSON.stringify(v)); fs.renameSync(t, f); }
(async () => {
  const mons = readJson("monitors.json", []);
  const limit = Date.now() - 6 * 24 * 3600 * 1000;
  let n = 0;
  for (const m of mons) {
    if (!m.active) continue;
    if (m.lastScan && Date.parse(m.lastScan) > limit) continue;
    try {
      const r = await fetch(API + "/api/scan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: m.url, locale: m.locale || "en" }) });
      const j = await r.json();
      if (j.id) {
        m.lastScan = new Date().toISOString();
        m.scanHistory = (m.scanHistory || []).concat([{ at: m.lastScan, scanId: j.id }]).slice(-52);
        n++;
      }
    } catch (e) { console.error("scan fail", m.url, e.message); }
  }
  writeJson("monitors.json", mons);
  console.log(new Date().toISOString(), "weekly-monitor:", n, "rescans");
})();
