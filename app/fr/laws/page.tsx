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
export default function LawsFR() {
  return (
    <div>
      <p>FR | <a href="/nl">NL</a> | <a href="/it">IT</a> | <a href="/es">ES</a> | <a href="/sv">SV</a> | <a href="/de">DE</a> | <a href="/en">EN</a></p>
      <h1>Lois sur l'accessibilite web par pays (EAA, BFSG, ADA)</h1>
      <p>L'European Accessibility Act s'applique depuis le 28 juin 2025 au e-commerce et aux services numeriques proposes aux consommateurs de l'UE. Scannez votre site gratuitement, puis obtenez le rapport complet ou la surveillance hebdomadaire.</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr><th align="left">Country</th><th align="left">Applicable law</th></tr></thead>
        <tbody>{rows.map(([c, l]) => <tr key={c} style={{ borderTop: "1px solid #e2e8f0" }}><td>{c}</td><td>{l}</td></tr>)}</tbody>
      </table>
      <p><em>Rapport technique automatise. Couvre une partie des criteres WCAG. Pas un avis juridique.</em></p>
    </div>
  );
}
