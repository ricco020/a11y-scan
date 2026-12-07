"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function ScanForm({ locale, t }: { locale: string; t: Record<string, string> }) {
  const [url, setUrl] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const router = useRouter();
  async function go() {
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/scan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url, locale }) });
      const j = await r.json();
      if (!r.ok) { setErr(j.error || "error"); setBusy(false); return; }
      router.push(`/scan/${j.id}`);
    } catch { setErr("network error"); setBusy(false); }
  }
  return (
    <div>
      <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://your-site.com" />
      <p style={{ margin: "8px 0" }}>
        <button onClick={go} disabled={busy || !url}>{busy ? t.scanning : t.scan}</button>
      </p>
      {err && <p style={{ color: "#b91c1c" }}>{err}</p>}
    </div>
  );
}
