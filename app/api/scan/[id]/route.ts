import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson, appendLine, ScanRecord } from "../../../../lib/store";
import { isPaidReport } from "../../../../lib/recover-report";
export const runtime = "nodejs";
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const all = readJson<Record<string, ScanRecord>>("scans.json", {});
  const rec = all[id];
  if (!rec) return NextResponse.json({ error: "not found" }, { status: 404 });
  const orders = readJson<any[]>("orders.json", []);
  let paid = orders.some((o) => o.scanId === id && o.status === "paid");
  const cs = req.nextUrl.searchParams.get("cs") || "";
  const key = process.env.STRIPE_SECRET_KEY;
  const price = process.env.STRIPE_PRICE_REPORT || "";
  if (!paid && rec.status === "done" && /^cs_(live|test)_[a-zA-Z0-9]+$/.test(cs) && key && price) {
    try {
      const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${cs}?expand[]=line_items`, {
        headers: { Authorization: `Bearer ${key}` }, cache: "no-store", signal: AbortSignal.timeout(8000),
      });
      if (response.ok && isPaidReport(await response.json(), id, price)) {
        // Re-read after the network request: the webhook may have recorded the order meanwhile.
        const latest = readJson<any[]>("orders.json", []);
        if (!latest.some((o) => o.sessionId === cs && o.status === "paid")) {
          latest.push({ sessionId: cs, scanId: id, status: "paid" });
          writeJson("orders.json", latest);
          appendLine("orders.jsonl", JSON.stringify({ at: new Date().toISOString(), sessionId: cs, scanId: id, status: "paid", projet: "a11y-scan", plan: "report", source: "checkout-return" }));
        }
        paid = true;
      }
    } catch { /* The signed webhook remains the primary delivery mechanism. */ }
  }
  let pack: { code: string; remaining: number } | undefined;
  if (paid && /^cs_(live|test)_[a-zA-Z0-9]+$/.test(cs)) {
    const credits = readJson<Record<string, any>>("credits.json", {});
    const hit = Object.entries(credits).find(([, c]: [string, any]) => c.sessionId === cs);
    if (hit) pack = { code: hit[0], remaining: hit[1].remaining };
  }
  if (paid || !rec.result) return NextResponse.json({ ...rec, paid, pack });
  // Free tier: every rule, impact and element count; the element locations and fix hints are the paid report.
  const violations = rec.result.violations.map((v: any) => ({ id: v.id, impact: v.impact, description: v.description, helpUrl: v.helpUrl, nodes: v.nodes }));
  return NextResponse.json({ ...rec, paid, result: { ...rec.result, violations } });
}
