export default function LegalFR() {
  return (
    <div>
      <p>FR | <a href="/nl">NL</a> | <a href="/it">IT</a> | <a href="/es">ES</a> | <a href="/sv">SV</a> | <a href="/de">DE</a> | <a href="/en">EN</a></p>
      <h1>Mentions legales, conditions de vente et confidentialite</h1>
      <div className="card">
        <h2>Publisher</h2>
        <p>Eric LEROY, auto-entrepreneur (micro-enterprise)<br />
        18bis rue Bricka, 06160 Juan les Pins, France<br />
        SIRET 50452776300024<br />
        Contact: ads.ericgerard@gmail.com</p>
      </div>
      <div className="card">
        <h2>Terms of sale</h2>
        <p>Le scan gratuit est fourni tel quel. Le rapport complet (49 EUR, paiement unique) et la surveillance hebdomadaire (19 EUR/mois/site, resiliable a tout moment) sont vendus via Stripe Checkout. TVA non applicable, art. 293 B du CGI : le prix affiche est le prix paye. Une facture PDF est emise par Stripe apres paiement. Le rapport est un rapport technique automatise couvrant une partie des criteres WCAG 2.2 ; il n'est pas un avis juridique et ne garantit pas la conformite legale de votre site.</p>
      </div>
      <div className="card">
        <h2>Privacy</h2>
        <p>Nous conservons l'URL scannee, le resultat du scan et, apres un achat, les details de paiement traites par Stripe (nous ne voyons jamais votre numero de carte). Aucune donnee n'est vendue. Vous pouvez demander la suppression a l'adresse de contact ci-dessus.</p>
      </div>
    </div>
  );
}
