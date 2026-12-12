export default function LegalNL() {
  return (
    <div>
      <p><a href="/fr">FR</a> | NL | <a href="/it">IT</a> | <a href="/es">ES</a> | <a href="/sv">SV</a> | <a href="/de">DE</a> | <a href="/en">EN</a></p>
      <h1>Impressum, verkoopsvoorwaarden en privacy</h1>
      <div className="card">
        <h2>Publisher</h2>
        <p>Eric LEROY, auto-entrepreneur (micro-enterprise)<br />
        18bis rue Bricka, 06160 Juan les Pins, France<br />
        SIRET 50452776300024<br />
        Contact: ads.ericgerard@gmail.com</p>
      </div>
      <div className="card">
        <h2>Terms of sale</h2>
        <p>De gratis scan wordt geleverd zoals hij is. Het volledige rapport (49 EUR, eenmalig) en de wekelijkse monitoring (19 EUR/maand/site, altijd opzegbaar) worden verkocht via Stripe Checkout. Geen btw van toepassing, art. 293 B van het Franse belastingwetboek (micro-onderneming): de getoonde prijs is de eindprijs. Na betaling geeft Stripe een PDF-factuur uit. Het rapport is een geautomatiseerd technisch rapport dat een deel van de WCAG 2.2-criteria dekt; het is geen juridisch advies en garandeert geen wettelijke conformiteit van uw website.</p>
      </div>
      <div className="card">
        <h2>Privacy</h2>
        <p>Wij bewaren de gescande URL, het scanresultaat en, na een aankoop, de betalingsgegevens verwerkt door Stripe (wij zien nooit uw kaartnummer). Geen gegevens worden verkocht. U kunt om verwijdering vragen via bovenstaand contactadres.</p>
      </div>
    </div>
  );
}
