"use client";
import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
const DISC = "Automated technical report. Covers part of the WCAG 2.2 criteria. Not legal advice.";
export default function ScanPage() {
  const { id } = useParams<{ id: string }>();
  const sp = useSearchParams();
  const paidParam = sp.get("paid") === "1";
  const [rec, setRec] = useState<any>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    let stop = false;
    const tick = async () => {
      try {
        const r = await fetch(`/api/scan/${id}`);
        const j = await r.json();
        if (!stop) setRec(j);
        if (j.status === "done" || j.status === "error") return;
      } catch { if (!stop) setErr("network error"); }
      setTimeout(tick, 3000);
    };
    tick();
    return () => { stop = true; };
  }, [id]);
  async function buy(plan: string) {
    const r = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan, scanId: id, locale: rec?.locale || "en" }) });
    const j = await r.json();
    if (j.url) location.href = j.url; else alert(j.error || "error");
  }
  if (!rec) return <p>Loading...</p>;
  const done = rec.status === "done";
  const paid = rec.paid || paidParam;
  return (
    <div>
      <p><a href="/en">Home</a></p>
      <h1>Scan {id}</h1>
      <p>URL: {rec.url}</p>
      <p>Status: {rec.status} {rec.finishedAt ? `(${rec.finishedAt})` : ""}</p>
      {err && <p style={{ color: "#b91c1c" }}>{err}</p>}
      <p><em>{DISC}</em></p>
      {done && rec.result && (
        <div>
          <div className="card">
            <h2>{rec.result.totalViolations} violations found ({rec.result.wcag}, {rec.result.tool})</h2>
            <p>{Object.entries(rec.result.counts).map(([k, v]) => <span key={k} className="badge" style={{ background: k === "critical" || k === "serious" ? "#fee2e2" : k === "moderate" ? "#fef3c7" : "#e0e7ff", marginRight: 6 }}>{k}: {String(v)}</span>)}</p>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr><th align="left">Rule</th><th align="left">Impact</th><th align="left">Description</th><th align="left">Elements</th></tr></thead>
            <tbody>
              {rec.result.violations.slice(0, paid ? undefined : 10).map((v: any) => (
                <tr key={v.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                  <td><a href={v.helpUrl}>{v.id}</a></td><td>{v.impact}</td><td>{v.description}</td><td>{v.nodes}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!paid && <p>... {Math.max(0, rec.result.totalViolations - 10)} more in the full report</p>}
        </div>
      )}
      {rec.status === "error" && <p style={{ color: "#b91c1c" }}>{rec.error}</p>}
      {(done || rec.status === "error") && (
        <div className="card">
          {paid ? <p><strong>Payment received.</strong> Full report unlocked.</p> : (
            <>
              <h2>Get the full report or monitoring</h2>
              <p><button onClick={() => buy("report")}>Full WCAG 2.2 report - 49 EUR</button></p>
              <p><button onClick={() => buy("monitor")}>Weekly monitoring - 19 EUR / month</button></p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
