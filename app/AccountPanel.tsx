"use client";
import { useEffect, useState } from "react";
type Entry = { at: string; scanId: string };
type Monitor = { customerId: string; url: string; active: boolean; scans: Entry[] };
type Scan = { id: string; status: string; result?: { totalViolations: number; counts: Record<string, number>; violations: { id: string; impact: string; description: string; nodes: number; helpUrl: string }[] } };
async function post(path: string, body: unknown) {
  const r = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  let j: Record<string, string> = {}; try { j = await r.json(); } catch {}
  return { ok: r.ok, status: r.status, j };
}
export default function AccountPanel() {
  const [step, setStep] = useState<"load" | "email" | "code" | "in">("load");
  const [email, setEmail] = useState(""); const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [info, setInfo] = useState("");
  const [monitors, setMonitors] = useState<Monitor[]>([]); const [open, setOpen] = useState<Record<string, Scan | "loading" | "error">>({});
  async function loadMonitors() {
    const r = await fetch("/api/account/monitors", { cache: "no-store" });
    if (r.status === 401) { setStep("email"); return; }
    if (!r.ok) { setErr("Account unavailable, please retry later."); setStep("email"); return; }
    const j = await r.json(); setMonitors(j.monitors || []); setStep("in");
  }
  useEffect(() => { loadMonitors(); }, []);
  async function requestCode() {
    setBusy(true); setErr(""); setInfo("");
    const r = await post("/api/account/request-code", { email: email.trim() });
    setBusy(false);
    if (r.ok) { setStep("code"); setInfo("If this email has a monitoring subscription, a code is on its way. Check your inbox and spam folder."); }
    else if (r.status === 429) setErr("Too many requests. Wait a few minutes and retry.");
    else if (r.status === 400) setErr("Enter a valid email address.");
    else setErr("Sign-in is temporarily unavailable.");
  }
  async function verify() {
    setBusy(true); setErr("");
    const r = await post("/api/account/verify-code", { email: email.trim(), code: code.trim() });
    setBusy(false);
    if (r.ok) { setCode(""); setInfo(""); await loadMonitors(); }
    else if (r.status === 400) setErr("The code has 8 digits.");
    else setErr("Invalid or expired code, or no subscription for this email.");
  }
  async function portal(customerId: string) {
    setBusy(true); setErr("");
    const r = await post("/api/account/portal", { customerId });
    setBusy(false);
    if (r.ok && r.j.url) window.location.href = r.j.url; else setErr("Billing portal unavailable, please retry.");
  }
  async function toggle(id: string) {
    if (open[id]) { const n = { ...open }; delete n[id]; setOpen(n); return; }
    setOpen(o => ({ ...o, [id]: "loading" }));
    const r = await fetch(`/api/account/monitors/${encodeURIComponent(id)}`, { cache: "no-store" });
    const j = r.ok ? await r.json() : null;
    setOpen(o => ({ ...o, [id]: j || "error" }));
  }
  if (step === "load") return <p className="muted">Loading...</p>;
  if (step !== "in") return (
    <div className="panel" style={{ marginTop: 24 }}>
      <label htmlFor="acct-email">Email used at checkout</label>
      <input id="acct-email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} disabled={step === "code"} placeholder="you@company.com" />
      {step === "email" && <p style={{ marginTop: 12 }}><button className="btn" onClick={requestCode} disabled={busy || !email}>{busy ? "Sending..." : "Email me a code"}</button></p>}
      {step === "code" && <>
        <label htmlFor="acct-code" style={{ display: "block", marginTop: 14 }}>8-digit code</label>
        <input id="acct-code" inputMode="numeric" autoComplete="one-time-code" maxLength={8} value={code} onChange={e => setCode(e.target.value.replace(/\D/g, ""))} />
        <p style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="btn" onClick={verify} disabled={busy || code.length !== 8}>{busy ? "Checking..." : "Sign in"}</button>
          <button className="btn ghost" onClick={() => { setStep("email"); setCode(""); setInfo(""); }}>Change email</button>
        </p>
      </>}
      {info && <p className="ok" role="status">{info}</p>}
      {err && <p className="err" role="alert">{err}</p>}
    </div>
  );
  return (
    <div style={{ marginTop: 24, display: "grid", gap: 16 }}>
      {err && <p className="err" role="alert">{err}</p>}
      {!monitors.length && <p className="muted">No monitored page found for this account.</p>}
      {monitors.map((m, i) => (
        <div className="panel" key={m.customerId + m.url + i}>
          <p style={{ margin: 0 }}><span className={m.active ? "tag pro" : "tag"}>{m.active ? "Active" : "Ended"}</span> <strong style={{ wordBreak: "break-all" }}>{m.url}</strong></p>
          {!m.scans.length && <p className="muted">No weekly scan yet. The first one runs within 7 days of subscribing.</p>}
          <ul style={{ paddingLeft: 18 }}>
            {[...m.scans].reverse().map(s => { const d = open[s.scanId]; return (
              <li key={s.scanId} style={{ margin: "8px 0" }}>
                <button className="btn sm ghost" onClick={() => toggle(s.scanId)}>{new Date(s.at).toLocaleDateString()} scan</button>
                {d === "loading" && <span className="muted"> loading...</span>}
                {d === "error" && <span className="muted"> unavailable</span>}
                {d && typeof d === "object" && (d.result ? (
                  <div style={{ marginTop: 8 }}>
                    <p>{d.result.totalViolations} issue types found.</p>
                    <ul>{d.result.violations.map(v => <li key={v.id}><strong>{v.impact}</strong> {v.description} ({v.nodes} elements) <a href={v.helpUrl} rel="noopener noreferrer" target="_blank">fix guide</a></li>)}</ul>
                  </div>) : <span className="muted"> {d.status}</span>)}
              </li>); })}
          </ul>
          <p style={{ marginBottom: 0 }}><button className="btn sm" onClick={() => portal(m.customerId)} disabled={busy}>Manage billing or cancel</button></p>
        </div>
      ))}
    </div>
  );
}
