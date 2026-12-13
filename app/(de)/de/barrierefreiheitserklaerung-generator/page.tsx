import type { Metadata } from "next";
import StatementGen from "../../../StatementGen";
const U = "https://siteaccesscheck.com/de/barrierefreiheitserklaerung-generator";
export const metadata: Metadata = {
  title: "Barrierefreiheitserklärung Generator kostenlos (BFSG, WCAG 2.2) | Site Access Check",
  description: "Erstellen Sie die Barrierefreiheitserklärung Ihrer Website als Text oder HTML, mit den Mängeln aus einem echten WCAG-2.2-Scan Ihrer Seite vorausgefüllt. Kostenlos, ohne Konto.",
  alternates: { canonical: U, languages: {"en": "https://siteaccesscheck.com/en/accessibility-statement-generator", "fr": "https://siteaccesscheck.com/fr/generateur-declaration-accessibilite", "de": "https://siteaccesscheck.com/de/barrierefreiheitserklaerung-generator", "nl": "https://siteaccesscheck.com/nl/toegankelijkheidsverklaring-generator", "it": "https://siteaccesscheck.com/it/generatore-dichiarazione-accessibilita", "es": "https://siteaccesscheck.com/es/generador-declaracion-accesibilidad", "sv": "https://siteaccesscheck.com/sv/tillganglighetsredogorelse-generator", "x-default": "https://siteaccesscheck.com/en/accessibility-statement-generator"} },
  openGraph: { title: "Barrierefreiheitserklärung Generator kostenlos", url: U, siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
export default function Page() {
  return (
    <div className="wrap" style={{ paddingTop: 24, paddingBottom: 48, maxWidth: 820 }}>
      <p><a href="/de">Site Access Check</a> | <a href="/en/accessibility-statement-generator">EN</a> | <a href="/fr/generateur-declaration-accessibilite">FR</a> | <a href="/nl/toegankelijkheidsverklaring-generator">NL</a> | <a href="/it/generatore-dichiarazione-accessibilita">IT</a> | <a href="/es/generador-declaracion-accesibilidad">ES</a> | <a href="/sv/tillganglighetsredogorelse-generator">SV</a></p>
      <h1>Barrierefreiheitserklärung Generator (kostenlos)</h1>
      <p>Füllen Sie fünf Felder aus und kopieren Sie eine fertige Erklärung (Text oder HTML). Wenn Sie Ihre Seite hier gescannt haben, fügen Sie den Scan-Link ein: Die von Ihrer Seite verletzten Regeln werden mit Schweregrad und Elementanzahl als nicht barrierefreie Inhalte aufgeführt, statt eines leeren Abschnitts.</p>
      <p><a className="btn" href="/de">Zuerst meine Seite scannen (kostenlos)</a></p>
      <div className="card"><StatementGen locale="de" /></div>
      <div className="card">
        <h2>Was eine Barrierefreiheitserklärung enthalten muss</h2>
        <p>Das W3C-Muster und das der EU-Richtlinie für öffentliche Stellen haben denselben Kern: der angestrebte Standard (WCAG 2.2 AA, übernommen in EN 301 549), der Konformitätsstatus, die nicht barrierefreien Inhalte samt Begründung, ein Kontakt zur Meldung von Mängeln sowie Datum und Methode der Bewertung. Mit dem European Accessibility Act, in Deutschland umgesetzt durch das Barrierefreiheitsstärkungsgesetz (BFSG, anwendbar seit dem 28. Juni 2025), müssen betroffene Dienstleistungen zudem beschreiben, wie sie die Barrierefreiheitsanforderungen erfüllen.</p>
        <h2>Warum die Liste der Mängel zählt</h2>
        <p>Eine Erklärung „teilweise konform“ ohne benannten Mangel ist die häufigste Lücke. Der automatisierte Scan findet die technischen Mängel (Kontrast, fehlende Beschriftungen, Bildalternativen, ARIA-Fehler). Er deckt nicht alles ab: Tastaturbedienung, Screenreader und verständliche Inhalte brauchen eine manuelle Prüfung.</p>
        <p>Sie brauchen jedes fehlerhafte Element mit Fundstelle und Korrektur? <a href="/de">Vollständiger Bericht, 49 EUR</a>. Sie müssen die Behebung über die Zeit belegen? Wöchentliche Überwachung, 19 EUR pro Monat und Seite. Gesetze nach Land: <a href="/de/laws">EAA, BFSG, ADA</a>.</p>
      </div>
    </div>
  );
}
