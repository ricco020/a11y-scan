import { NextRequest, NextResponse } from "next/server";
import { readJson, ScanRecord } from "../../../../lib/store";
export const runtime = "nodejs";
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const all = readJson<Record<string, ScanRecord>>("scans.json", {});
  const rec = all[id];
  if (!rec) return NextResponse.json({ error: "not found" }, { status: 404 });
  const orders = readJson<any[]>("orders.json", []);
  const paid = orders.some((o) => o.scanId === id && o.status === "paid");
  if (paid || !rec.result) return NextResponse.json({ ...rec, paid });
  // Free tier: every rule, impact and element count; the element locations and fix hints are the paid report.
  const violations = rec.result.violations.map((v: any) => ({ id: v.id, impact: v.impact, description: v.description, helpUrl: v.helpUrl, nodes: v.nodes }));
  return NextResponse.json({ ...rec, paid, result: { ...rec.result, violations } });
}
