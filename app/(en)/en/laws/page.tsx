import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Web accessibility laws and EAA fines by country (BFSG, ADA) | Site Access Check",
  description: "European Accessibility Act website requirements since 28 June 2025, BFSG in Germany, ADA in the US: which law applies to your website, by country, and how to check compliance with a free WCAG 2.2 scan.",
  alternates: { canonical: "https://siteaccesscheck.com/en/laws", languages: { "en": "https://siteaccesscheck.com/en/laws","de": "https://siteaccesscheck.com/de/laws","fr": "https://siteaccesscheck.com/fr/laws","nl": "https://siteaccesscheck.com/nl/laws","it": "https://siteaccesscheck.com/it/laws","es": "https://siteaccesscheck.com/es/laws","sv": "https://siteaccesscheck.com/sv/laws", "x-default": "https://siteaccesscheck.com/en/laws" } },
};
const rows: [string, string, string][] = [
  ["Germany", "BFSG (Barrierefreiheitsstaerkungsgesetz), in force since 28/06/2025; private companies can receive Abmahnungen under UWG.", "de"],
  ["France", "Law 2005-102 and RGAA for public sites; private e-commerce under EAA scope since 28/06/2025.", "fr"],
  ["Spain", "EAA transposition; published fines up to 1,000,000 EUR for inaccessible digital services.", "es"],
  ["Italy", "EAA transposition: Legislative Decree 27 May 2022, no. 82 (D.Lgs. 82/2022, normattiva.it); Stanca Act for public sector.", "it"],
  ["Netherlands", "EAA transposition: Implementatiewet toegankelijkheidsvoorschriften producten en diensten (BWBR0049571, wetten.overheid.nl), in force since 28 June 2025, plus sector decrees (banking, e-books, e-communications, passenger transport).", "nl"],
  ["Sweden", "EAA transposition; requirements apply since 28 June 2025.", "sv"],
  ["United Kingdom", "Equality Act 2010 - duty not to discriminate; rising web accessibility claims against retailers.", "en"],
  ["United States", "ADA Title III: 3,117 federal web accessibility lawsuits filed in 2025 (+27%), 69% against e-commerce.", "en"],
];
export default function LawsEn() {
  return (
    <div>
      <p><a href="/fr/laws">FR</a> | <a href="/nl/laws">NL</a> | <a href="/it/laws">IT</a> | <a href="/es/laws">ES</a> | <a href="/sv/laws">SV</a> | <a href="/de/laws">DE</a> | EN</p>
      <h1>Web accessibility laws by country (EAA, BFSG, ADA)</h1>
      <p>The European Accessibility Act applies since 28 June 2025 to e-commerce and digital services offered to EU consumers. Scan your site free, then get the full report or weekly monitoring.</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr><th align="left">Country</th><th align="left">Applicable law</th></tr></thead>
        <tbody>{rows.map(([c, l]) => <tr key={c} style={{ borderTop: "1px solid #e2e8f0" }}><td>{c}</td><td>{l}</td></tr>)}</tbody>
      </table>
      <h2 id="fines">European Accessibility Act fines: what the national texts say</h2>
      <p>The directive leaves penalties to each country. Below are only the amounts we read in the official national text, with the article, so you can check them yourself. Read on 10 December 2026.</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr><th align="left">Country</th><th align="left">Maximum fine</th><th align="left">Legal basis</th></tr></thead>
        <tbody>
          <tr style={{ borderTop: "1px solid #e2e8f0" }}><td>Germany</td><td>Up to 100,000 EUR for offering or providing a service (or placing a product) that does not meet the requirements. Up to 10,000 EUR for the other breaches (information, documentation, cooperation with the authority). Intent or negligence is enough.</td><td><a href="https://www.gesetze-im-internet.de/bfsg/__37.html" rel="nofollow noopener">BFSG section 37(2)</a></td></tr>
          <tr style={{ borderTop: "1px solid #e2e8f0" }}><td>Spain</td><td>Minor 301 to 30,000 EUR, serious 30,001 to 90,000 EUR, very serious 90,001 to 1,000,000 EUR, unless a sector law sets its own regime.</td><td><a href="https://www.boe.es/buscar/act.php?id=BOE-A-2023-11022" rel="nofollow noopener">Ley 11/2023 art. 30</a>, which refers to <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2013-12632" rel="nofollow noopener">RDL 1/2013 art. 96</a></td></tr>
          <tr style={{ borderTop: "1px solid #e2e8f0" }}><td>Ireland</td><td>Criminal offence. Summary conviction: class A fine (up to 5,000 EUR) and/or 6 months. Conviction on indictment: up to 60,000 EUR and/or 18 months.</td><td><a href="https://www.irishstatutebook.ie/eli/2023/si/636/made/en/print" rel="nofollow noopener">S.I. 636/2023, Regulation 32(6)</a></td></tr>
        </tbody>
      </table>
      <p>Other countries: the amounts quoted online disagree (France alone is quoted anywhere from 7,500 to 300,000 EUR), so we leave them out until we have read the national text. Microenterprises that provide services (fewer than 10 staff and no more than 2 million EUR turnover or balance sheet) are exempt from the service requirements under the directive.</p>
      <p>A fine follows a complaint or an inspection of a specific page. The fastest way to know where you stand is to <a href="/en">scan your page free</a>: you get the WCAG 2.2 violations by severity, then the full report (49 EUR) if you need the list of elements to fix.</p>
      <p><em>Automated technical report. Covers part of the WCAG criteria. Not legal advice.</em></p>
    </div>
  );
}
