import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "BFSG Website: Anforderungen und Gesetze nach Land (EAA, ADA) | Site Access Check",
  description: "BFSG seit 28.06.2025: welche Anforderungen für Ihre Website gelten, Barrierefreiheitsgesetze nach Land (EAA, ADA) und kostenloser WCAG-2.2-Check Ihrer Seite.",
  alternates: { canonical: "https://siteaccesscheck.com/de/laws", languages: { "en": "https://siteaccesscheck.com/en/laws","de": "https://siteaccesscheck.com/de/laws","fr": "https://siteaccesscheck.com/fr/laws","nl": "https://siteaccesscheck.com/nl/laws","it": "https://siteaccesscheck.com/it/laws","es": "https://siteaccesscheck.com/es/laws","sv": "https://siteaccesscheck.com/sv/laws", "x-default": "https://siteaccesscheck.com/en/laws" } },
};
const rows: [string, string][] = [
  ["Deutschland", "BFSG (Barrierefreiheitsstaerkungsgesetz), in Kraft seit 28.06.2025; Privatunternehmen koennen Abmahnungen nach UWG erhalten."],
  ["Frankreich", "Gesetz 2005-102 und RGAA fuer oeffentliche Seiten; privater Online-Handel seit 28.06.2025 im EAA-Anwendungsbereich."],
  ["Spanien", "EAA-Umsetzung; veroefentlichte Bussgelder bis 1.000.000 EUR bei barrierefreien digitalen Diensten."],
  ["Italien", "EAA-Umsetzung: Gesetzesvertretendes Dekret Nr. 82 vom 27.05.2022 (D.Lgs. 82/2022, normattiva.it); Stanca Act fuer den oeffentlichen Sektor."],
  ["Niederlande", "EAA-Umsetzung: Implementatiewet toegankelijkheidsvoorschriften producten en diensten (BWBR0049571, wetten.overheid.nl), in Kraft seit 28.06.2025, plus Branchenverordnungen (Banken, E-Books, elektronische Kommunikation, Personenverkehr)."],
  ["Schweden", "EAA-Umsetzung; Anforderungen gelten seit 28.06.2025."],
  ["UK", "Equality Act 2010 - Diskriminierungsverbot; steigende Klagen gegen Haendler."],
  ["USA", "ADA Title III: 3.117 Bundesverfahren wegen Web-Barrierefreiheit 2025 (+27%), 69 % gegen E-Commerce."],
];
export default function LawsDe() {
  return (
    <div>
      <p><a href="/fr/laws">FR</a> | <a href="/nl/laws">NL</a> | <a href="/it/laws">IT</a> | <a href="/es/laws">ES</a> | <a href="/sv/laws">SV</a> | DE | <a href="/en/laws">EN</a></p>
      <h1>Barrierefreiheitsgesetze nach Land (EAA, BFSG, ADA)</h1>
      <p>Der European Accessibility Act gilt seit 28. Juni 2025 fuer E-Commerce und digitale Dienste fuer EU-Verbraucher. Scannen Sie Ihre Seite kostenlos und holen Sie dann den vollstaendigen Bericht oder die woechentliche Ueberwachung.</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr><th align="left">Land</th><th align="left"> geltendes Gesetz</th></tr></thead>
        <tbody>{rows.map(([c, l]) => <tr key={c} style={{ borderTop: "1px solid #e2e8f0" }}><td>{c}</td><td>{l}</td></tr>)}</tbody>
      </table>
      <p><em>Automatisierter technischer Bericht. Deckt einen Teil der WCAG-Kriterien ab. Keine Rechtsberatung.</em></p>
    </div>
  );
}
