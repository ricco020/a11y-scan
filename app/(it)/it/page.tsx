import ScanForm from "../../ScanForm";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Verifica accessibilità sito gratis (WCAG 2.2) | Site Access Check",
  description: "Verifica gratis l'accessibilità del tuo sito: scansione WCAG 2.2 con axe-core in un browser reale, senza account. Violazioni per gravità, poi report completo (49 EUR) o monitoraggio settimanale.",
  alternates: { canonical: "https://siteaccesscheck.com/it", languages: { "en": "https://siteaccesscheck.com/en","de": "https://siteaccesscheck.com/de","fr": "https://siteaccesscheck.com/fr","nl": "https://siteaccesscheck.com/nl","it": "https://siteaccesscheck.com/it","es": "https://siteaccesscheck.com/es","sv": "https://siteaccesscheck.com/sv", "x-default": "https://siteaccesscheck.com/en" } },
  openGraph: { title: "Verifica accessibilità sito gratis (WCAG 2.2) | Site Access Check", description: "Verifica gratis l'accessibilità del tuo sito: scansione WCAG 2.2 con axe-core in un browser reale, senza account. Violazioni per gravità, poi report completo (49 EUR) o monitoraggio settimanale.", url: "https://siteaccesscheck.com/it", siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
const t = {
  h1: "Scan gratuito di accessibilita WCAG 2.2 del tuo sito",
  sub: "Scansione tecnica automatizzata con axe-core in un browser reale. Senza account. Numero di violazioni per gravita, poi il rapporto completo o il monitoraggio settimanale quando vuoi.",
  scan: "Scansiona il mio sito gratis",
  scanning: "Scansione in coda...",
  disc: "Rapporto tecnico automatizzato. Copre parte dei criteri WCAG, non e una consulenza legale.",
  p1h: "Rapporto completo - 49 EUR", p1: "Rapporto WCAG 2.2 completo per un URL: ogni violazione, la gravita, gli elementi coinvolti e come correggerli. Consegnato subito dopo il pagamento, con la legge applicabile al tuo paese.",
  p2h: "Monitoraggio settimanale - 19 EUR / mese / sito", p2: "Una nuova scansione ogni settimana con cronologia datata, per dimostrare il seguito delle correzioni (prova EAA / BFSG / ADA). Cancellabile in qualsiasi momento.",
  p3h: "Offerta per agences", p3: "Monitoraggio e rapporti multi-sito white-label per i tuoi clienti. Contattaci per un preventivo.",
  laws: "Leggi sull'accessibilita per paese (EAA, BFSG, ADA...)",
  legal: "Note legali, condizioni e privacy",
};
export default function IT() {
  return (
    <div>
      <p><a href="/fr">FR</a> | <a href="/nl">NL</a> | IT | <a href="/es">ES</a> | <a href="/sv">SV</a> | <a href="/de">DE</a> | <a href="/en">EN</a></p>
      <h1>{t.h1}</h1>
      <p>{t.sub}</p>
      <div className="card"><ScanForm locale="it" t={t} /></div>
      <p><em>{t.disc}</em></p>
      <div className="card"><h2>{t.p1h}</h2><p>{t.p1}</p></div>
      <div className="card"><h2>{t.p2h}</h2><p>{t.p2}</p></div>
      <div className="card"><h2>{t.p3h}</h2><p>{t.p3}</p></div>
      <p><a href="/it/generatore-dichiarazione-accessibilita">Generatore di dichiarazione di accessibilità (gratuito)</a> | <a href="/it/laws">{t.laws}</a> | <a href="/it/legal">{t.legal}</a></p>
    </div>
  );
}
