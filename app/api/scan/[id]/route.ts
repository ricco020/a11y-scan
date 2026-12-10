import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson, appendLine, ScanRecord } from "../../../../lib/store";
import { isPaidCheckout } from "../../../../lib/recover-report";
import crypto from "crypto";
import { isPrivateMonitorScan } from "../../../../lib/monitor-private";
export const runtime = "nodejs";
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const all = readJson<Record<string, ScanRecord>>("scans.json", {});
  const rec = all[id];
  if (!rec || isPrivateMonitorScan(id, rec.privateMonitor)) return NextResponse.json({ error: "not found" }, { status: 404, headers: { "Cache-Control": "no-store" } });
  const orders = readJson<any[]>("orders.json", []);
  let paid = orders.some((o) => o.scanId === id && o.status === "paid");
  const cs = req.nextUrl.searchParams.get("cs") || "";
  const key = process.env.STRIPE_SECRET_KEY;
  const reportPrice = process.env.STRIPE_PRICE_REPORT || "";
  const packPrice = process.env.STRIPE_PRICE_PACK || "";
  // Also recover a missing pack code when the report order already exists.
  const creditsBefore = readJson<Record<string, any>>("credits.json", {});
  const hasPack = Object.values(creditsBefore).some((c: any) => c.sessionId === cs);
  if ((!paid || !hasPack) && rec.status === "done" && /^cs_(live|test)_[a-zA-Z0-9]+$/.test(cs) && key && (reportPrice || packPrice)) {
    try {
      const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${cs}?expand[]=line_items`, {
        headers: { Authorization: `Bearer ${key}` }, cache: "no-store", signal: AbortSignal.timeout(8000),
      });
      if (response.ok) {
        const session = await response.json();
        const isPack = isPaidCheckout(session, id, packPrice, "pack");
        const isReport = isPaidCheckout(session, id, reportPrice, "report");
        if (isPack || isReport) {
          const latest = readJson<any[]>("orders.json", []);
          if (!latest.some((o) => o.sessionId === cs && o.status === "paid")) {
            latest.push({ sessionId: cs, scanId: id, status: "paid" });
            writeJson("orders.json", latest);
            appendLine("orders.jsonl", JSON.stringify({ at: new Date().toISOString(), sessionId: cs, scanId: id, status: "paid", projet: "a11y-scan", plan: isPack ? "pack" : "report", source: "checkout-return" }));
          }
          if (isPack) {
            const credits = readJson<Record<string, any>>("credits.json", {});
            if (!Object.values(credits).some((c: any) => c.sessionId === cs)) {
              const code = "PACK-" + crypto.randomBytes(6).toString("hex").toUpperCase();
              credits[code] = { sessionId: cs, remaining: 4, used: [id], email: session.customer_details?.email || "", createdAt: new Date().toISOString() };
              writeJson("credits.json", credits);
            }
          }
          paid = true;
        }
      }
    } catch { /* The signed webhook remains the primary delivery mechanism. */ }
  }
  let pack: { code: string; remaining: number } | undefined;
  if (paid && /^cs_(live|test)_[a-zA-Z0-9]+$/.test(cs)) {
    const credits = readJson<Record<string, any>>("credits.json", {});
    const hit = Object.entries(credits).find(([, c]: [string, any]) => c.sessionId === cs && c.used?.[0] === id);
    if (hit) pack = { code: hit[0], remaining: hit[1].remaining };
  }
  if (paid || !rec.result) return NextResponse.json({ ...rec, paid, pack });
  // Free tier: every rule, impact and element count; the element locations and fix hints are the paid report.
  const violations = rec.result.violations.map((v: any) => ({ id: v.id, impact: v.impact, description: v.description, helpUrl: v.helpUrl, nodes: v.nodes }));
  return NextResponse.json({ ...rec, paid, result: { ...rec.result, violations } });
}
