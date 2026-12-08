import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson, appendLine, ScanRecord } from "../../../lib/store";
export const runtime = "nodejs";
// Spend one agency-pack credit to unlock the full report of a finished scan.
export async function POST(req: NextRequest) {
  let body: any; try { body = await req.json(); } catch { return NextResponse.json({ error: "bad json" }, { status: 400 }); }
  const code = String(body.code || "").trim().toUpperCase().slice(0, 30);
  const scanId = String(body.scanId || "").slice(0, 20);
  if (!/^PACK-[0-9A-F]{12}$/.test(code) || !scanId) return NextResponse.json({ error: "invalid code" }, { status: 400 });
  const scans = readJson<Record<string, ScanRecord>>("scans.json", {});
  if (!scans[scanId] || scans[scanId].status !== "done") return NextResponse.json({ error: "scan not finished" }, { status: 409 });
  const credits = readJson<Record<string, any>>("credits.json", {});
  const c = credits[code];
  if (!c) return NextResponse.json({ error: "invalid code" }, { status: 404 });
  const orders = readJson<any[]>("orders.json", []);
  if (orders.some((o) => o.scanId === scanId && o.status === "paid")) return NextResponse.json({ ok: true, remaining: c.remaining });
  if (!(c.remaining > 0)) return NextResponse.json({ error: "no credit left" }, { status: 402 });
  c.remaining -= 1; c.used = [...(c.used || []), scanId];
  writeJson("credits.json", credits);
  orders.push({ sessionId: "pack:" + code, scanId, status: "paid" });
  writeJson("orders.json", orders);
  appendLine("orders.jsonl", JSON.stringify({ at: new Date().toISOString(), sessionId: c.sessionId, scanId, status: "paid", projet: "a11y-scan", plan: "pack-credit" }));
  return NextResponse.json({ ok: true, remaining: c.remaining });
}
