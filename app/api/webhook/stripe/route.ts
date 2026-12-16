import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { appendLine, readJson, writeJson, ScanRecord } from "../../../../lib/store";
export const runtime = "nodejs";
function verify(raw: string, sig: string, secret: string): boolean {
  const parts = sig.split(","); const t = parts.find((p) => p.startsWith("t="))?.slice(2);
  const v1 = parts.find((p) => p.startsWith("v1="))?.slice(3);
  if (!t || !v1) return false;
  const mac = crypto.createHmac("sha256", secret).update(t + "." + raw).digest("hex");
  return crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(v1));
}
export async function POST(req: NextRequest) {
  const raw = await req.text();
  const sig = req.headers.get("stripe-signature") || "";
  const secret = process.env.STRIPE_WEBHOOK_SECRET || "";
  if (!secret || !verify(raw, sig, secret)) return NextResponse.json({ error: "bad sig" }, { status: 400 });
  const ev = JSON.parse(raw);
  const s0 = ev.data?.object || {};
  const settled = ev.type === "checkout.session.async_payment_succeeded" || s0.payment_status === "paid" || s0.payment_status === "no_payment_required";
  if ((ev.type === "checkout.session.completed" || ev.type === "checkout.session.async_payment_succeeded") && settled) {
    const s = s0;
    appendLine("orders.jsonl", JSON.stringify({
      at: new Date().toISOString(), sessionId: s.id, status: "paid", mode: s.mode,
      plan: s.metadata?.plan, scanId: s.metadata?.scanId, projet: s.metadata?.projet,
      amount_total: s.amount_total, currency: s.currency, customer_email: s.customer_details?.email || s.customer_email,
    }));
    const orders = readJson<any[]>("orders.json", []);
    orders.push({ sessionId: s.id, scanId: s.metadata?.scanId, status: "paid" });
    writeJson("orders.json", orders);
    if (s.metadata?.scanId) {
      const all = readJson<Record<string, ScanRecord>>("scans.json", {});
      if (all[s.metadata.scanId]) { all[s.metadata.scanId].paid = true; writeJson("scans.json", all); }
    }
    if (s.metadata?.plan === "pack" && s.amount_total === 14900) {
      // Agency pack: the scan used at checkout is unlocked above, plus 4 credits for other scans.
      const credits = readJson<Record<string, any>>("credits.json", {});
      if (!Object.values(credits).some((c: any) => c.sessionId === s.id)) {
        const code = "PACK-" + crypto.randomBytes(6).toString("hex").toUpperCase();
        credits[code] = { sessionId: s.id, remaining: 4, used: [s.metadata?.scanId], email: s.customer_details?.email || "", createdAt: new Date().toISOString() };
        writeJson("credits.json", credits);
      }
    }
    if (s.metadata?.plan === "monitor" && s.metadata?.scanId) {
      const all = readJson<Record<string, ScanRecord>>("scans.json", {});
      const url = all[s.metadata.scanId]?.url;
      if (url) {
        const mons = readJson<any[]>("monitors.json", []);
        const canceled = readJson<string[]>("canceled-subscriptions.json", []);
        if (!canceled.includes(s.subscription) && !mons.some((m) => m.subscriptionId === s.subscription)) {
          mons.push({ url, locale: all[s.metadata.scanId]?.locale || "en",
            email: s.customer_details?.email || s.customer_email || "",
            customerId: typeof s.customer === "string" && /^cus_[A-Za-z0-9]+$/.test(s.customer) ? s.customer : undefined,
            subscriptionId: s.subscription, active: true,
            createdAt: new Date().toISOString(), lastScan: null, scanHistory: [] });
          writeJson("monitors.json", mons);
        }
      }
    }
  }
  if (ev.type === "customer.subscription.deleted") {
    const sub = ev.data.object;
    const canceled = readJson<string[]>("canceled-subscriptions.json", []);
    if (!canceled.includes(sub.id)) { canceled.push(sub.id); writeJson("canceled-subscriptions.json", canceled); }
    const mons = readJson<any[]>("monitors.json", []);
    const i = mons.findIndex((m) => m.subscriptionId === sub.id);
    if (i >= 0) { mons[i].active = false; writeJson("monitors.json", mons); }
  }
  return NextResponse.json({ received: true });
}
