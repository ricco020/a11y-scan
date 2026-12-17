"use client";
import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
type T = { [k: string]: string };
const TX: Record<string, T> = {
  en: { home: "Home", status: "Status", disc: "Automated technical report. Covers part of the WCAG 2.2 criteria. Not legal advice.", found: "rules failed", rule: "Rule", impact: "Impact", desc: "Description", el: "Elements", where: "Where and how to fix", lock: "Free scan: every failed rule and how many elements are affected. The full report adds the exact location of each element (CSS selector, HTML snippet) and the fix to apply, ready to hand to a developer.", buyH: "Get the full report or monitoring", invoice: "Invoice (PDF) issued by Stripe after payment, with your company VAT number if you enter it at checkout.", report: "Full WCAG 2.2 report: 49 EUR (one-time)", monitor: "Weekly monitoring: 19 EUR / month", confirming: "Payment received by Stripe, unlocking the report (a few seconds)...", unlocked: "Payment confirmed. Full report unlocked.", none: "No automated violation found on this page. Automated tools catch part of the issues only: a manual check is still advised.", print: "Print / save as PDF", pending: "Scan in progress, this page refreshes automatically.", pack: "Agency pack: 5 full reports, 149 EUR (29.80 EUR per report)", have: "Have a pack code?", redeem: "Unlock with my code", packCode: "Your agency pack code (keep it): use it on any other scan to unlock its full report. Reports left:" },
  fr: { home: "Accueil", status: "Statut", disc: "Rapport technique automatisé. Couvre une partie des critères WCAG 2.2. Pas un avis juridique.", found: "règles en échec", rule: "Règle", impact: "Gravité", desc: "Description", el: "Éléments", where: "Où et comment corriger", lock: "Scan gratuit : chaque règle en échec et le nombre d'éléments touchés. Le rapport complet ajoute l'emplacement exact de chaque élément (sélecteur CSS, extrait HTML) et la correction à appliquer, prêt à transmettre au développeur.", buyH: "Obtenir le rapport complet ou la surveillance", invoice: "Facture PDF émise par Stripe après paiement, avec le numéro de TVA de votre société si vous le saisissez au paiement.", report: "Rapport WCAG 2.2 complet : 49 EUR (paiement unique)", monitor: "Surveillance hebdomadaire : 19 EUR / mois", confirming: "Paiement reçu par Stripe, déverrouillage du rapport (quelques secondes)...", unlocked: "Paiement confirmé. Rapport complet déverrouillé.", none: "Aucune violation automatique détectée sur cette page. Les outils automatiques ne voient qu'une partie des problèmes : une vérification manuelle reste conseillée.", print: "Imprimer / enregistrer en PDF", pending: "Scan en cours, cette page se met à jour toute seule.", pack: "Pack agence : 5 rapports complets, 149 EUR (29,80 EUR le rapport)", have: "Vous avez un code de pack ?", redeem: "Déverrouiller avec mon code", packCode: "Votre code de pack agence (à conserver) : saisissez-le sur n'importe quel autre scan pour déverrouiller son rapport complet. Rapports restants :" },
  de: { home: "Start", status: "Status", disc: "Automatisierter technischer Bericht. Deckt einen Teil der WCAG-2.2-Kriterien ab. Keine Rechtsberatung.", found: "Regeln verletzt", rule: "Regel", impact: "Schwere", desc: "Beschreibung", el: "Elemente", where: "Fundstelle und Korrektur", lock: "Kostenloser Scan: jede verletzte Regel und die Zahl betroffener Elemente. Der vollständige Bericht nennt die genaue Stelle jedes Elements (CSS-Selektor, HTML-Ausschnitt) und die nötige Korrektur, bereit für Ihre Entwickler.", buyH: "Vollständigen Bericht oder Überwachung erhalten", invoice: "Rechnung (PDF) von Stripe nach der Zahlung, mit der USt-IdNr. Ihres Unternehmens, wenn Sie sie beim Bezahlen angeben.", report: "Vollständiger WCAG-2.2-Bericht: 49 EUR (einmalig)", monitor: "Wöchentliche Überwachung: 19 EUR / Monat", confirming: "Zahlung bei Stripe eingegangen, Bericht wird freigeschaltet (einige Sekunden)...", unlocked: "Zahlung bestätigt. Vollständiger Bericht freigeschaltet.", none: "Keine automatisch erkennbaren Verstöße auf dieser Seite. Automatische Tools finden nur einen Teil der Probleme: eine manuelle Prüfung bleibt ratsam.", print: "Drucken / als PDF speichern", pending: "Scan läuft, diese Seite aktualisiert sich automatisch.", pack: "Agenturpaket: 5 vollständige Berichte, 149 EUR (29,80 EUR pro Bericht)", have: "Sie haben einen Paketcode?", redeem: "Mit meinem Code freischalten", packCode: "Ihr Agenturpaket-Code (bitte aufbewahren): auf jedem weiteren Scan eingeben, um den vollständigen Bericht freizuschalten. Verbleibende Berichte:" },
  es: { home: "Inicio", status: "Estado", disc: "Informe técnico automatizado. Cubre parte de los criterios WCAG 2.2. No es asesoramiento jurídico.", found: "reglas incumplidas", rule: "Regla", impact: "Gravedad", desc: "Descripción", el: "Elementos", where: "Dónde y cómo corregir", lock: "Escaneo gratuito: cada regla incumplida y cuántos elementos afecta. El informe completo añade la ubicación exacta de cada elemento (selector CSS, fragmento HTML) y la corrección a aplicar, listo para su desarrollador.", buyH: "Obtener el informe completo o la supervisión", invoice: "Factura PDF emitida por Stripe tras el pago, con el NIF-IVA de su empresa si lo introduce al pagar.", report: "Informe WCAG 2.2 completo: 49 EUR (pago único)", monitor: "Supervisión semanal: 19 EUR / mes", confirming: "Pago recibido por Stripe, desbloqueando el informe (unos segundos)...", unlocked: "Pago confirmado. Informe completo desbloqueado.", none: "No se detectó ninguna infracción automática en esta página. Las herramientas automáticas solo detectan parte de los problemas: se aconseja una revisión manual.", print: "Imprimir / guardar como PDF", pending: "Escaneo en curso, esta página se actualiza sola.", pack: "Pack agencia: 5 informes completos, 149 EUR (29,80 EUR por informe)", have: "¿Tiene un código de pack?", redeem: "Desbloquear con mi código", packCode: "Su código de pack agencia (guárdelo): introdúzcalo en cualquier otro escaneo para desbloquear su informe completo. Informes restantes:" },
  it: { home: "Home", status: "Stato", disc: "Rapporto tecnico automatizzato. Copre parte dei criteri WCAG 2.2. Non è una consulenza legale.", found: "regole non rispettate", rule: "Regola", impact: "Gravità", desc: "Descrizione", el: "Elementi", where: "Dove e come correggere", lock: "Scansione gratuita: ogni regola non rispettata e quanti elementi coinvolge. Il rapporto completo aggiunge la posizione esatta di ogni elemento (selettore CSS, estratto HTML) e la correzione da applicare, pronto per lo sviluppatore.", buyH: "Ottieni il rapporto completo o il monitoraggio", invoice: "Fattura PDF emessa da Stripe dopo il pagamento, con la partita IVA della tua azienda se la inserisci al pagamento.", report: "Rapporto WCAG 2.2 completo: 49 EUR (una tantum)", monitor: "Monitoraggio settimanale: 19 EUR / mese", confirming: "Pagamento ricevuto da Stripe, sblocco del rapporto (pochi secondi)...", unlocked: "Pagamento confermato. Rapporto completo sbloccato.", none: "Nessuna violazione automatica rilevata su questa pagina. Gli strumenti automatici rilevano solo parte dei problemi: resta consigliato un controllo manuale.", print: "Stampa / salva in PDF", pending: "Scansione in corso, la pagina si aggiorna da sola.", pack: "Pacchetto agenzia: 5 rapporti completi, 149 EUR (29,80 EUR a rapporto)", have: "Hai un codice pacchetto?", redeem: "Sblocca con il mio codice", packCode: "Il tuo codice pacchetto agenzia (conservalo): inseriscilo su qualsiasi altra scansione per sbloccare il rapporto completo. Rapporti rimasti:" },
  nl: { home: "Home", status: "Status", disc: "Geautomatiseerd technisch rapport. Dekt een deel van de WCAG 2.2-criteria. Geen juridisch advies.", found: "regels geschonden", rule: "Regel", impact: "Ernst", desc: "Beschrijving", el: "Elementen", where: "Waar en hoe herstellen", lock: "Gratis scan: elke geschonden regel en hoeveel elementen geraakt zijn. Het volledige rapport voegt de exacte plek van elk element toe (CSS-selector, HTML-fragment) en de oplossing, klaar voor uw ontwikkelaar.", buyH: "Volledig rapport of monitoring", invoice: "Factuur (PDF) van Stripe na betaling, met het btw-nummer van uw bedrijf als u het bij het afrekenen invult.", report: "Volledig WCAG 2.2-rapport: 49 EUR (eenmalig)", monitor: "Wekelijkse monitoring: 19 EUR / maand", confirming: "Betaling ontvangen door Stripe, rapport wordt ontgrendeld (enkele seconden)...", unlocked: "Betaling bevestigd. Volledig rapport ontgrendeld.", none: "Geen automatisch detecteerbare overtreding op deze pagina. Automatische tools vinden slechts een deel van de problemen: handmatige controle blijft aangeraden.", print: "Afdrukken / opslaan als PDF", pending: "Scan bezig, deze pagina ververst automatisch.", pack: "Bureaupakket: 5 volledige rapporten, 149 EUR (29,80 EUR per rapport)", have: "Heeft u een pakketcode?", redeem: "Ontgrendelen met mijn code", packCode: "Uw bureaupakket-code (bewaar deze): vul hem in op elke andere scan om het volledige rapport te ontgrendelen. Resterende rapporten:" },
  sv: { home: "Hem", status: "Status", disc: "Automatiserad teknisk rapport. Täcker en del av WCAG 2.2-kriterierna. Ingen juridisk rådgivning.", found: "regler bryts", rule: "Regel", impact: "Allvar", desc: "Beskrivning", el: "Element", where: "Var och hur du åtgärdar", lock: "Gratis skanning: varje regel som bryts och hur många element som berörs. Den fullständiga rapporten lägger till exakt plats för varje element (CSS-selektor, HTML-utdrag) och åtgärden, redo för din utvecklare.", buyH: "Få hela rapporten eller bevakning", invoice: "Faktura (PDF) från Stripe efter betalning, med ert momsregistreringsnummer om du anger det i kassan.", report: "Fullständig WCAG 2.2-rapport: 49 EUR (engångsbelopp)", monitor: "Veckovis bevakning: 19 EUR / månad", confirming: "Betalning mottagen av Stripe, rapporten låses upp (några sekunder)...", unlocked: "Betalning bekräftad. Hela rapporten upplåst.", none: "Inga automatiskt upptäckbara överträdelser på sidan. Automatiska verktyg hittar bara en del av problemen: manuell kontroll rekommenderas.", print: "Skriv ut / spara som PDF", pending: "Skanning pågår, sidan uppdateras automatiskt.", pack: "Byråpaket: 5 fullständiga rapporter, 149 EUR (29,80 EUR per rapport)", have: "Har du en paketkod?", redeem: "Lås upp med min kod", packCode: "Din byråpaketkod (spara den): ange den på vilken annan skanning som helst för att låsa upp hela rapporten. Rapporter kvar:" },
};
const SEV: Record<string, Record<string, string>> = {
  fr: { critical: "critique", serious: "grave", moderate: "modéré", minor: "mineur" },
  de: { critical: "kritisch", serious: "schwer", moderate: "mittel", minor: "gering" },
  es: { critical: "crítico", serious: "grave", moderate: "moderado", minor: "menor" },
  it: { critical: "critico", serious: "grave", moderate: "moderato", minor: "minore" },
  nl: { critical: "kritiek", serious: "ernstig", moderate: "matig", minor: "klein" },
  sv: { critical: "kritisk", serious: "allvarlig", moderate: "måttlig", minor: "mindre" },
};
const MONITOR_CLEAN: Record<string, string> = {
  en: "Monitor this page weekly for new accessibility issues.",
  fr: "Surveillez cette page chaque semaine pour détecter de nouveaux problèmes d’accessibilité.",
  de: "Überwachen Sie diese Seite wöchentlich auf neue Barrierefreiheitsprobleme.",
  es: "Supervise esta página semanalmente para detectar nuevos problemas de accesibilidad.",
  it: "Monitora questa pagina ogni settimana per rilevare nuovi problemi di accessibilità.",
  nl: "Controleer deze pagina wekelijks op nieuwe toegankelijkheidsproblemen.",
  sv: "Bevaka sidan varje vecka för nya tillgänglighetsproblem.",
};
const WP_RESCUE: Record<string, [string, string]> = {
  en: ["WordPress site hacked or blocked? Cleanup for 299 EUR excl. VAT", "en"],
  fr: ["Site WordPress piraté ou bloqué ? Nettoyage 299 EUR HT", "fr"],
  de: ["WordPress-Website gehackt oder gesperrt? Bereinigung für 299 EUR zzgl. MwSt.", "de"],
  es: ["¿Sitio WordPress hackeado o bloqueado? Limpieza por 299 EUR sin IVA", "es"],
};
const sev = (loc: string, k: string) => (SEV[loc] && SEV[loc][k]) || k;
const IMP: Record<string, string> = { critical: "#fecaca", serious: "#fee2e2", moderate: "#fef3c7", minor: "#e0e7ff" };
export default function ScanPage() {
  const { id } = useParams<{ id: string }>();
  const sp = useSearchParams();
  const returned = sp.get("paid") === "1";
  const sessionId = returned ? sp.get("cs") || "" : "";
  const [rec, setRec] = useState<any>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    let stop = false, n = 0;
    const tick = async () => {
      n++;
      try {
        const r = await fetch(`/api/scan/${id}${sessionId ? `?cs=${encodeURIComponent(sessionId)}` : ""}`, { cache: "no-store" });
        const j = await r.json();
        if (!stop) setRec(j);
        const finished = j.status === "done" || j.status === "error";
        // Back from Stripe: keep polling until the webhook has recorded the payment (max ~2 min).
        if (finished && (!returned || j.paid || n > 40)) return;
      } catch { if (!stop) setErr("network error"); }
      setTimeout(tick, 3000);
    };
    tick();
    return () => { stop = true; };
  }, [id, returned, sessionId]);
  const t = TX[(rec && rec.locale) || "en"] || TX.en;
  async function buy(plan: string) {
    const r = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan, scanId: id, locale: rec?.locale || "en" }) });
    const j = await r.json();
    if (j.url) location.href = j.url; else alert(j.error || "error");
  }
  const [code, setCode] = useState("");
  const [rmsg, setRmsg] = useState("");
  async function redeem() {
    const r = await fetch("/api/redeem", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, scanId: id }) });
    const j = await r.json();
    if (j.ok) location.reload(); else setRmsg(j.error || "error");
  }
  if (!rec) return <p>...</p>;
  const done = rec.status === "done";
  const paid = !!rec.paid;
  const loc = rec.locale || "en";
  const v: any[] = (rec.result && rec.result.violations) || [];
  const buyBox = !paid && (
    <div className="card">
      <h2>{t.buyH}</h2>
      <p>{t.lock}</p>
      <div className="buy-actions">
        <button className="btn" onClick={() => buy("report")}>{t.report}</button>
        <button className="btn ghost" onClick={() => buy("monitor")}>{t.monitor}</button>
        <button className="btn ghost" onClick={() => buy("pack")}>{t.pack}</button>
      </div>
      {t.invoice && <p className="muted" style={{ marginTop: 8, fontSize: "0.9rem" }}>{t.invoice}</p>}
      <p style={{ marginTop: 12 }}>
        <label htmlFor="packcode">{t.have}</label>{" "}
        <input id="packcode" value={code} onChange={(e) => setCode(e.target.value)} placeholder="PACK-..." style={{ padding: 6, maxWidth: 200 }} />{" "}
        <button className="btn ghost" onClick={redeem} disabled={!code}>{t.redeem}</button>
        {rmsg && <span style={{ color: "#b91c1c" }}> {rmsg}</span>}
      </p>
    </div>
  );
  return (
    <div className="wrap" style={{ paddingTop: 24, paddingBottom: 48 }}>
      <p><a href={`/${loc}`}>{t.home}</a></p>
      <h1 style={{ overflowWrap: "anywhere", fontSize: "clamp(1.2rem, 5vw, 2rem)" }}>{rec.url}</h1>
      <p>{t.status}: {rec.status} {rec.finishedAt ? `(${rec.finishedAt.slice(0, 16).replace("T", " ")} UTC)` : ""}</p>
      {!done && rec.status !== "error" && <p>{t.pending}</p>}
      {err && <p style={{ color: "#b91c1c" }}>{err}</p>}
      {returned && !paid && done && <p className="card"><strong>{t.confirming}</strong></p>}
      {paid && <p className="card"><strong>{t.unlocked}</strong> <button onClick={() => window.print()}>{t.print}</button></p>}
      {paid && rec.pack && <p className="card">{t.packCode} {rec.pack.remaining}<br /><strong style={{ fontSize: "1.3rem", userSelect: "all" }}>{rec.pack.code}</strong></p>}
      <p><em>{t.disc}</em></p>
      {done && rec.result && (
        <div>
          <div className="card">
            <h2>{rec.result.totalViolations} {t.found}</h2>
            <p>{Object.entries(rec.result.counts).map(([k, n]) => <span key={k} className="badge" style={{ background: IMP[k] || "#e0e7ff", color: "#111", marginRight: 6, padding: "2px 8px", borderRadius: 4 }}>{sev(loc, k)}: {String(n)}</span>)}</p>
          </div>
          {rec.result.totalViolations === 0 && <><p>{t.none}</p><div className="card"><p>{MONITOR_CLEAN[loc] || MONITOR_CLEAN.en}</p><button className="btn" onClick={() => buy("monitor")}>{t.monitor}</button></div></>}
          <p>{loc === "fr" ? <a href={`/fr/generateur-declaration-accessibilite?scan=${id}`}>Générer la déclaration d'accessibilité de cette page à partir de ce scan (gratuit)</a> : <a href={`/en/accessibility-statement-generator?scan=${id}`}>Generate the accessibility statement for this page from this scan (free)</a>}</p>
          {v.length > 0 && !paid && buyBox}
          {v.length > 0 && (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr><th align="left">{t.rule}</th><th align="left">{t.impact}</th><th align="left">{t.desc}</th><th align="left">{t.el}</th></tr></thead>
              <tbody>
                {v.map((x: any) => (
                  <tr key={x.id} style={{ borderTop: "1px solid #e2e8f0", verticalAlign: "top" }}>
                    <td><a href={x.helpUrl}>{x.id}</a></td><td>{sev(loc, x.impact)}</td>
                    <td>{x.description}
                      {paid && Array.isArray(x.targets) && x.targets.length > 0 && (
                        <details open><summary>{t.where}</summary>
                          <ol>{x.targets.map((s: string, i: number) => (
                            <li key={i} style={{ marginBottom: 6 }}><code>{s}</code>
                              {x.html && x.html[i] ? <pre style={{ whiteSpace: "pre-wrap", fontSize: 12, background: "#f8fafc", padding: 4 }}>{x.html[i]}</pre> : null}
                              {x.fixes && x.fixes[i] ? <div style={{ fontSize: 13 }}>{x.fixes[i]}</div> : null}
                            </li>))}</ol>
                        </details>)}
                    </td>
                    <td>{x.nodes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
      {done && rec.result && rec.result.wordpress && (() => { const w = WP_RESCUE[loc] || WP_RESCUE.en; return <p className="card"><a href={`https://wpcarerescue.com/${w[1]}/?ref=siteaccesscheck`}>{w[0]}</a></p>; })()}
      {rec.status === "error" && <p style={{ color: "#b91c1c" }}>{String(rec.error).split("\n")[0]}</p>}
      {done && v.length > 5 && !paid && buyBox}
    </div>
  );
}
