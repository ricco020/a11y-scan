import { isPrivateMonitorScan } from "../../../lib/monitor-private";
import { NextRequest, NextResponse } from "next/server";
import { createCheckout } from "../../../lib/stripe";
import { readJson, ScanRecord } from "../../../lib/store";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  let body: any; try { body = await req.json(); } catch { return NextResponse.json({ error: "bad json" }, { status: 400 }); }
  const plan = body.plan === "monitor" ? "monitor" : body.plan === "pack" ? "pack" : "report";
  // Monitoring is sold only when private history and self-service cancellation are enabled (switch in the service env).
  if (plan === "monitor" && process.env.MONITOR_CHECKOUT_ENABLED !== "1") {
    const messages: Record<string, string> = {
      fr: "La surveillance est temporairement indisponible. Aucun paiement ne sera demandé.",
      de: "Die Überwachung ist vorübergehend nicht verfügbar. Es wird keine Zahlung verlangt.",
      es: "La supervisión no está disponible temporalmente. No se solicitará ningún pago.",
      it: "Il monitoraggio è temporaneamente non disponibile. Non verrà richiesto alcun pagamento.",
      nl: "Monitoring is tijdelijk niet beschikbaar. Er wordt geen betaling gevraagd.",
      sv: "Bevakning är tillfälligt inte tillgänglig. Ingen betalning kommer att begäras.",
      en: "Monitoring is temporarily unavailable. No payment will be requested.",
    };
    return NextResponse.json({ error: messages[String(body.locale || "en").slice(0, 2)] || messages.en }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  const scanId = String(body.scanId || "").slice(0, 20);
  const locale = String(body.locale || "en").slice(0, 2);
  if (!scanId) return NextResponse.json({ error: "scanId required" }, { status: 400 });
  const scan = readJson<Record<string, ScanRecord>>("scans.json", {})[scanId];
  if (!scan || isPrivateMonitorScan(scanId, scan.privateMonitor) || scan.status !== "done" || !scan.result) {
    return NextResponse.json({ error: "Scan not finished or unavailable" }, { status: 409 });
  }
  const url = await createCheckout(plan, scanId, locale);
  if (!url) return NextResponse.json({ error: "stripe not configured" }, { status: 500 });
  return NextResponse.json({ url });
}
