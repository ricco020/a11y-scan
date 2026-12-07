import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Leggi accessibilità siti web per paese (EAA 2025, AgID) | Site Access Check",
  description: "European Accessibility Act dal 28 giugno 2025, BFSG, ADA: quale legge si applica al tuo sito, paese per paese, e verifica gratuita dell'accessibilità WCAG 2.2.",
  alternates: { canonical: "https://siteaccesscheck.com/it/laws", languages: { "en": "https://siteaccesscheck.com/en/laws","de": "https://siteaccesscheck.com/de/laws","fr": "https://siteaccesscheck.com/fr/laws","nl": "https://siteaccesscheck.com/nl/laws","it": "https://siteaccesscheck.com/it/laws","es": "https://siteaccesscheck.com/es/laws","sv": "https://siteaccesscheck.com/sv/laws", "x-default": "https://siteaccesscheck.com/en/laws" } },
};
const rows: [string, string][] = [
  ["Germany", "BFSG (Barrierefreiheitsstaerkungsgesetz), in force since 28/06/2025; private companies can receive Abmahnungen under UWG."],
  ["France", "Law 2005-102 and RGAA for public sites; private e-commerce under EAA scope since 28/06/2025."],
  ["Spain", "EAA transposition; published fines up to 1,000,000 EUR for inaccessible digital services."],
  ["Italy", "EAA transposition; Stanca Act for public sector."],
  ["Netherlands", "EAA enforcement expected from mid-2026; supervisor controls announced."],
  ["Sweden", "EAA extended to digital public service; e-commerce inspections announced for 2026."],
  ["United Kingdom", "Equality Act 2010 - duty not to discriminate; rising web accessibility claims against retailers."],
  ["United States", "ADA Title III: 3,117 federal web accessibility lawsuits filed in 2025 (+27%), 69% against e-commerce."],
];
export default function LawsIT() {
  return (
    <div>
      <p><a href="/fr">FR</a> | <a href="/nl">NL</a> | IT | <a href="/es">ES</a> | <a href="/sv">SV</a> | <a href="/de">DE</a> | <a href="/en">EN</a></p>
      <h1>Leggi sull'accessibilita web per paese (EAA, BFSG, ADA)</h1>
      <p>L'European Accessibility Act si applica dal 28 giugno 2025 all'e-commerce e ai servizi digitali offerti ai consumatori dell'UE. Scansiona il tuo sito gratis, poi ottieni il rapporto completo o il monitoraggio settimanale.</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr><th align="left">Country</th><th align="left">Applicable law</th></tr></thead>
        <tbody>{rows.map(([c, l]) => <tr key={c} style={{ borderTop: "1px solid #e2e8f0" }}><td>{c}</td><td>{l}</td></tr>)}</tbody>
      </table>
      <p><em>Rapporto tecnico automatizzato. Copre parte dei criteri WCAG. Non e una consulenza legale.</em></p>
    </div>
  );
}
