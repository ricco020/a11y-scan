import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson, ScanRecord } from "../../lib/store";
import { enqueueScan, validUrl } from "../../lib/scan";
import { SITE } from "../../lib/stripe";
import { isPrivateMonitorScan } from "../../lib/monitor-private";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Remote MCP server (Streamable HTTP, stateless, JSON responses). Same free data as the web form:
// rules, impact and element counts. Element locations and fixes stay in the paid report.
const MAX_PER_DAY = 10;
const H = { "Access-Control-Allow-Origin": "*" };
const TOOLS = [
  { name: "scan_accessibility", title: "Scan a web page for accessibility issues",
    description: "Run an automated WCAG 2.2 scan (axe-core in a real headless Chrome) on a public URL. Waits up to 40 s and returns the violated rules with severity and number of failing elements. Pages behind bot challenges are reported as blocked, not as clean. If still running, call get_scan_result with the returned id.",
    inputSchema: { type: "object", properties: { url: { type: "string", description: "Public http(s) URL to scan" } }, required: ["url"] },
    annotations: { readOnlyHint: true, openWorldHint: true } },
  { name: "get_scan_result", title: "Get a scan result",
    description: "Get the result of a scan started with scan_accessibility.",
    inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] },
    annotations: { readOnlyHint: true, openWorldHint: false } },
];

function summary(rec: ScanRecord) {
  const link = `${SITE}/scan/${rec.id}`;
  if (rec.status === "error") return { id: rec.id, url: rec.url, status: "error", error: (rec.error || "").split("\n")[0].slice(0, 300) };
  if (rec.status !== "done" || !rec.result) return { id: rec.id, url: rec.url, status: rec.status, next: "call get_scan_result with this id" };
  const v = (rec.result as any).violations || [];
  const byImpact: Record<string, number> = {};
  for (const x of v) byImpact[x.impact || "unknown"] = (byImpact[x.impact || "unknown"] || 0) + 1;
  return { id: rec.id, url: rec.url, status: "done", violated_rules: v.length, by_impact: byImpact,
    violations: v.map((x: any) => ({ rule: x.id, impact: x.impact, description: x.description, failing_elements: Array.isArray(x.nodes) ? x.nodes.length : x.nodes, help: x.helpUrl })),
    report_page: link,
    full_report: "Failing element selectors, HTML snippets and fix hints: one-time report 49 EUR, or weekly monitoring 19 EUR/month, at " + link,
    note: "Automated scan covers part of WCAG 2.2; not legal advice." };
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function GET() { return new NextResponse(null, { status: 405, headers: { Allow: "POST", ...H } }); }
export async function OPTIONS() { return new NextResponse(null, { status: 204, headers: { ...H, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "content-type, accept, mcp-protocol-version, mcp-session-id" } }); }

export async function POST(req: NextRequest) {
  let msg: any; try { msg = await req.json(); } catch { return NextResponse.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400, headers: H }); }
  if (!msg || typeof msg !== "object" || Array.isArray(msg)) return NextResponse.json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Single JSON-RPC request expected" } }, { status: 400, headers: H });
  const { id, method } = msg; const params = msg.params || {};
  if (id === undefined || id === null) return new NextResponse(null, { status: 202, headers: H });
  const ok = (result: any) => NextResponse.json({ jsonrpc: "2.0", id, result }, { headers: H });
  const text = (obj: any, isError = false) => ok({ content: [{ type: "text", text: JSON.stringify(obj) }], structuredContent: obj, ...(isError ? { isError: true } : {}) });
  if (method === "initialize") return ok({ protocolVersion: params.protocolVersion || "2025-06-18", capabilities: { tools: {} },
    serverInfo: { name: "siteaccesscheck", title: "Site Access Check (WCAG 2.2 scan)", version: "1.0.0" },
    instructions: `Free automated WCAG 2.2 accessibility scans (${MAX_PER_DAY} per day per IP). Full reports and monitoring at ${SITE}.` });
  if (method === "ping") return ok({});
  if (method === "tools/list") return ok({ tools: TOOLS });
  if (method === "tools/call") {
    const args = params.arguments || {};
    if (params.name === "get_scan_result") {
      const rec = readJson<Record<string, ScanRecord>>("scans.json", {})[String(args.id || "")];
      return rec && !isPrivateMonitorScan(rec.id, rec.privateMonitor) ? text(summary(rec)) : text({ error: "not found" }, true);
    }
    if (params.name !== "scan_accessibility") return NextResponse.json({ jsonrpc: "2.0", id, error: { code: -32602, message: "Unknown tool" } }, { headers: H });
    const url = validUrl(String(args.url || ""));
    if (!url) return text({ error: "invalid url" }, true);
    const ip = (req.headers.get("x-forwarded-for") || "?").split(",")[0].trim();
    const day = new Date().toISOString().slice(0, 10);
    const lim = readJson<Record<string, number>>("mcp-usage.json", {});
    const k = `${day}|${ip}`;
    if ((lim[k] || 0) >= MAX_PER_DAY) return text({ error: "free_daily_limit", limit: MAX_PER_DAY, more: SITE }, true);
    for (const key of Object.keys(lim)) if (!key.startsWith(day)) delete lim[key];
    lim[k] = (lim[k] || 0) + 1; writeJson("mcp-usage.json", lim);
    const sid = crypto.randomUUID().replace(/-/g, "").slice(0, 12);
    const rec: ScanRecord = { id: sid, url, locale: "en", status: "queued", createdAt: new Date().toISOString() };
    (rec as any).source = "mcp";
    const all = readJson<Record<string, ScanRecord>>("scans.json", {}); all[sid] = rec; writeJson("scans.json", all);
    enqueueScan(rec);
    for (let i = 0; i < 20; i++) {
      await sleep(2000);
      const cur = readJson<Record<string, ScanRecord>>("scans.json", {})[sid];
      if (cur && (cur.status === "done" || cur.status === "error")) return text(summary(cur), cur.status === "error");
    }
    return text(summary(readJson<Record<string, ScanRecord>>("scans.json", {})[sid] || rec));
  }
  return NextResponse.json({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } }, { headers: H });
}
