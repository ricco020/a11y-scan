import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Tillgänglighetslagar per land för webbplatser (EAA 2025) | Site Access Check",
  description: "European Accessibility Act sedan 28 juni 2025, BFSG, ADA: vilken lag gäller för din webbplats, land för land, och gratis WCAG 2.2-test.",
  alternates: { canonical: "https://siteaccesscheck.com/sv/laws", languages: { "en": "https://siteaccesscheck.com/en/laws","de": "https://siteaccesscheck.com/de/laws","fr": "https://siteaccesscheck.com/fr/laws","nl": "https://siteaccesscheck.com/nl/laws","it": "https://siteaccesscheck.com/it/laws","es": "https://siteaccesscheck.com/es/laws","sv": "https://siteaccesscheck.com/sv/laws", "x-default": "https://siteaccesscheck.com/en/laws" } },
};
const rows: [string, string][] = [
  ["Germany", "BFSG (Barrierefreiheitsstaerkungsgesetz), in force since 28/06/2025; private companies can receive Abmahnungen under UWG."],
  ["France", "Law 2005-102 and RGAA for public sites; private e-commerce under EAA scope since 28/06/2025."],
  ["Spain", "EAA transposition; published fines up to 1,000,000 EUR for inaccessible digital services."],
  ["Italy", "EAA transposition: Legislative Decree 27 May 2022, no. 82 (D.Lgs. 82/2022, normattiva.it); Stanca Act for public sector."],
  ["Netherlands", "EAA transposition: Implementatiewet toegankelijkheidsvoorschriften producten en diensten (BWBR0049571, wetten.overheid.nl), in force since 28 June 2025, plus sector decrees (banking, e-books, e-communications, passenger transport)."],
  ["Sweden", "EAA transposition; requirements apply since 28 June 2025."],
  ["United Kingdom", "Equality Act 2010 - duty not to discriminate; rising web accessibility claims against retailers."],
  ["United States", "ADA Title III: 3,117 federal web accessibility lawsuits filed in 2025 (+27%), 69% against e-commerce."],
];
export default function LawsSV() {
  return (
    <div>
      <p><a href="/fr">FR</a> | <a href="/nl">NL</a> | <a href="/it">IT</a> | <a href="/es">ES</a> | SV | <a href="/de">DE</a> | <a href="/en">EN</a></p>
      <h1>Tillganglighetslagar per land (EAA, BFSG, ADA)</h1>
      <p>European Accessibility Act galler sedan den 28 juni 2025 for e-handel och digitala tjanster som erbjuds konsumenter i EU. Skanna din sajt gratis och fa sedan hela rapporten eller veckovis overvakning.</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr><th align="left">Country</th><th align="left">Applicable law</th></tr></thead>
        <tbody>{rows.map(([c, l]) => <tr key={c} style={{ borderTop: "1px solid #e2e8f0" }}><td>{c}</td><td>{l}</td></tr>)}</tbody>
      </table>
      <p><em>Automatiserad teknisk rapport. Tacker del av WCAG-kriterierna. Inte juridisk radgivning.</em></p>
    </div>
  );
}
