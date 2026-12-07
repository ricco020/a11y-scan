import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson, ScanRecord } from "../../../lib/store";
import { enqueueScan, validUrl } from "../../../lib/scan";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  let body: any; try { body = await req.json(); } catch { return NextResponse.json({ error: "bad json" }, { status: 400 }); }
  const url = validUrl(String(body.url || ""));
  if (!url) return NextResponse.json({ error: "invalid url" }, { status: 400 });
  const locale = ["en","de","fr","nl","it","es","sv"].includes(body.locale) ? body.locale : "en";
  const id = crypto.randomUUID().replace(/-/g, "").slice(0, 12);
  const rec: ScanRecord = { id, url, locale, status: "queued", createdAt: new Date().toISOString() };
  const all = readJson<Record<string, ScanRecord>>("scans.json", {});
  all[id] = rec; writeJson("scans.json", all);
  enqueueScan(rec);
  return NextResponse.json({ id, status: "queued" });
}
