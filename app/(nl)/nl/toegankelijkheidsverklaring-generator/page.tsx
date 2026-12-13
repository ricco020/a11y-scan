import type { Metadata } from "next";
import StatementGen from "../../../StatementGen";
const U = "https://siteaccesscheck.com/nl/toegankelijkheidsverklaring-generator";
export const metadata: Metadata = {
  title: "Toegankelijkheidsverklaring generator gratis (WCAG 2.2, EAA) | Site Access Check",
  description: "Maak de toegankelijkheidsverklaring van uw website als tekst of HTML, met de problemen ingevuld uit een echte WCAG 2.2-scan van uw pagina. Gratis, zonder account.",
  alternates: { canonical: U, languages: {"en": "https://siteaccesscheck.com/en/accessibility-statement-generator", "fr": "https://siteaccesscheck.com/fr/generateur-declaration-accessibilite", "de": "https://siteaccesscheck.com/de/barrierefreiheitserklaerung-generator", "nl": "https://siteaccesscheck.com/nl/toegankelijkheidsverklaring-generator", "it": "https://siteaccesscheck.com/it/generatore-dichiarazione-accessibilita", "es": "https://siteaccesscheck.com/es/generador-declaracion-accesibilidad", "sv": "https://siteaccesscheck.com/sv/tillganglighetsredogorelse-generator", "x-default": "https://siteaccesscheck.com/en/accessibility-statement-generator"} },
  openGraph: { title: "Toegankelijkheidsverklaring generator gratis", url: U, siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
export default function Page() {
  return (
    <div className="wrap" style={{ paddingTop: 24, paddingBottom: 48, maxWidth: 820 }}>
      <p><a href="/nl">Site Access Check</a> | <a href="/en/accessibility-statement-generator">EN</a> | <a href="/fr/generateur-declaration-accessibilite">FR</a> | <a href="/de/barrierefreiheitserklaerung-generator">DE</a> | <a href="/it/generatore-dichiarazione-accessibilita">IT</a> | <a href="/es/generador-declaracion-accesibilidad">ES</a> | <a href="/sv/tillganglighetsredogorelse-generator">SV</a></p>
      <h1>Toegankelijkheidsverklaring generator (gratis)</h1>
      <p>Vul vijf velden in en kopieer een kant-en-klare verklaring (tekst of HTML). Hebt u uw pagina hier gescand, plak dan de scanlink: de regels die uw pagina overtreedt worden met ernst en aantal elementen opgenomen als niet-toegankelijke inhoud, in plaats van een lege sectie.</p>
      <p><a className="btn" href="/nl">Eerst mijn pagina scannen (gratis)</a></p>
      <div className="card"><StatementGen locale="nl" /></div>
      <div className="card">
        <h2>Wat een toegankelijkheidsverklaring moet bevatten</h2>
        <p>Het W3C-model en dat van de Europese richtlijn voor overheidswebsites delen dezelfde basis: de beoogde norm (WCAG 2.2 AA, overgenomen in EN 301 549), de conformiteitsstatus, de niet-toegankelijke inhoud met reden, een contact om problemen te melden en de datum en methode van beoordeling. Met de European Accessibility Act (van toepassing sinds 28 juni 2025) moeten betrokken diensten ook uitleggen hoe ze aan de toegankelijkheidseisen voldoen.</p>
        <h2>Waarom de lijst met problemen telt</h2>
        <p>Een verklaring 'gedeeltelijk conform' zonder benoemd probleem is de meest voorkomende tekortkoming. De geautomatiseerde scan vindt de technische problemen (contrast, ontbrekende labels, alternatieve teksten, ARIA-fouten). Hij dekt niet alles: toetsenbordbediening, schermlezer en begrijpelijke inhoud vragen handmatige controle.</p>
        <p>Hebt u elk falend element met locatie en oplossing nodig? <a href="/nl">Volledig rapport, 49 EUR</a>. Wilt u het herstel in de tijd aantonen? Wekelijkse monitoring, 19 EUR per maand per site. Wetten per land: <a href="/nl/laws">EAA, BFSG, ADA</a>.</p>
      </div>
    </div>
  );
}
