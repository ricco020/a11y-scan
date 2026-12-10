import { NextRequest, NextResponse } from "next/server";
import { createCheckout } from "../../../lib/stripe";
import { readJson, ScanRecord } from "../../../lib/store";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  let body: any; try { body = await req.json(); } catch { return NextResponse.json({ error: "bad json" }, { status: 400 }); }
  const plan = body.plan === "monitor" ? "monitor" : body.plan === "pack" ? "pack" : "report";
  const scanId = String(body.scanId || "").slice(0, 20);
  const locale = String(body.locale || "en").slice(0, 2);
  if (!scanId) return NextResponse.json({ error: "scanId required" }, { status: 400 });
  const scan = readJson<Record<string, ScanRecord>>("scans.json", {})[scanId];
  if (!scan || scan.status !== "done" || !scan.result) {
    return NextResponse.json({ error: "Scan not finished or unavailable" }, { status: 409 });
  }
  const url = await createCheckout(plan, scanId, locale);
  if (!url) return NextResponse.json({ error: "stripe not configured" }, { status: 500 });
  return NextResponse.json({ url });
}
