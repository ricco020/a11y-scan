"use client";
import { useEffect, useMemo, useState } from "react";

type V = { id: string; impact: string; description: string; nodes: number };
type L = "en" | "fr" | "de" | "nl" | "it" | "es" | "sv";

const T: Record<L, any> = {
  en: {
    org: "Organisation name", site: "Website URL", status: "Conformance status", std: "Standard",
    full: "Fully conformant", partial: "Partially conformant", non: "Not conformant",
    email: "Contact email for accessibility feedback", days: "Reply time (working days)",
    scan: "Optional: scan ID or result URL from Site Access Check (fills the known issues)",
    load: "Load scan issues", loading: "Loading...", notfound: "Scan not found or not finished",
    extra: "Other known limitations (one per line)", out: "Your statement (plain text)", html: "Copy as HTML", txt: "Copy text", copied: "Copied",
    title: (o: string) => `Accessibility statement for ${o}`,
    commit: (o: string, u: string, s: string) => `${o} is committed to making ${u} accessible to everyone, including people with disabilities. We aim to meet ${s}.`,
    stat: (st: string, s: string) => `Conformance status: ${st} with ${s}.`,
    stmap: { full: "fully conformant", partial: "partially conformant", non: "not conformant" },
    limh: "Known limitations", scanline: (d: string, n: number) => `An automated check with axe-core on ${d} found ${n} rule(s) not met:`,
    el: (n: number) => `${n} element(s)`,
    none: "No known limitations at the date of this statement.",
    fbh: "Feedback and contact", fb: (e: string, d: string) => `If you meet an accessibility barrier on this website, contact us at ${e}. We aim to reply within ${d} working days.`,
    meth: (d: string) => `This statement was prepared on ${d} by self-assessment and automated testing. It will be reviewed after significant changes to the website.`,
    note: "Automated tests cover part of the WCAG criteria. A complete statement also needs manual checks (keyboard, screen reader, content).",
    imp: { critical: "critical", serious: "serious", moderate: "moderate", minor: "minor" },
  },
  fr: {
    org: "Nom de l'organisation", site: "Adresse du site", status: "État de conformité", std: "Référentiel",
    full: "Totalement conforme", partial: "Partiellement conforme", non: "Non conforme",
    email: "E-mail de contact accessibilité", days: "Délai de réponse (jours ouvrés)",
    scan: "Facultatif : identifiant ou URL d'un scan Site Access Check (remplit les non-conformités)",
    load: "Charger le scan", loading: "Chargement...", notfound: "Scan introuvable ou non terminé",
    extra: "Autres limites connues (une par ligne)", out: "Votre déclaration (texte)", html: "Copier en HTML", txt: "Copier le texte", copied: "Copié",
    title: (o: string) => `Déclaration d'accessibilité de ${o}`,
    commit: (o: string, u: string, s: string) => `${o} s'engage à rendre ${u} accessible à tous, y compris aux personnes en situation de handicap. Le référentiel visé est ${s}.`,
    stat: (st: string, s: string) => `État de conformité : ${st} au référentiel ${s}.`,
    stmap: { full: "totalement conforme", partial: "partiellement conforme", non: "non conforme" },
    limh: "Contenus non accessibles", scanline: (d: string, n: number) => `Un contrôle automatisé (axe-core) du ${d} relève ${n} règle(s) non respectée(s) :`,
    el: (n: number) => `${n} élément(s)`,
    none: "Aucune limite connue à la date de cette déclaration.",
    fbh: "Retour d'information et contact", fb: (e: string, d: string) => `Si vous rencontrez un défaut d'accessibilité sur ce site, écrivez à ${e}. Nous répondons sous ${d} jours ouvrés.`,
    meth: (d: string) => `Déclaration établie le ${d} par auto-évaluation et tests automatisés. Elle sera revue après toute modification importante du site.`,
    note: "Les tests automatisés couvrent une partie des critères WCAG. Une déclaration complète demande aussi des vérifications manuelles (clavier, lecteur d'écran, contenus). Les organismes publics français suivent le modele RGAA.",
    imp: { critical: "critique", serious: "grave", moderate: "modérée", minor: "mineure" },
  },
  de: {
    org: "Name der Organisation",
    site: "Adresse der Website",
    status: "Konformitätsstatus",
    std: "Standard",
    full: "Vollständig konform",
    partial: "Teilweise konform",
    non: "Nicht konform",
    email: "Kontakt-E-Mail für Barrierefreiheit",
    days: "Antwortzeit (Werktage)",
    scan: "Optional: Scan-ID oder Ergebnis-URL von Site Access Check (füllt die bekannten Mängel)",
    load: "Scan laden",
    loading: "Lädt...",
    notfound: "Scan nicht gefunden oder nicht abgeschlossen",
    extra: "Weitere bekannte Einschränkungen (eine pro Zeile)",
    out: "Ihre Erklärung (Text)",
    html: "Als HTML kopieren",
    txt: "Text kopieren",
    copied: "Kopiert",
    title: (o: string) => `Barrierefreiheitserklärung von ${o}`,
    commit: (o: string, u: string, s: string) => `${o} setzt sich dafür ein, ${u} für alle zugänglich zu machen, auch für Menschen mit Behinderungen. Angestrebter Standard: ${s}.`,
    stat: (st: string, s: string) => `Konformitätsstatus: {st} mit ${s}.`,
    stmap: { full: "vollständig konform", partial: "teilweise konform", non: "nicht konform" },
    limh: "Nicht barrierefreie Inhalte",
    scanline: (d: string, n: number) => `Eine automatisierte Prüfung (axe-core) vom ${d} hat ${n} nicht erfüllte Regel(n) ergeben:`,
    el: (n: number) => `${n} Element(e)`,
    none: "Zum Datum dieser Erklärung sind keine Einschränkungen bekannt.",
    fbh: "Feedback und Kontakt",
    fb: (e: string, d: string) => `Wenn Sie auf dieser Website auf eine Barriere stoßen, schreiben Sie an ${e}. Wir antworten innerhalb von ${d} Werktagen.`,
    meth: (d: string) => `Diese Erklärung wurde am ${d} durch Selbstbewertung und automatisierte Tests erstellt. Sie wird nach wesentlichen Änderungen der Website überprüft.`,
    note: "Automatisierte Tests decken nur einen Teil der WCAG-Kriterien ab. Eine vollständige Erklärung braucht auch manuelle Prüfungen (Tastatur, Screenreader, Inhalte). Maßgeblich sind die Anforderungen des BFSG und der EN 301 549.",
    imp: {"critical": "kritisch", "serious": "schwerwiegend", "moderate": "mittel", "minor": "gering"},
  },
  nl: {
    org: "Naam van de organisatie",
    site: "Websiteadres",
    status: "Conformiteitsstatus",
    std: "Norm",
    full: "Volledig conform",
    partial: "Gedeeltelijk conform",
    non: "Niet conform",
    email: "Contact-e-mail voor toegankelijkheid",
    days: "Reactietijd (werkdagen)",
    scan: "Optioneel: scan-ID of resultaat-URL van Site Access Check (vult de bekende problemen in)",
    load: "Scan laden",
    loading: "Laden...",
    notfound: "Scan niet gevonden of niet voltooid",
    extra: "Andere bekende beperkingen (één per regel)",
    out: "Uw verklaring (tekst)",
    html: "Kopieer als HTML",
    txt: "Kopieer tekst",
    copied: "Gekopieerd",
    title: (o: string) => `Toegankelijkheidsverklaring van ${o}`,
    commit: (o: string, u: string, s: string) => `${o} wil ${u} toegankelijk maken voor iedereen, ook voor mensen met een beperking. De beoogde norm is ${s}.`,
    stat: (st: string, s: string) => `Conformiteitsstatus: {st} met ${s}.`,
    stmap: { full: "volledig conform", partial: "gedeeltelijk conform", non: "niet conform" },
    limh: "Niet-toegankelijke inhoud",
    scanline: (d: string, n: number) => `Een geautomatiseerde controle (axe-core) op ${d} vond ${n} niet-nageleefde regel(s):`,
    el: (n: number) => `${n} element(en)`,
    none: "Op de datum van deze verklaring zijn geen beperkingen bekend.",
    fbh: "Feedback en contact",
    fb: (e: string, d: string) => `Loopt u tegen een toegankelijkheidsprobleem aan op deze website, mail dan naar ${e}. Wij reageren binnen ${d} werkdagen.`,
    meth: (d: string) => `Deze verklaring is op ${d} opgesteld door zelfbeoordeling en geautomatiseerde tests. Ze wordt herzien na belangrijke wijzigingen aan de website.`,
    note: "Geautomatiseerde tests dekken slechts een deel van de WCAG-criteria. Een volledige verklaring vraagt ook handmatige controles (toetsenbord, schermlezer, inhoud).",
    imp: {"critical": "kritiek", "serious": "ernstig", "moderate": "matig", "minor": "gering"},
  },
  it: {
    org: "Nome dell'organizzazione",
    site: "Indirizzo del sito",
    status: "Stato di conformità",
    std: "Norma",
    full: "Pienamente conforme",
    partial: "Parzialmente conforme",
    non: "Non conforme",
    email: "E-mail di contatto per l'accessibilità",
    days: "Tempo di risposta (giorni lavorativi)",
    scan: "Facoltativo: ID o URL di un scan di Site Access Check (compila le non conformità)",
    load: "Carica la scansione",
    loading: "Caricamento...",
    notfound: "Scansione non trovata o non terminata",
    extra: "Altre limitazioni note (una per riga)",
    out: "La tua dichiarazione (testo)",
    html: "Copia come HTML",
    txt: "Copia il testo",
    copied: "Copiato",
    title: (o: string) => `Dichiarazione di accessibilità di ${o}`,
    commit: (o: string, u: string, s: string) => `${o} si impegna a rendere ${u} accessibile a tutti, comprese le persone con disabilità. Lo standard di riferimento è ${s}.`,
    stat: (st: string, s: string) => `Stato di conformità: {st} a ${s}.`,
    stmap: { full: "pienamente conforme", partial: "parzialmente conforme", non: "non conforme" },
    limh: "Contenuti non accessibili",
    scanline: (d: string, n: number) => `Un controllo automatico (axe-core) del ${d} ha rilevato ${n} regola/e non rispettata/e:`,
    el: (n: number) => `${n} elemento/i`,
    none: "Alla data di questa dichiarazione non sono note limitazioni.",
    fbh: "Feedback e contatti",
    fb: (e: string, d: string) => `Se incontri una barriera di accessibilità su questo sito, scrivi a ${e}. Rispondiamo entro ${d} giorni lavorativi.`,
    meth: (d: string) => `Dichiarazione redatta il ${d} tramite autovalutazione e test automatici. Sarà rivista dopo modifiche rilevanti del sito.`,
    note: "I test automatici coprono solo una parte dei criteri WCAG. Una dichiarazione completa richiede anche verifiche manuali (tastiera, screen reader, contenuti). Gli enti pubblici italiani seguono il modello AgID.",
    imp: {"critical": "critico", "serious": "grave", "moderate": "moderato", "minor": "lieve"},
  },
  es: {
    org: "Nombre de la organización",
    site: "Dirección del sitio web",
    status: "Estado de conformidad",
    std: "Norma",
    full: "Totalmente conforme",
    partial: "Parcialmente conforme",
    non: "No conforme",
    email: "Correo de contacto de accesibilidad",
    days: "Plazo de respuesta (días hábiles)",
    scan: "Opcional: ID o URL de un análisis de Site Access Check (rellena las no conformidades)",
    load: "Cargar el análisis",
    loading: "Cargando...",
    notfound: "Análisis no encontrado o no terminado",
    extra: "Otras limitaciones conocidas (una por línea)",
    out: "Su declaración (texto)",
    html: "Copiar como HTML",
    txt: "Copiar texto",
    copied: "Copiado",
    title: (o: string) => `Declaración de accesibilidad de ${o}`,
    commit: (o: string, u: string, s: string) => `${o} se compromete a que ${u} sea accesible para todos, incluidas las personas con discapacidad. La norma de referencia es ${s}.`,
    stat: (st: string, s: string) => `Estado de conformidad: {st} con ${s}.`,
    stmap: { full: "totalmente conforme", partial: "parcialmente conforme", non: "no conforme" },
    limh: "Contenido no accesible",
    scanline: (d: string, n: number) => `Una comprobación automática (axe-core) del ${d} detecta ${n} regla(s) incumplida(s):`,
    el: (n: number) => `${n} elemento(s)`,
    none: "En la fecha de esta declaración no se conocen limitaciones.",
    fbh: "Comentarios y contacto",
    fb: (e: string, d: string) => `Si encuentra una barrera de accesibilidad en este sitio, escriba a ${e}. Respondemos en ${d} días hábiles.`,
    meth: (d: string) => `Declaración elaborada el ${d} mediante autoevaluación y pruebas automáticas. Se revisará tras cambios importantes del sitio.`,
    note: "Las pruebas automáticas cubren solo una parte de los criterios WCAG. Una declaración completa requiere también revisión manual (teclado, lector de pantalla, contenidos).",
    imp: {"critical": "crítico", "serious": "grave", "moderate": "moderado", "minor": "leve"},
  },
  sv: {
    org: "Organisationens namn",
    site: "Webbplatsens adress",
    status: "Överensstämmelse",
    std: "Standard",
    full: "Helt förenlig",
    partial: "Delvis förenlig",
    non: "Inte förenlig",
    email: "Kontakt-e-post för tillgänglighet",
    days: "Svarstid (arbetsdagar)",
    scan: "Valfritt: skannings-ID eller resultat-URL från Site Access Check (fyller i kända brister)",
    load: "Hämta skanningen",
    loading: "Laddar...",
    notfound: "Skanningen hittades inte eller är inte klar",
    extra: "Andra kända begränsningar (en per rad)",
    out: "Din redogörelse (text)",
    html: "Kopiera som HTML",
    txt: "Kopiera text",
    copied: "Kopierat",
    title: (o: string) => `Tillgänglighetsredogörelse för ${o}`,
    commit: (o: string, u: string, s: string) => `${o} strävar efter att göra ${u} tillgänglig för alla, även personer med funktionsnedsättning. Tillämplig standard: ${s}.`,
    stat: (st: string, s: string) => `Överensstämmelse: {st} med ${s}.`,
    stmap: { full: "helt förenlig", partial: "delvis förenlig", non: "inte förenlig" },
    limh: "Innehåll som inte är tillgängligt",
    scanline: (d: string, n: number) => `En automatisk kontroll (axe-core) den ${d} visar ${n} regel/regler som inte uppfylls:`,
    el: (n: number) => `${n} element`,
    none: "Vid datumet för denna redogörelse är inga begränsningar kända.",
    fbh: "Återkoppling och kontakt",
    fb: (e: string, d: string) => `Om du stöter på ett tillgänglighetsproblem på webbplatsen, skriv till ${e}. Vi svarar inom ${d} arbetsdagar.`,
    meth: (d: string) => `Redogörelsen upprättades ${d} genom självbedömning och automatiska tester. Den ses över efter större ändringar av webbplatsen.`,
    note: "Automatiska tester täcker bara en del av WCAG-kriterierna. En fullständig redogörelse kräver också manuella kontroller (tangentbord, skärmläsare, innehåll).",
    imp: {"critical": "kritisk", "serious": "allvarlig", "moderate": "måttlig", "minor": "låg"},
  }

};

function esc(s: string) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

export default function StatementGen({ locale }: { locale: L }) {
  const t = T[locale];
  const [org, setOrg] = useState(""); const [site, setSite] = useState("");
  const [st, setSt] = useState<"full" | "partial" | "non">("partial"); const [std, setStd] = useState("WCAG 2.2 AA (EN 301 549)");
  const [email, setEmail] = useState(""); const [days, setDays] = useState("5");
  const [sid, setSid] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const [viol, setViol] = useState<V[] | null>(null); const [sdate, setSdate] = useState("");
  const [extra, setExtra] = useState(""); const [ok, setOk] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => { const q = new URLSearchParams(window.location.search).get("scan"); if (q && /^[a-f0-9]{12}$/.test(q)) { setSid(q); load(q); } }, []); // eslint-disable-line

  async function load(pre?: string) {
    const id = ((pre || sid).match(/([a-f0-9]{12})/) || [])[1];
    if (!id) { setErr(t.notfound); return; }
    setBusy(true); setErr("");
    try {
      const r = await fetch(`/api/scan/${id}`); const j = await r.json();
      if (!r.ok || j.status !== "done" || !j.result) { setErr(t.notfound); setBusy(false); return; }
      setViol(j.result.violations.map((v: any) => ({ id: v.id, impact: v.impact, description: v.description, nodes: Array.isArray(v.nodes) ? v.nodes.length : Number(v.nodes) || 0 })));
      setSdate(String(j.result.scannedAt || "").slice(0, 10));
      if (!site && j.url) setSite(j.url);
    } catch { setErr(t.notfound); }
    setBusy(false);
  }

  const blocks = useMemo(() => {
    const o = org || "[organisation]"; const u = site || "[website]"; const e = email || "[email]";
    const lims: string[] = [];
    let scanline = "";
    if (viol && viol.length) { scanline = t.scanline(sdate, viol.length); viol.forEach((v) => lims.push(`${v.description} (${t.imp[v.impact] || v.impact}, ${t.el(v.nodes)})`)); }
    extra.split("\n").map((x) => x.trim()).filter(Boolean).forEach((x) => lims.push(x));
    return { title: t.title(o), p1: t.commit(o, u, std), p2: t.stat(t.stmap[st], std), scanline, lims, fb: t.fb(e, days || "5"), meth: t.meth(today) };
  }, [org, site, email, days, st, std, viol, sdate, extra, t, today, locale]);

  const text = [blocks.title, "", blocks.p1, blocks.p2, "", t.limh, blocks.scanline, ...(blocks.lims.length ? blocks.lims.map((l) => `- ${l}`) : [t.none]), "", t.fbh, blocks.fb, "", blocks.meth].filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n");
  const html = `<h2>${esc(blocks.title)}</h2>\n<p>${esc(blocks.p1)}</p>\n<p>${esc(blocks.p2)}</p>\n<h3>${esc(t.limh)}</h3>\n${blocks.scanline ? `<p>${esc(blocks.scanline)}</p>\n` : ""}${blocks.lims.length ? `<ul>\n${blocks.lims.map((l) => `  <li>${esc(l)}</li>`).join("\n")}\n</ul>` : `<p>${esc(t.none)}</p>`}\n<h3>${esc(t.fbh)}</h3>\n<p>${esc(blocks.fb)}</p>\n<p>${esc(blocks.meth)}</p>`;

  async function copy(s: string) { try { await navigator.clipboard.writeText(s); setOk(t.copied); setTimeout(() => setOk(""), 1500); } catch {} }
  const lab = { display: "block", margin: "10px 0 4px", fontWeight: 600 } as const;
  return (
    <div>
      <label style={lab}>{t.org}<input value={org} onChange={(e) => setOrg(e.target.value)} /></label>
      <label style={lab}>{t.site}<input value={site} onChange={(e) => setSite(e.target.value)} placeholder="https://" /></label>
      <label style={lab}>{t.std}<input value={std} onChange={(e) => setStd(e.target.value)} /></label>
      <label style={lab}>{t.status}
        <select value={st} onChange={(e) => setSt(e.target.value as any)} style={{ display: "block", padding: 8, marginTop: 4 }}>
          <option value="full">{t.full}</option><option value="partial">{t.partial}</option><option value="non">{t.non}</option>
        </select>
      </label>
      <label style={lab}>{t.email}<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label style={lab}>{t.days}<input value={days} onChange={(e) => setDays(e.target.value.replace(/\D/g, ""))} inputMode="numeric" /></label>
      <label style={lab}>{t.scan}<input value={sid} onChange={(e) => setSid(e.target.value)} placeholder="https://siteaccesscheck.com/scan/..." /></label>
      <p style={{ margin: "8px 0" }}><button className="btn ghost" onClick={() => load()} disabled={busy || !sid}>{busy ? t.loading : t.load}</button></p>
      {err && <p style={{ color: "#f85149" }}>{err}</p>}
      <label style={lab}>{t.extra}<textarea value={extra} onChange={(e) => setExtra(e.target.value)} rows={3} style={{ width: "100%" }} /></label>
      <h2>{t.out}</h2>
      <textarea readOnly value={text} rows={16} style={{ width: "100%", fontFamily: "monospace", fontSize: 13 }} />
      <p className="peer-actions" style={{ marginTop: 8 }}>
        <button className="btn" onClick={() => copy(text)}>{t.txt}</button>
        <button className="btn ghost" onClick={() => copy(html)}>{t.html}</button>
        {ok && <span>{ok}</span>}
      </p>
      <p><em>{t.note}</em></p>
    </div>
  );
}
