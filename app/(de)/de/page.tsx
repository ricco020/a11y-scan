import ScanForm from "../../ScanForm";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Barrierefreiheit Website prüfen kostenlos (BFSG, WCAG 2.2) | Site Access Check",
  description: "Barrierefreiheit Ihrer Website kostenlos prüfen: WCAG-2.2-Check mit axe-core im echten Browser, ohne Konto. Verstösse nach Schweregrad, dann Bericht (49 EUR) oder wöchentliche Überwachung als BFSG-Nachweis.",
  alternates: { canonical: "https://siteaccesscheck.com/de", languages: { "en": "https://siteaccesscheck.com/en","de": "https://siteaccesscheck.com/de","fr": "https://siteaccesscheck.com/fr","nl": "https://siteaccesscheck.com/nl","it": "https://siteaccesscheck.com/it","es": "https://siteaccesscheck.com/es","sv": "https://siteaccesscheck.com/sv", "x-default": "https://siteaccesscheck.com/en" } },
  openGraph: { title: "Barrierefreiheit Website prüfen kostenlos (BFSG, WCAG 2.2) | Site Access Check", description: "Barrierefreiheit Ihrer Website kostenlos prüfen: WCAG-2.2-Check mit axe-core im echten Browser, ohne Konto. Verstösse nach Schweregrad, dann Bericht (49 EUR) oder wöchentliche Überwachung als BFSG-Nachweis.", url: "https://siteaccesscheck.com/de", siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
const t = {
  h1: "Kostenloser WCAG-2.2-Barrierefreiheits-Scan Ihrer Website",
  sub: "Automatisierter technischer Scan mit axe-core in einem echten Browser. Kein Konto noetig. Sie erhalten die Anzahl der Verstösse nach Schweregrad, danach auf Wunsch den vollstaendigen Bericht oder die woechentliche Ueberwachung.",
  scan: "Meine Seite kostenlos scannen",
  scanning: "Scan in Warteschlange...",
  disc: "Automatisierter technischer Bericht. Er deckt einen Teil der WCAG-Kriterien ab und ist keine Rechtsberatung.",
  p1h: "Vollstaendiger Bericht - 49 EUR", p1: "Vollstaendiger WCAG-2.2-Bericht fuer eine URL: jeder Verstoss, sein Schweregrad, die betroffenen Elemente und die Korrektur. Sofort nach Zahlung, mit dem fuer Ihr Land geltenden Gesetz.",
  p2h: "Woechentliche Ueberwachung - 19 EUR / Monat / Seite", p2: "Jede Woche ein neuer Scan mit datierter Historie, damit Sie die Behebung nachweisen koennen (EAA / BFSG / ADA Nachweis). Jederzeit kuendbar.",
  p3h: "Agentur-Angebot", p3: "White-Label-Monitoring und Berichte fuer mehrere Kunden-Sites. Kontaktieren Sie uns fuer ein Angebot.",
  laws: "Barrierefreiheitsgesetze nach Land (EAA, BFSG, ADA...)",
  legal: "Impressum, AGB und Datenschutz",
};
export default function De() {
  return (
    <div>
      <p><a href="/fr">FR</a> | <a href="/nl">NL</a> | <a href="/it">IT</a> | <a href="/es">ES</a> | <a href="/sv">SV</a> | DE | <a href="/en">EN</a></p>
      <h1>{t.h1}</h1>
      <p>{t.sub}</p>
      <div className="card"><ScanForm locale="de" t={t} /></div>
      <p><em>{t.disc}</em></p>
      <div className="card"><h2>{t.p1h}</h2><p>{t.p1}</p></div>
      <div className="card"><h2>{t.p2h}</h2><p>{t.p2}</p></div>
      <div className="card"><h2>{t.p3h}</h2><p>{t.p3}</p></div>
      <p><a href="/de/barrierefreiheitserklaerung-generator">Barrierefreiheitserklärung Generator (kostenlos)</a> | <a href="/de/laws">{t.laws}</a> | <a href="/de/legal">{t.legal}</a></p>
    </div>
  );
}
