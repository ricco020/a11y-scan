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
  if (secret && !verify(raw, sig, secret)) return NextResponse.json({ error: "bad sig" }, { status: 400 });
  const ev = JSON.parse(raw);
  if (ev.type === "checkout.session.completed" || ev.type === "checkout.session.async_payment_succeeded") {
    const s = ev.data.object;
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
  }
  return NextResponse.json({ received: true });
}
